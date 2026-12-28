/**
 * Host side for @local/dsh-powertools-glow:
 * Persists visual effect configuration in plugin-data/dsh-powertools-glow/settings.json
 * and exposes GET/POST /api/powertools-glow.settings.
 */

import { existsSync, readFileSync } from 'node:fs'
import { mkdir, rename, unlink, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

export const name = 'powertools-glow'
export const inject = ['connection']

const SETTINGS_ROUTE = '/api/powertools-glow.settings'

const COMPOSER_PALETTES = new Set(['gemini', 'aurora', 'colorful', 'neon', 'accent'])
const SIDEBAR_STYLES = new Set(['pulse-inner', 'pulse-outside', 'sweep'])
const SIDEBAR_PALETTES = new Set(['sync', 'gemini', 'aurora', 'colorful', 'neon', 'accent'])
const ORB_PLACEMENTS = new Set(['composer-center', 'composer-left', 'header', 'status-line'])

export const DEFAULT_SETTINGS = Object.freeze({
  enabled: true,
  composerBeam: true,
  composerPalette: 'gemini',
  composerSpeed: 1,
  composerThickness: 1,
  sidebarBeam: true,
  sidebarStyle: 'pulse-inner',
  sidebarPalette: 'sync',
  sidebarSpeed: 1,
  orbEnabled: true,
  orbPlacement: 'composer-center',
  orbOpacity: 0.42,
  orbSize: 78,
  alwaysPreview: false,
})

function clampNumber(value, min, max, fallback) {
  const num = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(num)) return fallback
  return Math.round(Math.max(min, Math.min(max, num)) * 100) / 100
}

function clampInt(value, min, max, fallback) {
  const num = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(num)) return fallback
  return Math.round(Math.max(min, Math.min(max, num)))
}

function pickEnum(value, allowed, fallback) {
  return typeof value === 'string' && allowed.has(value) ? value : fallback
}

export function sanitizeSettings(raw, fallback = DEFAULT_SETTINGS) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  const base = fallback && typeof fallback === 'object' ? fallback : DEFAULT_SETTINGS
  return {
    enabled: typeof src.enabled === 'boolean' ? src.enabled : base.enabled,
    composerBeam: typeof src.composerBeam === 'boolean' ? src.composerBeam : base.composerBeam,
    composerPalette: pickEnum(src.composerPalette, COMPOSER_PALETTES, base.composerPalette),
    composerSpeed: clampNumber(src.composerSpeed, 0.25, 2, base.composerSpeed),
    composerThickness: clampNumber(src.composerThickness, 0.25, 2, base.composerThickness),
    sidebarBeam: typeof src.sidebarBeam === 'boolean' ? src.sidebarBeam : base.sidebarBeam,
    sidebarStyle: pickEnum(src.sidebarStyle, SIDEBAR_STYLES, base.sidebarStyle),
    sidebarPalette: pickEnum(src.sidebarPalette, SIDEBAR_PALETTES, base.sidebarPalette),
    sidebarSpeed: clampNumber(src.sidebarSpeed, 0.25, 2, base.sidebarSpeed),
    orbEnabled: typeof src.orbEnabled === 'boolean' ? src.orbEnabled : base.orbEnabled,
    orbPlacement: pickEnum(src.orbPlacement, ORB_PLACEMENTS, base.orbPlacement),
    orbOpacity: clampNumber(src.orbOpacity, 0.1, 1, base.orbOpacity),
    orbSize: clampInt(src.orbSize, 48, 110, base.orbSize),
    alwaysPreview: typeof src.alwaysPreview === 'boolean' ? src.alwaysPreview : base.alwaysPreview,
  }
}

function safeGet(ctx, service) {
  try {
    return typeof ctx?.get === 'function' ? ctx.get(service) : undefined
  } catch {
    return undefined
  }
}

/**
 * Resolve the DSH home directory. DSH 0.3.0 exposes `dshHomePath` as a function
 * (`dshHomePath(...segments)`), while older builds and hand-built contexts may
 * inject a plain string, so both shapes are accepted.
 */
function resolveDshHome(ctx) {
  const provided = safeGet(ctx, 'dshHomePath')
  if (typeof provided === 'function') {
    try {
      const value = provided()
      if (typeof value === 'string' && value !== '') return value
    } catch {
      // Fall through to string/homedir fallbacks.
    }
  }
  if (typeof provided === 'string' && provided !== '') return provided
  return join(homedir(), '.dsh')
}

function resolveSettingsPath(ctx, config) {
  if (typeof config?.settingsPath === 'string' && config.settingsPath !== '') {
    return config.settingsPath
  }
  const profileDir = safeGet(ctx, 'profileContext')?.dir
  if (typeof profileDir === 'string' && profileDir !== '') {
    return join(profileDir, 'plugin-data', 'dsh-powertools-glow', 'settings.json')
  }
  return join(resolveDshHome(ctx), 'profiles', 'desktop', 'plugin-data', 'dsh-powertools-glow', 'settings.json')
}

function loadInitialSettings(settingsPath, config) {
  const configFallback = sanitizeSettings(config, DEFAULT_SETTINGS)
  if (!existsSync(settingsPath)) return configFallback
  try {
    const parsed = JSON.parse(readFileSync(settingsPath, 'utf8'))
    return sanitizeSettings(parsed, configFallback)
  } catch {
    return configFallback
  }
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

export function apply(ctx, config = {}) {
  const settingsPath = resolveSettingsPath(ctx, config)
  let state = loadInitialSettings(settingsPath, config)
  let writeChain = Promise.resolve()
  let writeSeq = 0

  const persist = (next) => {
    const task = writeChain.then(async () => {
      await mkdir(dirname(settingsPath), { recursive: true })
      const tempPath = `${settingsPath}.${process.pid}.${Date.now()}.${++writeSeq}.tmp`
      try {
        await writeFile(tempPath, `${JSON.stringify(next, null, 2)}\n`, 'utf8')
        await rename(tempPath, settingsPath)
        state = next
      } catch (error) {
        await unlink(tempPath).catch(() => {})
        throw error
      }
    })
    writeChain = task.catch(() => {})
    return task
  }

  ctx.effect(() => {
    const connection = safeGet(ctx, 'connection')
    if (connection === undefined) return () => {}

    const disposeSettings = connection.fetch.register({
      path: SETTINGS_ROUTE,
      methods: ['GET', 'POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        if (request.method === 'GET') {
          return jsonResponse(state)
        }
        let body
        try {
          body = await request.json()
        } catch {
          return jsonResponse({ error: 'invalid json body' }, 400)
        }
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
          return jsonResponse({ error: 'settings payload must be an object' }, 400)
        }
        const next = sanitizeSettings(body, state)
        try {
          await persist(next)
        } catch (error) {
          return jsonResponse({
            error: `failed to persist settings: ${error instanceof Error ? error.message : String(error)}`,
          }, 500)
        }
        return jsonResponse(state)
      },
    })

    return () => {
      disposeSettings()
    }
  }, 'dsh-powertools-glow: host routes')
}
