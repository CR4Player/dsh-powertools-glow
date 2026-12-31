import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply as applyHost, DEFAULT_SETTINGS, sanitizeSettings } from '../index.js'

function createMockHostContext(extraServices = {}) {
  const routes = new Map()
  const cleanups = []

  const rawCtx = {
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') cleanups.push(dispose)
      return dispose
    },
    get(service) {
      if (service === 'connection') {
        return {
          fetch: {
            register(entry) {
              routes.set(entry.path, entry)
              return () => routes.delete(entry.path)
            },
          },
        }
      }
      if (service in extraServices) return extraServices[service]
      return undefined
    },
  }

  const ctx = new Proxy(rawCtx, {
    get(target, prop, receiver) {
      if (prop in target) return Reflect.get(target, prop, receiver)
      throw new Error(`cannot get property "${String(prop)}" without inject`)
    },
  })

  return {
    ctx,
    routes,
    dispose() {
      while (cleanups.length > 0) cleanups.pop()()
    },
  }
}

test('sanitizeSettings clamps numeric ranges and rejects invalid enums', () => {
  const sanitized = sanitizeSettings({
    enabled: false,
    composerPalette: 'invalid-palette',
    composerSpeed: 99,
    composerThickness: 0.01,
    sidebarStyle: 'bad-style',
    sidebarPalette: 'neon',
    sidebarSpeed: 'nan',
    orbEnabled: false,
    orbPlacement: 'bad-placement',
    orbOpacity: 0.01,
    orbSize: 999,
    alwaysPreview: true,
  })

  assert.deepEqual(sanitized, {
    enabled: false,
    composerBeam: true,
    composerPalette: 'gemini',
    composerSpeed: 2,
    composerThickness: 0.25,
    sidebarBeam: true,
    sidebarStyle: 'pulse-inner',
    sidebarPalette: 'neon',
    sidebarSpeed: 1,
    orbEnabled: false,
    orbPlacement: 'composer-center',
    orbOpacity: 0.1,
    orbSize: 110,
    alwaysPreview: true,
  })
})

test('host settings GET/POST persists atomically and validates payloads', async () => {
  const tempDir = mkdtempSync(join(tmpdir(), 'dsh-powertools-glow-test-'))
  const settingsPath = join(tempDir, 'settings.json')

  try {
    const host1 = createMockHostContext()
    applyHost(host1.ctx, { settingsPath })

    const route = host1.routes.get('/api/powertools-glow.settings')
    assert.ok(route)

    const initialRes = await route.fetch(new Request('http://localhost/api/powertools-glow.settings'))
    assert.equal(initialRes.status, 200)
    assert.deepEqual(await initialRes.json(), DEFAULT_SETTINGS)

    const badJsonRes = await route.fetch(new Request('http://localhost/api/powertools-glow.settings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{not-json',
    }))
    assert.equal(badJsonRes.status, 400)

    const arrayRes = await route.fetch(new Request('http://localhost/api/powertools-glow.settings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify([1, 2, 3]),
    }))
    assert.equal(arrayRes.status, 400)

    const updateRes = await route.fetch(new Request('http://localhost/api/powertools-glow.settings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        composerPalette: 'aurora',
        composerSpeed: 1.5,
        sidebarStyle: 'pulse-outside',
        alwaysPreview: true,
      }),
    }))
    assert.equal(updateRes.status, 200)
    const updated = await updateRes.json()
    assert.equal(updated.composerPalette, 'aurora')
    assert.equal(updated.composerSpeed, 1.5)
    assert.equal(updated.sidebarStyle, 'pulse-outside')
    assert.equal(updated.alwaysPreview, true)

    const persisted = JSON.parse(readFileSync(settingsPath, 'utf8'))
    assert.deepEqual(persisted, updated)
    host1.dispose()

    const host2 = createMockHostContext()
    applyHost(host2.ctx, { settingsPath })
    const reloadRes = await host2.routes.get('/api/powertools-glow.settings').fetch(
      new Request('http://localhost/api/powertools-glow.settings'),
    )
    assert.deepEqual(await reloadRes.json(), updated)
    host2.dispose()
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }
})

test('host resolves dshHomePath as a function when profileContext is absent', async () => {
  const tempDir = mkdtempSync(join(tmpdir(), 'dsh-powertools-glow-home-'))
  try {
    const host = createMockHostContext({
      dshHomePath: () => tempDir,
    })
    applyHost(host.ctx, {})
    const route = host.routes.get('/api/powertools-glow.settings')
    const res = await route.fetch(new Request('http://localhost/api/powertools-glow.settings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sidebarStyle: 'sweep' }),
    }))
    assert.equal(res.status, 200)
    const expectedPath = join(tempDir, 'profiles', 'desktop', 'plugin-data', 'dsh-powertools-glow', 'settings.json')
    const saved = JSON.parse(readFileSync(expectedPath, 'utf8'))
    assert.equal(saved.sidebarStyle, 'sweep')
    host.dispose()
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }
})

test('client loads into __ModuleLoader__, registers settings.section, syncs sidebar rows, and disposes cleanly', async () => {
  const clientSource = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
  const headStyles = []
  const docAttrs = new Map()
  const docStyles = new Map()
  const sidebarRows = []
  const statusListeners = new Set()

  const makeDomEl = (tag, initialAttrs = {}, rect = { width: 420, height: 90, top: 0, left: 0, bottom: 90, right: 420 }) => {
    const attrs = new Map(Object.entries(initialAttrs))
    const children = []
    const el = {
      tagName: tag.toUpperCase(),
      isConnected: true,
      parentElement: null,
      children,
      style: {
        setProperty: () => {},
        getPropertyValue: () => '',
        removeProperty: () => {},
      },
      className: '',
      textContent: '',
      classList: {
        contains: (cls) => String(el.className || '').split(/\s+/).includes(cls),
      },
      get firstChild() { return children[0] ?? null },
      setAttribute: (k, v) => attrs.set(k, String(v)),
      getAttribute: (k) => attrs.get(k) ?? null,
      hasAttribute: (k) => attrs.has(k),
      removeAttribute: (k) => attrs.delete(k),
      appendChild: (node) => {
        node.parentElement = el
        children.push(node)
        return node
      },
      insertBefore: (node, ref) => {
        node.parentElement = el
        const idx = ref ? children.indexOf(ref) : -1
        if (idx >= 0) children.splice(idx, 0, node)
        else children.unshift(node)
        return node
      },
      remove() {
        this.isConnected = false
        if (this.parentElement) {
          const i = this.parentElement.children.indexOf(this)
          if (i >= 0) this.parentElement.children.splice(i, 1)
          this.parentElement = null
        }
        const idx = headStyles.indexOf(this)
        if (idx >= 0) headStyles.splice(idx, 1)
      },
      addEventListener: () => {},
      removeEventListener: () => {},
      getBoundingClientRect: () => rect,
      closest: () => null,
      querySelector: (sel) => el.querySelectorAll(sel)[0] ?? null,
      querySelectorAll: (sel) => {
        const hits = []
        const walk = (list) => {
          for (const c of list) {
            if (!c || typeof c !== 'object') continue
            if (sel.includes('data-dpg-sb-layer') && c.getAttribute?.('data-dpg-sb-layer') === 'true') hits.push(c)
            else if (sel.includes('data-dcu-glass-composer-surface') && c.hasAttribute?.('data-dcu-glass-composer-surface')) hits.push(c)
            else if (sel.includes('runningContent') && String(c.className || '').includes('runningContent')) hits.push(c)
            if (Array.isArray(c.children)) walk(c.children)
          }
        }
        walk(children)
        return hits
      },
    }
    return el
  }

  const rowRun = makeDomEl('div', { 'data-row-key': 'session:s-run', 'aria-selected': 'true' })
  const rowWait = makeDomEl('div', { 'data-row-key': 'session:s-wait', 'aria-selected': 'false' })
  const rowIdle = makeDomEl('div', { 'data-row-key': 'session:s-idle', 'aria-selected': 'false' })
  sidebarRows.push(rowRun, rowWait, rowIdle)

  const composerCard = makeDomEl('div', { 'data-composer-card': 'true' }, { width: 520, height: 96, top: 0, left: 0, bottom: 96, right: 520 })
  const approvalWrap = makeDomEl('div', { 'data-approval-key': 'req-1' })
  const approvalCard = makeDomEl('div', {}, { width: 520, height: 140, top: 0, left: 0, bottom: 140, right: 520 })
  approvalWrap.appendChild(approvalCard)
  const questionWrap = makeDomEl('div', { 'data-question-key': 'q-1' })
  const questionCard = makeDomEl('section', {}, { width: 520, height: 180, top: 0, left: 0, bottom: 180, right: 520 })
  questionWrap.appendChild(questionCard)
  const headerEl = makeDomEl('header', { 'data-window-drag': '' })
  const headerActions = makeDomEl('div', { 'data-slot': 'conversation.session.header.actions' })
  headerEl.appendChild(headerActions)
  const genericHeaderEl = makeDomEl('header', { 'data-window-drag': '' })
  let sessionHeaderVisible = true
  const runningRow = makeDomEl('div', { 'data-chat-running': 'true' })
  const runningContent = makeDomEl('span')
  runningContent.className = 'runningContent'
  runningRow.appendChild(runningContent)

  const makeNode = (tag) => makeDomEl(tag)

  const savedGlobals = {
    window: globalThis.window,
    document: globalThis.document,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
    fetch: globalThis.fetch,
  }

  let loadedModule = null
  const mockReact = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useRef: (v) => ({ current: v }),
    useEffect: () => {},
    useSyncExternalStore: (_sub, getSnap) => getSnap(),
  }

  try {
    globalThis.requestAnimationFrame = (fn) => setTimeout(() => fn(Date.now()), 0)
    globalThis.cancelAnimationFrame = (id) => clearTimeout(id)
    let serverMockSettings = { ...DEFAULT_SETTINGS }
    globalThis.fetch = async (_url, init) => {
      if (init?.method === 'POST' && init.body) {
        serverMockSettings = JSON.parse(init.body)
      }
      return new Response(JSON.stringify(serverMockSettings), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }
    globalThis.document = {
      documentElement: {
        lang: 'zh',
        getAttribute: (k) => docAttrs.get(k) ?? null,
        setAttribute: (k, v) => docAttrs.set(k, String(v)),
        removeAttribute: (k) => docAttrs.delete(k),
        style: {
          getPropertyValue: (k) => docStyles.get(k) ?? '',
          setProperty: (k, v) => docStyles.set(k, String(v)),
          removeProperty: (k) => docStyles.delete(k),
        },
      },
      body: {
        hasAttribute: (k) => k === 'data-ds-dark-theme',
      },
      head: {
        appendChild: (node) => { headStyles.push(node); return node },
      },
      hidden: false,
      hasFocus: () => true,
      getElementById: (id) => headStyles.find((s) => s.id === id) ?? null,
      createElement: makeNode,
      createElementNS: (_ns, tag) => makeNode(tag),
      addEventListener: () => {},
      removeEventListener: () => {},
      querySelector: (sel) => globalThis.document.querySelectorAll(sel)[0] ?? null,
      querySelectorAll: (sel) => {
        if (sel.includes('data-row-key^="session:"')) return sidebarRows
        if (sel.includes('data-dpg-sb-running="true"')) {
          return sidebarRows.filter((r) => r.getAttribute('data-dpg-sb-running') === 'true')
        }
        if (sel.includes('data-composer-card')) return [composerCard]
        if (sel.includes('data-approval-key')) return [approvalWrap]
        if (sel.includes('data-question-key')) return [questionWrap]
        if (sel.includes('conversation.session.header.actions')) return sessionHeaderVisible ? [headerActions] : []
        if (sel.includes('data-window-drag')) return [sessionHeaderVisible ? headerEl : genericHeaderEl]
        if (sel.includes('data-chat-running')) return [runningRow]
        return []
      },
    }
    globalThis.window = {
      __ModuleLoader__: {
        load(entry) { loadedModule = entry },
      },
      localStorage: {
        getItem: () => null,
        setItem: () => {},
      },
      addEventListener: () => {},
      removeEventListener: () => {},
    }

    const fn = new Function(clientSource)
    fn()
    assert.ok(loadedModule)
    assert.equal(loadedModule.id, '@local/dsh-powertools-glow')

    const plugin = loadedModule.factory((id) => {
      if (id === 'react') return mockReact
      throw new Error(`Unexpected require: ${id}`)
    })
    assert.deepEqual(plugin.inject, ['slots'])

    const registeredSlots = []
    const cleanups = []
    const statusMap = new Map([
      ['s-run', { running: true }],
      ['s-wait', { running: false, pendingInteraction: { kind: 'approval' } }],
      ['s-idle', { running: false }],
    ])

    const rawCtx = {
      slots: {
        inject: (_name, cb) => cb(),
        register: (meta, comp) => {
          registeredSlots.push({ meta, comp })
          return () => {}
        },
      },
      get: (name) => {
        if (name === 'uiSession.sessionStatus') {
          return {
            getSnapshot: () => statusMap,
            subscribe: (cb) => { statusListeners.add(cb); return () => statusListeners.delete(cb) },
          }
        }
        if (name === 'sessions') {
          return {
            list: {
              getSnapshot: () => ({
                byId: {
                  's-run': { id: 's-run', running: true, retainedBy: { mainView: 1 } },
                  's-wait': { id: 's-wait', running: false },
                  's-idle': { id: 's-idle', running: false },
                },
              }),
              subscribe: () => () => {},
            },
          }
        }
        return undefined
      },
      effect: (cb) => {
        const d = cb()
        if (typeof d === 'function') cleanups.push(d)
        return d
      },
      on: () => () => {},
    }
    const ctx = new Proxy(rawCtx, {
      get(target, prop, receiver) {
        if (prop in target) return Reflect.get(target, prop, receiver)
        throw new Error(`cannot get property "${String(prop)}" without inject`)
      },
    })

    plugin.apply(ctx)
    assert.equal(registeredSlots.length, 1)
    assert.equal(registeredSlots[0].meta.name, 'settings.section')
    assert.equal(registeredSlots[0].meta.id, 'dsh-powertools-glow')
    assert.equal(headStyles.length, 1)

    // Verify sidebar rows stamped according to status
    assert.equal(rowRun.getAttribute('data-dpg-sb-running'), 'true')
    assert.equal(rowRun.getAttribute('data-dpg-sb-state'), 'running')
    assert.equal(rowRun.children.length, 1)

    assert.equal(rowWait.getAttribute('data-dpg-sb-running'), 'true')
    assert.equal(rowWait.getAttribute('data-dpg-sb-state'), 'waiting')
    assert.equal(rowWait.children.length, 1)

    assert.equal(rowIdle.getAttribute('data-dpg-sb-running'), null)
    assert.equal(rowIdle.children.length, 0)

    let notifyCount = 0
    let activeUnsub = null
    const findVNode = (node, pred) => {
      if (!node || typeof node !== 'object') return null
      if (Array.isArray(node)) {
        for (const item of node) {
          const hit = findVNode(item, pred)
          if (hit) return hit
        }
        return null
      }
      if (pred(node)) return node
      return findVNode(node.children, pred) || findVNode(node.props?.children, pred)
    }

    const SettingsComp = registeredSlots[0].comp
    let capturedSub = null
    const prevUseSync = mockReact.useSyncExternalStore
    mockReact.useSyncExternalStore = (sub, getSnap) => {
      capturedSub = sub
      return getSnap()
    }
    const vdom = SettingsComp()
    mockReact.useSyncExternalStore = prevUseSync

    assert.equal(typeof capturedSub, 'function')
    const resubscribeListener = () => {
      notifyCount += 1
      assert.ok(notifyCount < 10, `infinite store notification loop detected: ${notifyCount}`)
      activeUnsub?.()
      activeUnsub = capturedSub(resubscribeListener)
    }
    activeUnsub = capturedSub(resubscribeListener)

    const auroraChip = findVNode(vdom, (n) => n.props?.className === 'dpg-chip' && Boolean(findVNode(n.children, (c) => c?.props?.paletteKey === 'aurora')))
    assert.ok(auroraChip, 'expected aurora palette chip in settings VDOM')
    auroraChip.props.onClick()
    await new Promise((resolve) => setTimeout(resolve, 20))
    activeUnsub?.()
    assert.ok(notifyCount >= 1 && notifyCount <= 3, `expected bounded notifications, got ${notifyCount}`)

    assert.equal(docAttrs.get('data-dpg-sb-style'), 'pulse-inner')
    assert.equal(docAttrs.get('data-dpg-sb-palette'), 'aurora')

    // Verify default composer-center orb mounted on composerCard, while takeover cards keep beam only (no orb)
    assert.equal(composerCard.getAttribute('data-dpg-composer-orb-active'), 'true')
    assert.ok(composerCard.children.some((c) => c.className === 'dpg-composer-orb-layer'))
    assert.equal(approvalCard.getAttribute('data-dpg-composer-host'), 'true')
    assert.equal(approvalCard.getAttribute('data-dpg-composer-orb-active'), null)
    assert.equal(approvalCard.children.some((c) => c.className === 'dpg-composer-orb-layer'), false)
    assert.equal(questionCard.getAttribute('data-dpg-composer-host'), 'true')
    assert.equal(questionCard.getAttribute('data-dpg-composer-orb-active'), null)
    assert.equal(questionCard.children.some((c) => c.className === 'dpg-composer-orb-layer'), false)

    // Switch orb placement to header and verify composer orb cleans up and header pill mounts
    const headerChip = findVNode(vdom, (n) => n.props?.className === 'dpg-chip' && n.children?.includes?.('会话标题栏'))
    assert.ok(headerChip, 'expected header placement chip in settings VDOM')
    headerChip.props.onClick()
    await new Promise((resolve) => setTimeout(resolve, 25))
    assert.equal(composerCard.getAttribute('data-dpg-composer-orb-active'), null)
    assert.equal(headerEl.children[0]?.className, 'dpg-header-orb-pill')
    assert.equal(headerEl.children[0]?.children.length, 1)
    assert.equal(headerEl.children[0]?.children[0]?.className, 'dpg-orb-wrap')

    // Regression: non-conversation pages (e.g. Plugins page with generic header[data-window-drag]) must NOT mount orb
    sessionHeaderVisible = false
    for (const cb of statusListeners) cb()
    await new Promise((resolve) => setTimeout(resolve, 25))
    assert.equal(genericHeaderEl.children.length, 0)
    sessionHeaderVisible = true
    for (const cb of statusListeners) cb()
    await new Promise((resolve) => setTimeout(resolve, 25))
    assert.equal(headerEl.children[0]?.className, 'dpg-header-orb-pill')

    // Switch orb placement to status-line and verify runningIcon suppression slot mounts
    const statusLineChip = findVNode(vdom, (n) => n.props?.className === 'dpg-chip' && n.children?.includes?.('状态行 (替换鲸鱼尾)'))
    assert.ok(statusLineChip, 'expected status-line placement chip in settings VDOM')
    statusLineChip.props.onClick()
    await new Promise((resolve) => setTimeout(resolve, 25))
    assert.equal(runningRow.getAttribute('data-dpg-orb-status-active'), 'true')
    assert.ok(runningContent.children.some((c) => c.className === 'dpg-status-orb-slot'))
    assert.equal(headerEl.children.some((c) => c.className === 'dpg-header-orb-pill'), false)

    // Verify LiveMiniPreview includes the '已完成' terminal state pill
    const previewVNode = findVNode(vdom, (n) => typeof n.type === 'function' && n.props?.t)
    assert.ok(previewVNode, 'expected LiveMiniPreview vnode')
    const previewTree = previewVNode.type(previewVNode.props)
    const completePreviewBtn = findVNode(previewTree, (n) => n.props?.className === 'dpg-preview-mode-btn' && n.children?.includes?.('已完成'))
    assert.ok(completePreviewBtn, 'expected 已完成 mode button in LiveMiniPreview')

    // Dispose lifecycle and verify clean teardown
    while (cleanups.length > 0) cleanups.pop()()
    assert.equal(headStyles.length, 0)
    assert.equal(rowRun.getAttribute('data-dpg-sb-running'), null)
    assert.equal(runningRow.getAttribute('data-dpg-orb-status-active'), null)
    assert.equal(composerCard.getAttribute('data-dpg-composer-orb-active'), null)
    assert.equal(approvalCard.getAttribute('data-dpg-composer-orb-active'), null)
    assert.equal(approvalCard.getAttribute('data-dpg-composer-host'), null)
    assert.equal(questionCard.getAttribute('data-dpg-composer-orb-active'), null)
    assert.equal(questionCard.getAttribute('data-dpg-composer-host'), null)
    assert.equal(docAttrs.size, 0)

    // Unit-test resolveDshOrbMode & extractEventSignals across real DSH events
    const { extractEventSignals, resolveDshOrbMode, createOrbModeSmoother, orbParticleTarget, ORB_SEEDS, ORB_CONN_EDGES, ORB_CONN_PULSE_EDGES } = plugin._internals
    assert.equal(resolveDshOrbMode({ running: false }), null)
    assert.equal(resolveDshOrbMode({ running: false, completed: true }), 'complete')
    assert.equal(resolveDshOrbMode({ running: false, failed: true }), 'error')
    assert.equal(resolveDshOrbMode({ running: false, pendingInteraction: { kind: 'approval' } }), 'breathing')
    assert.equal(resolveDshOrbMode({ running: true, retrying: true }), 'connecting')
    assert.equal(resolveDshOrbMode({ running: true, runningCalls: [{ name: 'read_file' }] }), 'searching')
    assert.equal(resolveDshOrbMode({ running: true, runningCalls: [{ name: 'edit_file' }] }), 'working')
    assert.equal(resolveDshOrbMode({ running: true, runningCalls: [{ name: 'invoke_subagent' }] }), 'connecting')
    assert.equal(resolveDshOrbMode({ running: true, runningCalls: [{ name: 'mcp__argus__list_services' }] }), 'connecting')
    assert.equal(resolveDshOrbMode({ running: true, partialBlocks: [{ kind: 'reasoning', text: 'thinking' }] }), 'solving')
    assert.equal(resolveDshOrbMode({ running: true, partialBlocks: [{ kind: 'text', text: 'replying' }] }), 'composing')

    // Streaming tool-call-delta keeps initial tool name across subsequent argument deltas
    const streamMcpSig = extractEventSignals([
      { type: 'event', event: { seq: 1, type: 'turn/start' } },
      { type: 'transient', event: { seq: 1, type: 'assistant/live-chunk', data: { chunk: { type: 'tool-call-delta', index: 0, id: 'call-1', name: 'mcp__argus__list_services', argumentsDelta: '{' } } } },
      { type: 'transient', event: { seq: 1, type: 'assistant/live-chunk', data: { chunk: { type: 'tool-call-delta', index: 0, id: 'call-1', argumentsDelta: '}' } } } },
    ])
    assert.equal(streamMcpSig.streamingKind, 'tool-call')
    assert.equal(streamMcpSig.streamingToolName, 'mcp__argus__list_services')
    assert.equal(resolveDshOrbMode({ running: true, ...streamMcpSig }), 'connecting')

    // Fresh turn before first model chunk is awaiting model -> connecting
    const freshSig = extractEventSignals([{ type: 'event', event: { seq: 1, type: 'turn/start' } }])
    assert.equal(freshSig.awaitingModel, true)
    assert.equal(resolveDshOrbMode({ running: true, ...freshSig }), 'connecting')

    // Concurrent tool/call tracking + removal on tool/result -> awaitingModel (connecting) -> reasoning-delta (solving)
    const concurrentEntries = [
      { type: 'event', event: { seq: 1, type: 'turn/start' } },
      { type: 'transient', event: { seq: 1, type: 'assistant/live-chunk', data: { chunk: { type: 'tool-call-delta', index: 0, id: 'c2', name: 'fl_bash', argumentsDelta: '{}' } } } },
      { type: 'event', event: { seq: 2, type: 'tool/call', data: { callId: 'c1', name: 'mcp__argus__list_services' } } },
      { type: 'event', event: { seq: 3, type: 'tool/call', data: { callId: 'c2', name: 'fl_bash' } } },
    ]
    assert.equal(resolveDshOrbMode({ running: true, ...extractEventSignals(concurrentEntries) }), 'connecting')
    concurrentEntries.push({ type: 'event', event: { seq: 4, type: 'tool/result', data: { message: { source: { callId: 'c1' } } } } })
    assert.equal(resolveDshOrbMode({ running: true, ...extractEventSignals(concurrentEntries) }), 'working')
    concurrentEntries.push({ type: 'event', event: { seq: 5, type: 'tool/result', data: { message: { source: { callId: 'c2' } } } } })
    const postToolSig = extractEventSignals(concurrentEntries)
    assert.equal(postToolSig.awaitingModel, true)
    assert.equal(resolveDshOrbMode({ running: true, ...postToolSig }), 'connecting')
    concurrentEntries.push({ type: 'transient', event: { seq: 5, type: 'assistant/live-chunk', data: { chunk: { type: 'reasoning-delta', index: 0, text: 'analyzing' } } } })
    const nextThinkSig = extractEventSignals(concurrentEntries)
    assert.equal(nextThinkSig.awaitingModel, false)
    assert.equal(resolveDshOrbMode({ running: true, ...nextThinkSig }), 'solving')

    // read_file durable call & PTC subcall dispatch lifecycle
    assert.equal(resolveDshOrbMode({
      running: true,
      ...extractEventSignals([
        { type: 'event', event: { seq: 1, type: 'turn/start' } },
        { type: 'event', event: { seq: 2, type: 'tool/call', data: { callId: 'r1', name: 'read_file' } } },
      ]),
    }), 'searching')
    const ptcEntries = [
      { type: 'event', event: { seq: 1, type: 'turn/start' } },
      { type: 'event', event: { seq: 2, type: 'tool/ptc-dispatch-start', data: { subCallId: 'sub1', name: 'mcp__ssh-mcp__ssh_exec' } } },
    ]
    assert.equal(resolveDshOrbMode({ running: true, ...extractEventSignals(ptcEntries) }), 'connecting')
    ptcEntries.push({ type: 'event', event: { seq: 3, type: 'tool/ptc-dispatch', data: { subCallId: 'sub1' } } })
    assert.equal(resolveDshOrbMode({ running: true, ...extractEventSignals(ptcEntries) }), 'connecting')

    // Normal vs error turn/end
    const normalEnd = extractEventSignals([
      { type: 'event', event: { seq: 1, type: 'turn/start' } },
      { type: 'event', event: { seq: 2, type: 'turn/end', data: { reason: { kind: 'complete' } } } },
    ])
    assert.equal(normalEnd.hasTurnEnd, true)
    assert.equal(normalEnd.turnFailed, false)
    const errEnd = extractEventSignals([
      { type: 'event', event: { seq: 1, type: 'turn/start' } },
      { type: 'event', event: { seq: 2, type: 'turn/end', data: { reason: { kind: 'error' } } } },
    ])
    assert.equal(errEnd.hasTurnEnd, true)
    assert.equal(errEnd.turnFailed, true)

    // Unit-test createOrbModeSmoother anti-flicker & dwell rules with deterministic clock
    let clock = 1000
    const smoother = createOrbModeSmoother({ minDwellMs: 900, returnToSolvingDelayMs: 180, now: () => clock })
    assert.deepEqual(smoother.evaluate('solving'), { mode: 'solving', nextCheckMs: 0 })
    clock += 20
    assert.deepEqual(smoother.evaluate('searching'), { mode: 'searching', nextCheckMs: 0 })
    clock += 80
    assert.deepEqual(smoother.evaluate('solving'), { mode: 'searching', nextCheckMs: 820 })
    clock += 819
    assert.deepEqual(smoother.evaluate('solving'), { mode: 'searching', nextCheckMs: 1 })
    clock += 1
    assert.deepEqual(smoother.evaluate('solving'), { mode: 'solving', nextCheckMs: 0 })

    // Inter-tool 100ms gap after dwell expires stays smoothly in working
    clock += 50
    assert.deepEqual(smoother.evaluate('working'), { mode: 'working', nextCheckMs: 0 })
    clock += 1000
    assert.deepEqual(smoother.evaluate('solving'), { mode: 'working', nextCheckMs: 180 })
    clock += 100
    assert.deepEqual(smoother.evaluate('working'), { mode: 'working', nextCheckMs: 0 })

    // Immediate terminal & approval transitions
    assert.deepEqual(smoother.evaluate('breathing'), { mode: 'breathing', nextCheckMs: 0 })
    assert.deepEqual(smoother.evaluate('searching'), { mode: 'searching', nextCheckMs: 0 })
    assert.deepEqual(smoother.evaluate('complete'), { mode: 'complete', nextCheckMs: 0 })

    // Regression: working mode stays spherical (no horizontal collapse) even after t = 120s
    let simT = 120
    const dt = 0.016
    const k = 1 - Math.exp(-dt * 6.2)
    const simParticles = Array.from({ length: 128 }, (_, i) => orbParticleTarget('working', i, simT))
    for (let frame = 0; frame < 60; frame++) {
      simT += dt
      for (let i = 0; i < 128; i++) {
        const p = simParticles[i]
        const tg = orbParticleTarget('working', i, simT)
        p.x += (tg.x - p.x) * k
        p.y += (tg.y - p.y) * k
        p.z += (tg.z - p.z) * k
      }
    }
    const equatorial = simParticles.filter((p) => Math.abs(p.y) < 0.35)
    const avgHorizRadius = equatorial.reduce((sum, p) => sum + Math.hypot(p.x, p.z), 0) / equatorial.length
    assert.ok(avgHorizRadius > 0.65, `expected spherical working radius > 0.65, got ${avgHorizRadius}`)

    // Regression: connecting hubs & background dust stay balanced across both hemispheres at t=0 and t=120
    for (const checkT of [0, 120]) {
      const hubYs = []
      const bgYs = []
      for (let i = 0; i < ORB_SEEDS.length; i++) {
        const pt = orbParticleTarget('connecting', i, checkT)
        if (ORB_SEEDS[i].isConnHub) hubYs.push(pt.y)
        else bgYs.push(pt.y)
      }
      assert.equal(hubYs.length, 26)
      assert.equal(bgYs.length, 102)
      const meanHubY = hubYs.reduce((a, b) => a + b, 0) / hubYs.length
      assert.ok(Math.abs(meanHubY) < 0.15, `t=${checkT}: hub mean y drifted to ${meanHubY}`)
      assert.ok(hubYs.filter((y) => y < -0.3).length >= 6, `t=${checkT}: too few upper hubs`)
      assert.ok(hubYs.filter((y) => y > 0.3).length >= 6, `t=${checkT}: too few lower hubs`)
      assert.ok(Math.min(...bgYs) < -0.85, `t=${checkT}: bg dust missing upper cap`)
      assert.ok(Math.max(...bgYs) > 0.85, `t=${checkT}: bg dust missing lower cap`)
    }
    assert.ok(ORB_CONN_EDGES.length >= 30 && ORB_CONN_EDGES.length <= 120, `unexpected edge count: ${ORB_CONN_EDGES.length}`)
    assert.equal(ORB_CONN_PULSE_EDGES.length, 6)
    const pulseMidYs = ORB_CONN_PULSE_EDGES.map(([ia, ib]) => (ORB_SEEDS[ia].hubFy + ORB_SEEDS[ib].hubFy) * 0.5)
    assert.ok(pulseMidYs.some((y) => y < -0.2), `pulse edges missing upper hemisphere: ${pulseMidYs}`)
    assert.ok(pulseMidYs.some((y) => y > 0.2), `pulse edges missing lower hemisphere: ${pulseMidYs}`)

    // Regression: complete ring has exactly 42 evenly spaced dots (no 12 o'clock seam pinch)
    const completeDots = []
    for (let i = 0; i < ORB_SEEDS.length; i++) {
      const pt = orbParticleTarget('complete', i, 1.2)
      if (pt.a > 0.5) completeDots.push(pt)
    }
    assert.equal(completeDots.length, 42)
    const ringGaps = completeDots.map((p, idx) => {
      const q = completeDots[(idx + 1) % completeDots.length]
      return Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z)
    })
    const minGap = Math.min(...ringGaps)
    const maxGap = Math.max(...ringGaps)
    assert.ok(maxGap / minGap < 1.05, `complete ring spacing uneven: min=${minGap}, max=${maxGap}`)
  } finally {
    globalThis.window = savedGlobals.window
    globalThis.document = savedGlobals.document
    globalThis.requestAnimationFrame = savedGlobals.requestAnimationFrame
    globalThis.cancelAnimationFrame = savedGlobals.cancelAnimationFrame
    globalThis.fetch = savedGlobals.fetch
  }
})

test('host writeChain recovers after a failed write and keeps memory state consistent', async () => {
  const tempDir = mkdtempSync(join(tmpdir(), 'dsh-powertools-glow-chain-'))
  const blockingPath = join(tempDir, 'settings.json')
  mkdirSync(blockingPath)

  try {
    const host = createMockHostContext()
    applyHost(host.ctx, { settingsPath: blockingPath })
    const route = host.routes.get('/api/powertools-glow.settings')

    const failRes = await route.fetch(new Request('http://localhost/api/powertools-glow.settings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ orbSize: 96 }),
    }))
    assert.equal(failRes.status, 500)
    const afterFail = await (await route.fetch(new Request('http://localhost/api/powertools-glow.settings'))).json()
    assert.equal(afterFail.orbSize, DEFAULT_SETTINGS.orbSize)

    rmSync(blockingPath, { recursive: true, force: true })
    const okRes = await route.fetch(new Request('http://localhost/api/powertools-glow.settings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ orbSize: 92 }),
    }))
    assert.equal(okRes.status, 200)
    assert.equal((await okRes.json()).orbSize, 92)
    host.dispose()
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }
})

test('incremental extractEventSignals matches full scan and switching mainId disposes stale bindingWatchers', async () => {
  const fsMod = await import('node:fs')
  const { pathToFileURL } = await import('node:url')
  const clientUrl = pathToFileURL(join(import.meta.dirname, '..', 'client.js'))
  const src = fsMod.readFileSync(clientUrl, 'utf8')

  let loaded = null
  const savedGlobals = {
    window: globalThis.window,
    document: globalThis.document,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
    fetch: globalThis.fetch,
  }
  try {
    const fakeWindow = {
      __ModuleLoader__: { load(entry) { loaded = entry } },
      localStorage: { getItem: () => null, setItem() {} },
      addEventListener() {},
      removeEventListener() {},
      matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
      devicePixelRatio: 1,
    }
    const fakeDocEl = { lang: 'zh', style: { getPropertyValue: () => '', setProperty() {}, removeProperty() {} }, getAttribute: () => null, setAttribute() {}, removeAttribute() {} }
    globalThis.window = fakeWindow
    globalThis.document = {
      documentElement: fakeDocEl,
      body: { hasAttribute: () => false },
      head: { appendChild() {} },
      hidden: false,
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => ({ style: { setProperty() {}, removeProperty() {} }, setAttribute() {}, removeAttribute() {}, remove() {}, appendChild() {}, getContext: () => null, isConnected: false }),
      addEventListener() {},
      removeEventListener() {},
    }
    globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0)
    globalThis.cancelAnimationFrame = (id) => clearTimeout(id)
    globalThis.fetch = async () => ({ ok: true, json: async () => DEFAULT_SETTINGS })

    new Function(src)()
    const mod = loaded.factory((id) => {
      if (id === 'react') return { createElement: () => null, useRef: () => ({ current: null }), useEffect() {}, useState: (v) => [v, () => {}], useSyncExternalStore: () => ({ settings: DEFAULT_SETTINGS }) }
      throw new Error(`unexpected require: ${id}`)
    })

    const { extractEventSignals, createEventSignalState, applyEventEntries, finalizeEventSignals } = mod._internals
    const events = [
      { event: { type: 'turn/start' } },
      { event: { type: 'assistant/live-chunk', data: { chunk: { type: 'reasoning-delta', text: 'think' } } } },
      { event: { type: 'tool/call', data: { callId: 'c1', name: 'read_file' } } },
      { event: { type: 'tool/result', data: { message: { source: { callId: 'c1' } } } } },
      { event: { type: 'assistant/live-chunk', data: { chunk: { type: 'text-delta', text: 'hello' } } } },
    ]
    const incState = createEventSignalState()
    applyEventEntries(incState, events.slice(0, 2), 0)
    assert.deepEqual(finalizeEventSignals(incState), extractEventSignals(events.slice(0, 2)))
    applyEventEntries(incState, events, 2)
    assert.deepEqual(finalizeEventSignals(incState), extractEventSignals(events))

    // Verify bindingWatchers disposal on mainId switch
    let disposedA = 0
    let disposedB = 0
    let activeMain = 'sA'
    const listSubs = new Set()
    const cleanups = []
    const mockCtx = {
      slots: { inject: () => () => {}, register: () => () => {} },
      effect(fn) { const d = fn(); if (typeof d === 'function') cleanups.push(d); return d },
      on: () => () => {},
      get(service) {
        if (service === 'uiSession.sessionStatus') {
          return { getSnapshot: () => new Map(), subscribe: () => () => {} }
        }
        if (service === 'sessions') {
          return {
            list: {
              getSnapshot: () => ({
                byId: {
                  sA: { id: 'sA', running: false, retainedBy: { mainView: activeMain === 'sA' ? 1 : 0 } },
                  sB: { id: 'sB', running: false, retainedBy: { mainView: activeMain === 'sB' ? 1 : 0 } },
                },
              }),
              subscribe: (fn) => { listSubs.add(fn); return () => listSubs.delete(fn) },
            },
            binding: (id) => ({
              session: { getSnapshot: () => ({}), subscribe: () => () => { if (id === 'sA') disposedA++; if (id === 'sB') disposedB++ } },
              eventSource: { getSnapshot: () => ({ entries: [] }), subscribe: () => () => { if (id === 'sA') disposedA++; if (id === 'sB') disposedB++ } },
            }),
          }
        }
        return undefined
      },
    }
    mod.apply(mockCtx)
    await new Promise((r) => setTimeout(r, 20))
    assert.equal(disposedA, 0)
    activeMain = 'sB'
    for (const fn of listSubs) fn()
    await new Promise((r) => setTimeout(r, 20))
    assert.ok(disposedA >= 2, `expected sA watcher subscriptions to be disposed, got ${disposedA}`)
    assert.equal(disposedB, 0)
    while (cleanups.length) cleanups.pop()()
    assert.ok(disposedB >= 2)
  } finally {
    globalThis.window = savedGlobals.window
    globalThis.document = savedGlobals.document
    globalThis.requestAnimationFrame = savedGlobals.requestAnimationFrame
    globalThis.cancelAnimationFrame = savedGlobals.cancelAnimationFrame
    globalThis.fetch = savedGlobals.fetch
  }
})

test('drawMorphOrb never outputs NaN or black-dot fallback colors across all modes', async () => {
  const clientSource = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
  const savedGlobals = {
    window: globalThis.window,
    document: globalThis.document,
  }
  try {
    let loaded = null
    globalThis.window = {
      __ModuleLoader__: { load(entry) { loaded = entry } },
      localStorage: { getItem: () => null, setItem() {} },
      addEventListener() {},
      removeEventListener() {},
    }
    globalThis.document = {
      documentElement: { lang: 'zh', style: {} },
      body: { hasAttribute: () => true },
      head: { appendChild() {} },
      createElement: () => ({ style: {}, setAttribute() {}, remove() {}, appendChild() {}, getContext: () => null }),
    }
    new Function(clientSource)()
    const mod = loaded.factory(() => ({ createElement: () => null }))
    const { orbParticleTarget, drawMorphOrb, ORB_SEEDS } = mod._internals

    const modes = ['solving', 'searching', 'working', 'composing', 'connecting', 'breathing', 'complete', 'error']
    const rgbaRe = /^rgba\(\d+,\d+,\d+,(?:0|1|0?\.\d+)\)$/
    const mockCtx2d = {
      fillStyle: '#000000',
      strokeStyle: '#000000',
      lineWidth: 1,
      lineCap: 'butt',
      lineJoin: 'miter',
      save() {},
      restore() {},
      clearRect() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      arc() {},
      stroke() {
        assert.match(String(this.strokeStyle), rgbaRe, `invalid strokeStyle: ${this.strokeStyle}`)
      },
      fill() {
        assert.match(String(this.fillStyle), rgbaRe, `invalid fillStyle: ${this.fillStyle}`)
      },
    }

    for (const mode of modes) {
      const channels = {
        edge: mode === 'connecting' ? 1 : 0,
        check: mode === 'complete' ? 1 : 0,
        err: mode === 'error' ? 1 : 0,
      }
      for (const isDark of [true, false]) {
        for (let t = 0; t <= 10; t += 0.25) {
          const particles = Array.from({ length: ORB_SEEDS.length }, (_, i) => orbParticleTarget(mode, i, t))
          mockCtx2d.fillStyle = '#000000'
          mockCtx2d.strokeStyle = '#000000'
          drawMorphOrb(mockCtx2d, 78, particles, channels, t, isDark, 1, mode)
        }
      }
    }
  } finally {
    globalThis.window = savedGlobals.window
    globalThis.document = savedGlobals.document
  }
})

test('attachStatusOrb commits each morph to completion before transitioning and converges quickly', () => {
  const clientSource = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
  const savedGlobals = {
    window: globalThis.window,
    document: globalThis.document,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
  }
  try {
    let loaded = null
    let nextRafId = 1
    let rafQueue = new Map()
    let clockMs = 1000
    const mockCtx2d = {
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      lineCap: 'butt',
      lineJoin: 'miter',
      save() {},
      restore() {},
      setTransform() {},
      clearRect() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      arc() {},
      stroke() {},
      fill() {},
    }
    const makeEl = (tag) => {
      const children = []
      const el = {
        tagName: tag.toUpperCase(),
        isConnected: true,
        parentElement: null,
        width: 0,
        height: 0,
        className: '',
        style: { width: '', height: '' },
        children,
        setAttribute() {},
        removeAttribute() {},
        appendChild(child) {
          child.parentElement = el
          children.push(child)
          return child
        },
        remove() {
          el.isConnected = false
          if (el.parentElement) {
            const idx = el.parentElement.children.indexOf(el)
            if (idx >= 0) el.parentElement.children.splice(idx, 1)
            el.parentElement = null
          }
        },
        getBoundingClientRect: () => ({ width: 48, height: 48, top: 0, left: 0, bottom: 48, right: 48 }),
        getContext: (kind) => (kind === '2d' ? mockCtx2d : null),
      }
      return el
    }

    globalThis.requestAnimationFrame = (cb) => {
      const id = nextRafId++
      rafQueue.set(id, cb)
      return id
    }
    globalThis.cancelAnimationFrame = (id) => {
      rafQueue.delete(id)
    }
    globalThis.window = {
      __ModuleLoader__: { load(entry) { loaded = entry } },
      localStorage: { getItem: () => null, setItem() {} },
      devicePixelRatio: 1,
      innerWidth: 1280,
      innerHeight: 800,
      addEventListener() {},
      removeEventListener() {},
      matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    }
    globalThis.document = {
      documentElement: { lang: 'zh', style: {}, clientWidth: 1280, clientHeight: 800 },
      body: { hasAttribute: () => true },
      head: { appendChild() {} },
      hidden: false,
      hasFocus: () => true,
      createElement: makeEl,
      addEventListener() {},
      removeEventListener() {},
    }

    const stepFrames = (count, dtMs = 16) => {
      for (let i = 0; i < count; i++) {
        clockMs += dtMs
        const batch = [...rafQueue.values()]
        rafQueue.clear()
        for (const cb of batch) cb(clockMs)
      }
    }

    new Function(clientSource)()
    const mod = loaded.factory(() => ({ createElement: () => null }))
    const mountEl = makeEl('div')
    const orb = mod._internals.attachStatusOrb(mountEl)

    // Start active in solving and advance 1 frame
    orb.update({ active: true, mode: 'solving', size: 48 })
    stepFrames(1)
    assert.equal(orb.getState().mode, 'solving')

    // Transition to searching -> enters morph lock immediately
    orb.update({ active: true, mode: 'searching', size: 48 })
    assert.equal(orb.getState().mode, 'searching')
    assert.equal(orb.getState().morphing, true)

    // Mid-morph (~96ms): rapid changes must queue & coalesce to latest without interrupting searching
    stepFrames(6, 16)
    orb.update({ active: true, mode: 'working', size: 48 })
    orb.update({ active: true, mode: 'composing', size: 48 })
    assert.equal(orb.getState().mode, 'searching')
    assert.equal(orb.getState().queuedMode, 'composing')

    // Finish remaining 0.42s morph + 0.14s hold -> commits to composing
    stepFrames(34, 16)
    assert.equal(orb.getState().mode, 'composing')
    assert.equal(orb.getState().morphing, true)
    assert.equal(orb.getState().queuedMode, null)

    // Complete composing morph
    stepFrames(30, 16)
    assert.equal(orb.getState().mode, 'composing')
    assert.equal(orb.getState().morphing, false)

    // Trigger complete -> converges & snaps cleanly quickly (~0.6s-1.2s)
    orb.update({ active: true, mode: 'complete', size: 48 })
    assert.equal(orb.getState().mode, 'complete')
    assert.equal(orb.getState().morphing, true)
    stepFrames(75, 16)
    assert.equal(orb.getState().mode, 'complete')
    assert.equal(orb.getState().morphing, false)

    orb.dispose()
  } finally {
    globalThis.window = savedGlobals.window
    globalThis.document = savedGlobals.document
    globalThis.requestAnimationFrame = savedGlobals.requestAnimationFrame
    globalThis.cancelAnimationFrame = savedGlobals.cancelAnimationFrame
  }
})
