window.__ModuleLoader__.load({
  id: '@local/dsh-powertools-glow',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const SETTINGS_ROUTE = 'api/powertools-glow.settings'
    const STORAGE_KEY = 'dsh-powertools-glow:settings'

    const STYLE_ID = 'dsh-powertools-glow-style'
    const COMPOSER_HOST_ATTR = 'data-dpg-composer-host'
    const COMPOSER_ACTIVE_ATTR = 'data-dpg-composer-active'
    const COMPOSER_ORB_ACTIVE_ATTR = 'data-dpg-composer-orb-active'
    const SB_LAYER_ATTR = 'data-dpg-sb-layer'
    const SB_RUNNING_ATTR = 'data-dpg-sb-running'
    const SB_STATE_ATTR = 'data-dpg-sb-state'
    const ORB_UI_ATTR = 'data-dpg-orb-ui'
    const STATUS_ORB_ACTIVE_ATTR = 'data-dpg-orb-status-active'

    const COMPOSER_PALETTES = ['gemini', 'aurora', 'colorful', 'neon', 'accent']
    const SIDEBAR_STYLES = ['pulse-inner', 'pulse-outside', 'sweep']
    const SIDEBAR_PALETTES = ['sync', 'gemini', 'aurora', 'colorful', 'neon', 'accent']
    const ORB_PLACEMENTS = ['composer-center', 'composer-left', 'header', 'status-line']
    const ORB_MODES = ['solving', 'searching', 'working', 'composing', 'connecting', 'complete']

    const DEFAULT_SETTINGS = {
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
    }

    const BEAM_PALETTES = {
      gemini: [
        [0.26, 0.52, 0.96, 1],
        [0.61, 0.45, 0.80, 1],
        [0.92, 0.26, 0.21, 1],
        [0.98, 0.55, 0.20, 1],
        [0.98, 0.74, 0.02, 1],
        [0.20, 0.66, 0.33, 1],
      ],
      aurora: [
        [0.16, 0.88, 0.62, 1],
        [0.15, 0.74, 0.98, 1],
        [0.46, 0.38, 0.98, 1],
        [0.86, 0.44, 0.98, 1],
      ],
      colorful: [
        [0.20, 0.82, 0.44, 1],
        [0.18, 0.58, 0.95, 1],
        [0.68, 0.34, 0.95, 1],
        [0.98, 0.34, 0.64, 1],
        [0.98, 0.62, 0.22, 1],
      ],
      neon: [
        [0.00, 0.84, 0.98, 1],
        [0.28, 0.40, 1.00, 1],
        [0.82, 0.20, 0.98, 1],
        [0.98, 0.20, 0.58, 1],
      ],
      waiting: [
        [0.85, 0.47, 0.02, 0.55],
        [0.96, 0.62, 0.04, 1],
        [0.98, 0.75, 0.14, 1],
        [0.96, 0.62, 0.04, 0.55],
      ],
    }

    const CSS_PALETTE_DEFS = {
      gemini: ['#4285F4', '#9B72CB', '#EB4335', '#FA8C33', '#FABC05', '#34A853'],
      aurora: ['#29E09E', '#26BDFA', '#7561FA', '#DB70FA'],
      colorful: ['#33D170', '#2E94F2', '#AD57F2', '#FA57A3', '#FA9E38'],
      neon: ['#00D6FA', '#4766FF', '#D133FA', '#FA3394'],
      accent: [
        'var(--dsw-alias-brand-primary-new-colorprimary-new-color, var(--dsw-alias-state-business-primary, #4285F4))',
        'color-mix(in oklab, var(--dsw-alias-brand-primary-new-colorprimary-new-color, var(--dsw-alias-state-business-primary, #4285F4)) 72%, white)',
        'var(--dsw-alias-brand-primary-new-colorprimary-new-color, var(--dsw-alias-state-business-primary, #4285F4))',
      ],
    }

    const PALETTE_SWATCHES = {
      gemini: ['#4285F4', '#9B72CB', '#EB4335', '#FABC05', '#34A853'],
      aurora: ['#29E09E', '#26BDFA', '#7561FA', '#DB70FA'],
      colorful: ['#33D170', '#2E94F2', '#AD57F2', '#FA57A3', '#FA9E38'],
      neon: ['#00D6FA', '#4766FF', '#D133FA', '#FA3394'],
      accent: ['#4176e6', '#7ba4f7'],
    }

    const TEXT = {
      zh: {
        settingsTitle: '流光动效',
        settingsSubtitle: '复刻 Powertools 风格的 WebGL 输入框环绕流光与侧边栏运行会话流光，修改后即时生效。',
        enabledTitle: '总开关',
        enabledDesc: '开启或关闭全部输入框与侧边栏流光动效。',
        previewTitle: '空闲时常驻预览',
        previewDesc: '没有任务运行时也在输入框与当前选中会话上展示流光，方便调色与日常常驻氛围。',
        liveBoxLabel: '实时效果预览',
        liveComposerText: '输入消息，@ 引用，/ 选择操作',
        liveSessionRunning: 'DSH Powertools 动效咨询',
        liveSessionWaiting: '等待审批确认',
        liveSessionSteps: '进行中',
        liveSessionApproval: '待确认',
        composerSection: '输入框流光 (WebGL)',
        composerTitle: '启用输入框环绕流光',
        composerDesc: 'Agent 运行或等待确认时在输入框外圈渲染平滑 SDF 光束与柔和光晕。',
        paletteLabel: '配色方案',
        speedLabel: '流光速度',
        thicknessLabel: '光束粗细',
        sidebarSection: '侧边栏会话流光',
        sidebarTitle: '启用侧边栏会话流光',
        sidebarDesc: '为侧边栏中正在运行或等待确认的会话行添加 1px 极细流光描边与柔和晕影。',
        styleLabel: '动效风格',
        stylePulseInner: '内发光脉冲',
        stylePulseOutside: '外光晕脉冲',
        styleSweep: '底部扫光',
        paletteSync: '跟随输入框',
        paletteGemini: 'Gemini 幻彩',
        paletteAurora: '极光绿蓝',
        paletteColorful: '霓虹光谱',
        paletteNeon: '赛博电音',
        paletteAccent: '跟随主题色',
        orbSection: '3D 状态粒子球',
        orbTitle: '启用 3D 状态粒子球',
        orbDesc: '根据 DSH 实时思考、检索、工具执行、生成回复与协作/重试状态切换 5 种 3D 粒子形态。',
        orbPlacementLabel: '显示位置',
        orbPlaceComposerCenter: '输入框居中背景',
        orbPlaceComposerLeft: '输入框左侧背景',
        orbPlaceHeader: '会话标题栏',
        orbPlaceStatusLine: '状态行 (替换鲸鱼尾)',
        orbOpacityLabel: '背景透明度',
        orbSizeLabel: '粒子球尺寸',
        orbModeSolving: '思考推演',
        orbModeSearching: '检索查阅',
        orbModeWorking: '工具执行',
        orbModeComposing: '生成回复',
        orbModeConnecting: '协作连接',
        orbModeBreathing: '等待确认',
        orbModeComplete: '已完成',
        orbModeError: '出错',
        resetDefaults: '恢复默认',
        on: '已开启',
        off: '已关闭',
        saveFailed: '保存设置失败',
      },
      en: {
        settingsTitle: 'Powertools Glow',
        settingsSubtitle: 'Powertools-style WebGL composer border beam, CSS sidebar running glow, and 3D status orb. Changes apply live.',
        enabledTitle: 'Master Switch',
        enabledDesc: 'Enable or disable all composer, sidebar, and status orb effects.',
        previewTitle: 'Always Preview When Idle',
        previewDesc: 'Show effects on the composer and selected session even when no task is running.',
        liveBoxLabel: 'Live Effect Preview',
        liveComposerText: 'Message, @ mention, / command',
        liveSessionRunning: 'DSH Powertools Glow Demo',
        liveSessionWaiting: 'Awaiting Approval',
        liveSessionSteps: 'Running',
        liveSessionApproval: 'Approval',
        composerSection: 'Composer Beam (WebGL)',
        composerTitle: 'Composer Perimeter Beam',
        composerDesc: 'Render a smooth SDF rounded-border beam and halo around the composer while running or waiting.',
        paletteLabel: 'Palette',
        speedLabel: 'Speed',
        thicknessLabel: 'Thickness',
        sidebarSection: 'Sidebar Session Glow',
        sidebarTitle: 'Running Session Glow',
        sidebarDesc: 'Highlight running or approval-waiting sessions in the sidebar with a 1px living rim and glow.',
        styleLabel: 'Beam Style',
        stylePulseInner: 'Pulse Inner',
        stylePulseOutside: 'Pulse Outside',
        styleSweep: 'Bottom Sweep',
        paletteSync: 'Sync Composer',
        paletteGemini: 'Gemini',
        paletteAurora: 'Aurora',
        paletteColorful: 'Colorful',
        paletteNeon: 'Neon',
        paletteAccent: 'Theme Accent',
        orbSection: '3D Status Particle Orb',
        orbTitle: 'Enable 3D Status Orb',
        orbDesc: 'Morph between 5 3D particle animations for reasoning, searching/reading, tool calls, streaming, and subagent/retry.',
        orbPlacementLabel: 'Placement',
        orbPlaceComposerCenter: 'Composer Center BG',
        orbPlaceComposerLeft: 'Composer Left BG',
        orbPlaceHeader: 'Session Header',
        orbPlaceStatusLine: 'Status Line (Replaces Tail)',
        orbOpacityLabel: 'Backdrop Opacity',
        orbSizeLabel: 'Orb Size',
        orbModeSolving: 'Solving',
        orbModeSearching: 'Searching',
        orbModeWorking: 'Working',
        orbModeComposing: 'Composing',
        orbModeConnecting: 'Connecting',
        orbModeBreathing: 'Waiting',
        orbModeComplete: 'Complete',
        orbModeError: 'Error',
        resetDefaults: 'Reset Defaults',
        on: 'Enabled',
        off: 'Disabled',
        saveFailed: 'Failed to save settings',
      },
    }

    const BEAM_VERT_SRC = 'attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.0,1.0);}'
    const BEAM_FRAG_SRC = `
      precision highp float;
      const float PI = 3.14159265359;
      uniform vec2 u_res;
      uniform float u_dpr;
      uniform vec2 u_size;
      uniform float u_pad;
      uniform float u_radius;
      uniform float u_phase;
      uniform float u_arc;
      uniform float u_glow;
      uniform float u_thickness;
      uniform float u_intensity;
      uniform float u_fade;
      uniform float u_dark;
      uniform vec4 u_colors[8];
      uniform int u_count;
      float sdRoundedBox(vec2 p, vec2 hs, float r) {
        vec2 q = abs(p) - (hs - r);
        return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
      }
      float perimeterParam(vec2 p, vec2 hs, float r) {
        vec2 ih = max(hs - r, vec2(0.0));
        float q = PI * r * 0.5;
        float L = 4.0 * ih.x + 4.0 * ih.y + 4.0 * q;
        float baseBL = ih.y + q + 2.0 * ih.x;
        float baseL = baseBL + q;
        float baseTL = baseL + 2.0 * ih.y;
        float baseTR = baseTL + q + 2.0 * ih.x;
        vec2 ap = abs(p);
        float s;
        if (ap.x > ih.x && ap.y > ih.y) {
          vec2 v = ap - ih;
          float ang = atan(v.y, v.x);
          if (p.x >= 0.0 && p.y >= 0.0) s = ih.y + r * ang;
          else if (p.x < 0.0 && p.y >= 0.0) s = baseBL + r * (PI * 0.5 - ang);
          else if (p.x < 0.0) s = baseTL + r * ang;
          else s = baseTR + r * (PI * 0.5 - ang);
        } else if ((hs.x - ap.x) < (hs.y - ap.y)) {
          if (p.x >= 0.0) s = p.y >= 0.0 ? p.y : L + p.y;
          else s = baseL + (ih.y - p.y);
        } else {
          if (p.y >= 0.0) s = ih.y + q + (ih.x - p.x);
          else s = baseTL + q + (p.x + ih.x);
        }
        return fract(s / max(L, 0.001));
      }
      vec4 getColor(int idx) {
        if (idx <= 0) return u_colors[0];
        if (idx == 1) return u_colors[1];
        if (idx == 2) return u_colors[2];
        if (idx == 3) return u_colors[3];
        if (idx == 4) return u_colors[4];
        if (idx == 5) return u_colors[5];
        if (idx == 6) return u_colors[6];
        return u_colors[7];
      }
      vec4 samplePalette(float t) {
        if (u_count <= 1) return u_colors[0];
        float x = clamp(t, 0.0, 1.0) * float(u_count - 1);
        int i = int(floor(x));
        if (i > u_count - 2) i = u_count - 2;
        float f = x - float(i);
        return mix(getColor(i), getColor(i + 1), f);
      }
      vec2 boundaryPoint(float s, vec2 hs, float r) {
        vec2 ih = max(hs - r, vec2(0.0));
        float q = PI * r * 0.5;
        float L = 4.0 * ih.x + 4.0 * ih.y + 4.0 * q;
        float rr = max(r, 0.001);
        s = s - L * floor(s / max(L, 0.001));
        float l = ih.y;
        if (s < l) return vec2(hs.x, s); s -= l;
        l = q; if (s < l) { float a = s / rr; return vec2(ih.x, ih.y) + r * vec2(cos(a), sin(a)); } s -= l;
        l = 2.0 * ih.x; if (s < l) return vec2(ih.x - s, hs.y); s -= l;
        l = q; if (s < l) { float a = PI * 0.5 + s / rr; return vec2(-ih.x, ih.y) + r * vec2(cos(a), sin(a)); } s -= l;
        l = 2.0 * ih.y; if (s < l) return vec2(-hs.x, ih.y - s); s -= l;
        l = q; if (s < l) { float a = PI + s / rr; return vec2(-ih.x, -ih.y) + r * vec2(cos(a), sin(a)); } s -= l;
        l = 2.0 * ih.x; if (s < l) return vec2(-ih.x + s, -hs.y); s -= l;
        l = q; if (s < l) { float a = PI * 1.5 + s / rr; return vec2(ih.x, -ih.y) + r * vec2(cos(a), sin(a)); } s -= l;
        return vec2(hs.x, -ih.y + s);
      }
      vec4 orbitGlowBlobs(vec2 p, float absSd, vec2 hs, float r, float sigmaBase) {
        vec2 ih = max(hs - r, vec2(0.0));
        float q = PI * r * 0.5;
        float L = 4.0 * ih.x + 4.0 * ih.y + 4.0 * q;
        float delta = u_arc * L / 24.0;
        float sigmaN = max(sigmaBase, 0.5);
        float sigmaT = max(sigmaN, 0.72 * delta);
        if (absSd > 3.0 * sigmaN) return vec4(0.0);
        float inv2t2 = 0.5 / (sigmaT * sigmaT);
        float inv2n2 = 0.5 / (sigmaN * sigmaN);
        float norm = delta / (sigmaT * 2.50663);
        float start = 1.0 - u_arc;
        vec4 acc = vec4(0.0);
        float dn2 = absSd * absSd;
        for (int k = 0; k < 24; k++) {
          float t = (float(k) + 0.5) / 24.0;
          float sp = fract(start + t * u_arc + u_phase);
          vec2 pt = boundaryPoint(sp * L, hs, r);
          vec2 dv = p - pt;
          float d2 = dot(dv, dv);
          float dt2 = max(0.0, d2 - dn2);
          float g = exp(-(dt2 * inv2t2 + dn2 * inv2n2));
          if (g < 0.003) continue;
          float bell = pow(sin(PI * t), 1.6);
          vec4 c4 = samplePalette(t);
          float v = g * norm * bell * clamp(c4.a, 0.0, 1.0);
          acc += vec4(c4.rgb * v, v);
        }
        return acc;
      }
      void main() {
        if (u_fade <= 0.001) { gl_FragColor = vec4(0.0); return; }
        vec2 pos = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_dpr;
        vec2 hs = u_size * 0.5;
        float r = min(u_radius, min(hs.x, hs.y));
        vec2 p = pos - (vec2(u_pad) + hs);
        float thickness = clamp(u_thickness, 0.25, 2.0);
        float sd = sdRoundedBox(p, hs, r);
        if (sd > u_pad) { gl_FragColor = vec4(0.0); return; }
        float distIn = max(0.0, -sd);
        float outsideFade = min(max(u_pad - 0.4, 0.5), 4.4 * thickness);
        float outsideMask = 1.0 - smoothstep(0.0, outsideFade, max(0.0, sd));
        float insideMask = smoothstep(min(u_pad, 2.4 * thickness), -0.4 * thickness, sd);
        vec4 acc = vec4(0.0);
        float aParam = perimeterParam(p, hs, r);
        float tt = (fract(aParam - u_phase) - (1.0 - u_arc)) / u_arc;
        if (tt >= 0.0) {
          float profile = pow(sin(PI * clamp(tt, 0.0, 1.0)), 1.2);
          float crispBoost = mix(1.12, 1.0, u_dark);
          float crispInner = 0.45 * thickness;
          float crispOuter = max(crispInner + 0.55, 2.05 * thickness);
          float crisp = crispBoost * (1.0 - smoothstep(crispInner, crispOuter, abs(sd))) * smoothstep(max(0.75, 2.1 * thickness), -0.2 * thickness, sd);
          float haloWt = mix(0.46, 0.62, u_dark);
          float halo = haloWt * exp(-distIn / max(u_glow * 0.14, 0.25)) * outsideMask;
          vec4 c4 = samplePalette(tt);
          float w = (crisp + halo) * profile * clamp(c4.a, 0.0, 1.0);
          acc += vec4(c4.rgb * w, w);
        }
        vec4 blobs = orbitGlowBlobs(p, abs(sd), hs, r, max(u_glow, 0.001) * 0.72);
        float blobGain = mix(0.32, 0.54, u_dark) * max(insideMask, 0.24 * outsideMask);
        acc += blobGain * blobs;
        float total = acc.a;
        if (total <= 0.0001) { gl_FragColor = vec4(0.0); return; }
        vec3 rgb = acc.rgb / total;
        float alpha = clamp(total * u_intensity * u_fade, 0.0, 1.0);
        gl_FragColor = vec4(rgb * alpha, alpha);
      }
    `

    function expandPaletteStops(colors) {
      const list = Array.isArray(colors) && colors.length ? colors : CSS_PALETTE_DEFS.gemini
      if (list.length === 1) return Array.from({ length: 6 }, () => list[0])
      return Array.from({ length: 6 }, (_, i) => {
        const pos = (i * (list.length - 1)) / 5
        const lo = Math.floor(pos)
        const hi = Math.min(list.length - 1, lo + 1)
        const frac = pos - lo
        if (lo === hi || frac < 0.001) return list[lo]
        if (frac > 0.999) return list[hi]
        const hiPct = Math.round(frac * 100)
        return `color-mix(in oklab, ${list[lo]} ${100 - hiPct}%, ${list[hi]} ${hiPct}%)`
      })
    }

    function formatStopVars(colors) {
      return expandPaletteStops(colors).map((c, i) => `--dpg-stop-${i}:${c}`).join(';')
    }

    function buildStylesheet() {
      const paletteRules = Object.entries(CSS_PALETTE_DEFS)
        .map(([key, colors]) => `html[data-dpg-sb-palette="${key}"] [${SB_RUNNING_ATTR}="true"]{${formatStopVars(colors)}}`)
        .join('\n')

      return `
${paletteRules}
[${COMPOSER_HOST_ATTR}="true"] { position: relative; isolation: isolate; }
[${COMPOSER_HOST_ATTR}="true"][${COMPOSER_ACTIVE_ATTR}="true"] { overflow: visible !important; }
[data-approval-key] > [${COMPOSER_HOST_ATTR}="true"][${COMPOSER_ACTIVE_ATTR}="true"] > [class*="strip"] {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
[${COMPOSER_HOST_ATTR}="true"][${COMPOSER_ORB_ACTIVE_ATTR}="true"] > :not([${ORB_UI_ATTR}]):not([data-dcu-glass-composer-surface]):not([data-composer-overlay]):not(.dpg-beam-canvas):not(.dpg-beam-fallback-svg) {
  position: relative;
  z-index: 1;
}
.dpg-composer-orb-layer {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.9) 14%, #000 32%, #000 68%, rgba(0,0,0,.9) 86%, transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.9) 14%, #000 32%, #000 68%, rgba(0,0,0,.9) 86%, transparent 100%);
}
.dpg-composer-orb-layer[data-placement="composer-left"] {
  justify-content: flex-start;
  padding-left: 10px;
}
.dpg-orb-wrap {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  user-select: none;
}
.dpg-orb-wrap canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.dpg-header-orb-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  margin: -2px 0;
  padding: 0;
  border: none;
  background: transparent;
  flex: 0 0 auto;
  -webkit-app-region: no-drag;
}
.dpg-status-orb-slot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-right: 5px;
  vertical-align: middle;
  flex: 0 0 auto;
}
[data-chat-running][${STATUS_ORB_ACTIVE_ATTR}="true"] [class*="runningIcon"] {
  display: none !important;
}
.dpg-beam-canvas {
  position: absolute;
  inset: -6px;
  width: calc(100% + 12px);
  height: calc(100% + 12px);
  pointer-events: none;
  display: block;
  z-index: 20;
}
.dpg-beam-fallback-svg {
  position: absolute;
  inset: -5px;
  width: calc(100% + 10px);
  height: calc(100% + 10px);
  pointer-events: none;
  overflow: visible;
  z-index: 20;
  opacity: 0;
  transition: opacity 420ms ease;
}
.dpg-beam-fallback-svg[data-active="true"] { opacity: 1; }
@keyframes dpg-beam-dash {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: 0; }
}
.dpg-beam-fallback-arc {
  animation: dpg-beam-dash calc(2.8s / var(--dpg-beam-speed, 1)) linear infinite;
}
.dpg-beam-fallback-svg:not([data-active="true"]) .dpg-beam-fallback-arc {
  animation-play-state: paused;
}

@keyframes dpg-sb-sweep {
  0% { transform: translate3d(-56%, 0, 0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translate3d(104%, 0, 0); opacity: 0; }
}
@keyframes dpg-sb-hue {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}
@keyframes dpg-sb-p1 {
  0% { transform: translate3d(-36%, -44%, 0) scale(.78, .86); opacity: .08; }
  24% { transform: translate3d(-8%, -46%, 0) scale(1.2, 1.1); opacity: .94; }
  52% { transform: translate3d(26%, -40%, 0) scale(.96, .94); opacity: .44; }
  74% { transform: translate3d(12%, 42%, 0) scale(.76, .85); opacity: .06; }
  100% { transform: translate3d(-36%, -44%, 0) scale(.78, .86); opacity: .08; }
}
@keyframes dpg-sb-p2 {
  0% { transform: translate3d(38%, 44%, 0) scale(.76, .86); opacity: .07; }
  28% { transform: translate3d(12%, 46%, 0) scale(1.22, 1.12); opacity: .96; }
  58% { transform: translate3d(-28%, 42%, 0) scale(1.02, .96); opacity: .48; }
  80% { transform: translate3d(-12%, -42%, 0) scale(.75, .85); opacity: .06; }
  100% { transform: translate3d(38%, 44%, 0) scale(.76, .86); opacity: .07; }
}
@keyframes dpg-sb-p3 {
  0% { transform: translate3d(44%, -26%, 0) scale(.78, .88); opacity: .06; }
  22% { transform: translate3d(32%, -44%, 0) scale(1.16, 1.08); opacity: .92; }
  46% { transform: translate3d(42%, 32%, 0) scale(.88, .94); opacity: .22; }
  68% { transform: translate3d(-34%, 44%, 0) scale(1.18, 1.1); opacity: .88; }
  88% { transform: translate3d(-44%, -22%, 0) scale(.8, .86); opacity: .12; }
  100% { transform: translate3d(44%, -26%, 0) scale(.78, .88); opacity: .06; }
}

[${SB_RUNNING_ATTR}="true"] {
  position: relative;
  isolation: isolate;
  border-radius: 8px;
}
html[data-dpg-sb-palette] [${SB_RUNNING_ATTR}="true"][${SB_STATE_ATTR}="waiting"],
[${SB_STATE_ATTR}="waiting"] {
  --dpg-stop-0: #D97706;
  --dpg-stop-1: #F59E0B;
  --dpg-stop-2: #FCD34D;
  --dpg-stop-3: #FCD34D;
  --dpg-stop-4: #F59E0B;
  --dpg-stop-5: #D97706;
}
.dpg-sb-beam-layer {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  overflow: hidden;
  z-index: 20;
}
.dpg-sb-beam-glow {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
}
.dpg-sb-beam-border {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  overflow: hidden;
  background: transparent;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}
.dpg-sb-fade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.42) 5%, #000 13%, #000 87%, rgba(0,0,0,.42) 95%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.42) 5%, #000 13%, #000 87%, rgba(0,0,0,.42) 95%, transparent 100%);
}
.dpg-sb-slide {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transform: translate3d(22%, 0, 0);
  opacity: .88;
  will-change: transform, opacity;
  animation: dpg-sb-sweep calc(2.8s / var(--dpg-sb-speed, 1)) linear infinite;
}
.dpg-sb-plume, .dpg-sb-edge {
  position: absolute;
  left: 0;
  background: linear-gradient(90deg, transparent 0%, var(--dpg-stop-0) 12%, var(--dpg-stop-1) 28%, var(--dpg-stop-2) 44%, var(--dpg-stop-3) 60%, var(--dpg-stop-4) 76%, var(--dpg-stop-5) 88%, transparent 100%);
}
.dpg-sb-plume {
  bottom: -9px;
  width: 52%;
  min-width: 96px;
  max-width: 152px;
  height: 18px;
  filter: blur(9px);
  opacity: .32;
}
.dpg-sb-edge {
  bottom: -1.5px;
  width: 56%;
  min-width: 104px;
  max-width: 160px;
  height: 4px;
  filter: blur(.45px);
  opacity: .92;
}
body[data-ds-dark-theme] .dpg-sb-plume { opacity: .48; }
body[data-ds-dark-theme] .dpg-sb-edge { opacity: .98; }
.dpg-sb-p1, .dpg-sb-p2, .dpg-sb-p3 { display: none; }

/* Pulse Inner & Pulse Outside shared 1px 3-spotlight living rim */
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-slide,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-slide {
  transform: none;
  opacity: 1;
  animation: dpg-sb-hue calc(10s / var(--dpg-sb-speed, 1)) linear infinite;
  will-change: filter;
}
html[data-dpg-sb-style="pulse-inner"][data-dpg-sb-palette="accent"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-slide,
html[data-dpg-sb-style="pulse-outside"][data-dpg-sb-palette="accent"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-slide,
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"][${SB_STATE_ATTR}="waiting"] .dpg-sb-slide,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"][${SB_STATE_ATTR}="waiting"] .dpg-sb-slide {
  animation: none;
  filter: none;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-border,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-border {
  padding: 1px;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-border .dpg-sb-fade,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-border .dpg-sb-fade {
  -webkit-mask-image: none;
  mask-image: none;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-edge,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-edge {
  inset: 0;
  width: auto;
  min-width: 0;
  max-width: none;
  height: auto;
  background: none;
  filter: saturate(1.4) brightness(.9);
  opacity: .96;
}
html[data-dpg-sb-style="pulse-inner"] body[data-ds-dark-theme] [${SB_RUNNING_ATTR}="true"] .dpg-sb-edge,
html[data-dpg-sb-style="pulse-outside"] body[data-ds-dark-theme] [${SB_RUNNING_ATTR}="true"] .dpg-sb-edge {
  filter: saturate(1.25) brightness(1.12);
  opacity: .98;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p1,
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p2,
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p3,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p1,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p2,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p3 {
  display: block;
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: var(--dpg-spot-bg);
  will-change: transform, opacity;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p1,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p1 {
  --dpg-spot-bg: radial-gradient(ellipse 32% 64% at 50% 50%, var(--dpg-stop-0) 0%, color-mix(in oklab, var(--dpg-stop-1) 46%, transparent) 42%, transparent 74%);
  animation: dpg-sb-p1 calc(4.1s / var(--dpg-sb-speed, 1)) ease-in-out infinite;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p2,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p2 {
  --dpg-spot-bg: radial-gradient(ellipse 34% 64% at 50% 50%, var(--dpg-stop-2) 0%, color-mix(in oklab, var(--dpg-stop-3) 46%, transparent) 42%, transparent 74%);
  animation: dpg-sb-p2 calc(5.7s / var(--dpg-sb-speed, 1)) ease-in-out calc(-1.9s / var(--dpg-sb-speed, 1)) infinite;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p3,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-p3 {
  --dpg-spot-bg: radial-gradient(ellipse 30% 66% at 50% 50%, var(--dpg-stop-4) 0%, color-mix(in oklab, var(--dpg-stop-5) 46%, transparent) 42%, transparent 74%);
  animation: dpg-sb-p3 calc(7.3s / var(--dpg-sb-speed, 1)) ease-in-out calc(-3.8s / var(--dpg-sb-speed, 1)) infinite;
}

/* Pulse Inner: localized inward edge bleed */
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-glow .dpg-sb-fade {
  -webkit-mask-image:
    linear-gradient(to bottom, #fff 0%, transparent 10px, transparent calc(100% - 10px), #fff 100%),
    linear-gradient(to right, #fff 0%, transparent 16px, transparent calc(100% - 16px), #fff 100%);
  -webkit-mask-composite: source-over;
  mask-image:
    linear-gradient(to bottom, #fff 0%, transparent 10px, transparent calc(100% - 10px), #fff 100%),
    linear-gradient(to right, #fff 0%, transparent 16px, transparent calc(100% - 16px), #fff 100%);
  mask-composite: add;
}
html[data-dpg-sb-style="pulse-inner"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume {
  inset: 0;
  width: auto;
  min-width: 0;
  max-width: none;
  height: auto;
  background: none;
  filter: blur(7px) saturate(1.3);
  opacity: .32;
}
html[data-dpg-sb-style="pulse-inner"] body[data-ds-dark-theme] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume {
  filter: blur(7px) saturate(1.2);
  opacity: .40;
}

/* Pulse Outside: clean interior + localized outer halo */
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] {
  overflow: visible !important;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-layer {
  overflow: visible;
  z-index: auto;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-border {
  z-index: 20;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-glow {
  inset: -4px -3px;
  padding: 4px 3px;
  border-radius: 11px / 12px;
  overflow: visible;
  z-index: -1;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-beam-glow .dpg-sb-fade {
  -webkit-mask-image:
    linear-gradient(to bottom, transparent 0%, #000 3.5px, #000 calc(100% - 3.5px), transparent 100%),
    linear-gradient(to right, transparent 0%, #000 2.5px, #000 calc(100% - 2.5px), transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to bottom, transparent 0%, #000 3.5px, #000 calc(100% - 3.5px), transparent 100%),
    linear-gradient(to right, transparent 0%, #000 2.5px, #000 calc(100% - 2.5px), transparent 100%);
  mask-composite: intersect;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume {
  inset: 4px 3px;
  width: auto;
  min-width: 0;
  max-width: none;
  height: auto;
  background: none;
  overflow: visible;
  filter: none;
  opacity: .48;
}
html[data-dpg-sb-style="pulse-outside"] body[data-ds-dark-theme] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume {
  opacity: .56;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p1,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p2,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p3 {
  background: none;
  overflow: visible;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p1::before,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p2::before,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p3::before,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p1::after,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p2::after,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p3::after {
  content: '';
  position: absolute;
  inset: -1px;
  pointer-events: none;
  background: var(--dpg-spot-bg);
  filter: blur(4px) saturate(1.26);
  opacity: .84;
}
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p1::after,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p2::after,
html[data-dpg-sb-style="pulse-outside"] [${SB_RUNNING_ATTR}="true"] .dpg-sb-plume .dpg-sb-p3::after {
  inset: -2px;
  filter: blur(6px) saturate(1.26);
  opacity: .52;
}

@media (prefers-reduced-motion: reduce) {
  .dpg-sb-slide, .dpg-sb-p1, .dpg-sb-p2, .dpg-sb-p3, .dpg-beam-fallback-arc {
    animation: none !important;
  }
}

/* Settings panel */
.dpg-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 680px;
}
.dpg-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.dpg-header-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.dpg-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.dpg-subtitle {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
}
.dpg-reset-btn {
  flex: 0 0 auto;
  padding: 6px 12px;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 1px solid var(--dsw-alias-border-primary, rgba(127, 127, 127, .24));
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  cursor: pointer;
}
.dpg-reset-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .12));
  color: var(--dsw-alias-label-primary);
}
.dpg-preview-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-md, 12px);
  border: 1px solid var(--dsw-alias-border-primary, rgba(127, 127, 127, .18));
  background: var(--dsw-alias-bg-secondary, rgba(127, 127, 127, .05));
}
.dpg-preview-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
  letter-spacing: .02em;
}
.dpg-preview-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 12px;
  align-items: center;
}
@media (max-width: 560px) {
  .dpg-preview-grid { grid-template-columns: 1fr; }
}
.dpg-preview-composer {
  position: relative;
  isolation: isolate;
  border-radius: 18px;
  padding: 12px 14px;
  background: var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, .09));
  border: 1px solid var(--dsw-alias-border-primary, rgba(127, 127, 127, .18));
  font-size: 12.5px;
  color: var(--dsw-alias-label-tertiary);
  min-height: 68px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}
.dpg-preview-composer > :not([${ORB_UI_ATTR}]):not(.dpg-beam-canvas):not(.dpg-beam-fallback-svg) {
  position: relative;
  z-index: 1;
}
.dpg-preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dpg-preview-mode-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.dpg-preview-mode-btn {
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-primary, rgba(127, 127, 127, .2));
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px;
  cursor: pointer;
}
.dpg-preview-mode-btn[data-active="true"] {
  border-color: var(--dsw-alias-state-business-primary, #4176e6);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #4176e6) 16%, transparent);
  color: var(--dsw-alias-label-primary);
}
.dpg-preview-composer-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  opacity: .75;
}
.dpg-preview-sb-col {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.dpg-preview-sb-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, .08));
  font-size: 12px;
  color: var(--dsw-alias-label-primary);
}
.dpg-preview-sb-tag {
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary);
  flex: 0 0 auto;
}
.dpg-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dpg-section-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
  padding-left: 2px;
}
.dpg-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-md, 12px);
  border: 1px solid var(--dsw-alias-border-primary, rgba(127, 127, 127, .18));
  background: var(--dsw-alias-bg-secondary, rgba(127, 127, 127, .05));
}
.dpg-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.dpg-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.dpg-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dpg-name {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.dpg-badge {
  font-size: 11px;
  line-height: 1.4;
  padding: 1px 7px;
  border-radius: 999px;
  font-weight: 500;
}
.dpg-badge[data-on="true"] {
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #4176e6) 16%, transparent);
  color: var(--dsw-alias-state-business-primary, #4176e6);
}
.dpg-badge[data-on="false"] {
  background: rgba(127, 127, 127, .14);
  color: var(--dsw-alias-label-tertiary);
}
.dpg-desc {
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary);
}
.dpg-switch {
  position: relative;
  flex: 0 0 auto;
  width: 42px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: rgba(127, 127, 127, .32);
  cursor: pointer;
  transition: background-color 140ms ease;
}
.dpg-switch[aria-checked="true"] {
  background: var(--dsw-alias-state-business-primary, #4176e6);
}
.dpg-switch:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--dsw-alias-state-business-primary, #4176e6);
}
.dpg-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
  transition: transform 140ms ease;
}
.dpg-switch[aria-checked="true"] .dpg-thumb {
  transform: translateX(18px);
}
.dpg-control-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-primary, rgba(127, 127, 127, .12));
}
.dpg-control-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.dpg-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dpg-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-primary, rgba(127, 127, 127, .22));
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;
}
.dpg-chip:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .1));
  color: var(--dsw-alias-label-primary);
}
.dpg-chip[data-active="true"] {
  border-color: var(--dsw-alias-state-business-primary, #4176e6);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #4176e6) 14%, transparent);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}
.dpg-swatch {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex: 0 0 auto;
}
.dpg-slider-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.dpg-slider {
  flex: 1;
  accent-color: var(--dsw-alias-state-business-primary, #4176e6);
  cursor: pointer;
}
.dpg-slider-val {
  min-width: 40px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.dpg-error {
  font-size: 12.5px;
  color: var(--dsw-alias-state-error-primary, #e5484d);
}
`
    }

    function dict() {
      const lang = (document.documentElement.lang || 'zh').toLowerCase()
      return TEXT[lang.startsWith('en') ? 'en' : 'zh']
    }

    function isDarkTheme() {
      return document.body?.hasAttribute?.('data-ds-dark-theme') ?? false
    }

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
      return typeof value === 'string' && allowed.includes(value) ? value : fallback
    }

    function sanitizeSettings(raw, fallback = DEFAULT_SETTINGS) {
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

    function settingsEqual(a, b) {
      return (
        a.enabled === b.enabled &&
        a.composerBeam === b.composerBeam &&
        a.composerPalette === b.composerPalette &&
        a.composerSpeed === b.composerSpeed &&
        a.composerThickness === b.composerThickness &&
        a.sidebarBeam === b.sidebarBeam &&
        a.sidebarStyle === b.sidebarStyle &&
        a.sidebarPalette === b.sidebarPalette &&
        a.sidebarSpeed === b.sidebarSpeed &&
        a.orbEnabled === b.orbEnabled &&
        a.orbPlacement === b.orbPlacement &&
        a.orbOpacity === b.orbOpacity &&
        a.orbSize === b.orbSize &&
        a.alwaysPreview === b.alwaysPreview
      )
    }

    function readCachedSettings() {
      try {
        const raw = window.localStorage?.getItem(STORAGE_KEY)
        if (!raw) return { ...DEFAULT_SETTINGS }
        return sanitizeSettings(JSON.parse(raw), DEFAULT_SETTINGS)
      } catch {
        return { ...DEFAULT_SETTINGS }
      }
    }

    function writeCachedSettings(next) {
      try {
        window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota or private mode failures.
      }
    }

    function mountStyle(id, css) {
      document.getElementById(id)?.remove()
      const style = document.createElement('style')
      style.id = id
      style.textContent = css
      document.head.appendChild(style)
      return () => {
        if (style.isConnected) style.remove()
      }
    }

    let cachedAccentProbe = null
    function resolveAccentRgb() {
      try {
        const doc = document.documentElement
        if (!doc || typeof document.createElement !== 'function') return [0.26, 0.52, 0.96]
        if (!cachedAccentProbe) {
          const canvas = document.createElement('canvas')
          canvas.width = 1
          canvas.height = 1
          cachedAccentProbe = canvas.getContext?.('2d', { willReadFrequently: true }) || null
        }
        const readCanvasRgb = (colorStr) => {
          if (!cachedAccentProbe || !colorStr) return null
          cachedAccentProbe.clearRect(0, 0, 1, 1)
          cachedAccentProbe.fillStyle = 'rgba(0,0,0,0)'
          cachedAccentProbe.fillStyle = colorStr
          cachedAccentProbe.fillRect(0, 0, 1, 1)
          const d = cachedAccentProbe.getImageData(0, 0, 1, 1).data
          return d[3] > 0 ? [d[0] / 255, d[1] / 255, d[2] / 255] : null
        }
        const vars = [
          '--dsw-alias-brand-primary-new-colorprimary-new-color',
          '--dsw-alias-state-business-primary',
          '--primary',
        ]
        for (const el of [document.body, doc]) {
          if (!el || typeof getComputedStyle !== 'function') continue
          const cs = getComputedStyle(el)
          for (const v of vars) {
            const raw = (cs?.getPropertyValue?.(v) || '').trim()
            if (!raw) continue
            const rgb = readCanvasRgb(raw)
            if (rgb) return rgb
          }
        }
      } catch {
        // Ignore probe failures.
      }
      return [0.26, 0.52, 0.96]
    }

    function resolveBeamColors(paletteKey) {
      if (paletteKey === 'waiting') return BEAM_PALETTES.waiting
      if (paletteKey === 'accent') {
        const [r, g, b] = resolveAccentRgb()
        const hi = [Math.min(1, r * 1.18 + 0.12), Math.min(1, g * 1.18 + 0.12), Math.min(1, b * 1.18 + 0.12)]
        return [
          [r, g, b, 0.32],
          [r, g, b, 1],
          [hi[0], hi[1], hi[2], 1],
          [r, g, b, 0.32],
        ]
      }
      return BEAM_PALETTES[paletteKey] || BEAM_PALETTES.gemini
    }

    function initBeamGl(canvas) {
      const opts = {
        alpha: true,
        antialias: false,
        premultipliedAlpha: true,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
      }
      const gl = canvas.getContext?.('webgl', opts) || canvas.getContext?.('experimental-webgl', opts)
      if (!gl) return null

      const compile = (type, src) => {
        const sh = gl.createShader(type)
        if (!sh) return null
        gl.shaderSource(sh, src)
        gl.compileShader(sh)
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          gl.deleteShader(sh)
          return null
        }
        return sh
      }

      const vs = compile(gl.VERTEX_SHADER, BEAM_VERT_SRC)
      const fs = compile(gl.FRAGMENT_SHADER, BEAM_FRAG_SRC)
      if (!vs || !fs) {
        if (vs) gl.deleteShader(vs)
        if (fs) gl.deleteShader(fs)
        return null
      }

      const prog = gl.createProgram()
      if (!prog) {
        gl.deleteShader(vs)
        gl.deleteShader(fs)
        return null
      }
      gl.attachShader(prog, vs)
      gl.attachShader(prog, fs)
      gl.linkProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog)
        return null
      }

      const buf = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
      const locPos = gl.getAttribLocation(prog, 'a_pos')
      gl.enableVertexAttribArray(locPos)
      gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0)
      gl.useProgram(prog)

      const u = (name) => gl.getUniformLocation(prog, name)
      return {
        gl,
        prog,
        buf,
        loc: {
          res: u('u_res'),
          dpr: u('u_dpr'),
          size: u('u_size'),
          pad: u('u_pad'),
          radius: u('u_radius'),
          phase: u('u_phase'),
          arc: u('u_arc'),
          glow: u('u_glow'),
          thickness: u('u_thickness'),
          intensity: u('u_intensity'),
          fade: u('u_fade'),
          dark: u('u_dark'),
          colors: u('u_colors[0]'),
          count: u('u_count'),
        },
      }
    }

    function isFastVisible(el, inViewport) {
      return !document.hidden && Boolean(el) && el.isConnected !== false && inViewport !== false
    }

    function isTargetVisible(el, inViewport) {
      if (!isFastVisible(el, inViewport)) return false
      if (typeof el.checkVisibility === 'function') {
        try {
          if (!el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false
        } catch {
          // Ignore checkVisibility error on synthetic elements.
        }
      }
      const rect = el.getBoundingClientRect?.()
      if (!rect || rect.width < 8 || rect.height < 8) return false
      const vw = window.innerWidth || document.documentElement?.clientWidth || 0
      const vh = window.innerHeight || document.documentElement?.clientHeight || 0
      if (vw > 0 && vh > 0 && (rect.bottom <= 0 || rect.right <= 0 || rect.top >= vh || rect.left >= vw)) {
        return false
      }
      return true
    }

    function buildSvgFallback(box, paletteKey, speedScale, thicknessScale, active) {
      const pad = Math.max(5, Math.ceil(3.5 * thicknessScale + 1.5))
      const inset = 0.5
      const r = Math.max(4, Math.min(box.r, (box.w - inset * 2) / 2, (box.h - inset * 2) / 2))
      const left = pad + inset
      const top = pad + inset
      const right = pad + box.w - inset
      const bottom = pad + box.h - inset
      const d = `M ${left + r} ${top} H ${right - r} A ${r} ${r} 0 0 1 ${right} ${top + r} V ${bottom - r} A ${r} ${r} 0 0 1 ${right - r} ${bottom} H ${left + r} A ${r} ${r} 0 0 1 ${left} ${bottom - r} V ${top + r} A ${r} ${r} 0 0 1 ${left + r} ${top} Z`
      const cols = resolveBeamColors(paletteKey)
      const toHex = (c) => `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`
      const svgNS = 'http://www.w3.org/2000/svg'
      const svg = document.createElementNS(svgNS, 'svg')
      svg.setAttribute('class', 'dpg-beam-fallback-svg')
      svg.setAttribute('data-active', active ? 'true' : 'false')
      svg.setAttribute('aria-hidden', 'true')
      svg.setAttribute('viewBox', `0 0 ${(box.w + pad * 2).toFixed(1)} ${(box.h + pad * 2).toFixed(1)}`)
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('fill', 'none')
      svg.style.setProperty('--dpg-beam-speed', String(speedScale))
      if (pad !== 5) {
        svg.style.inset = `-${pad}px`
        svg.style.width = `calc(100% + ${pad * 2}px)`
        svg.style.height = `calc(100% + ${pad * 2}px)`
      }
      const gradId = `dpg-fb-${Math.random().toString(36).slice(2, 9)}`
      const defs = document.createElementNS(svgNS, 'defs')
      const grad = document.createElementNS(svgNS, 'linearGradient')
      grad.setAttribute('id', gradId)
      grad.setAttribute('x1', '0%')
      grad.setAttribute('y1', '0%')
      grad.setAttribute('x2', '100%')
      grad.setAttribute('y2', '100%')
      const stops = [
        ['0%', toHex(cols[0])],
        ['50%', toHex(cols[Math.floor(cols.length / 2)])],
        ['100%', toHex(cols[cols.length - 1])],
      ]
      for (const [offset, color] of stops) {
        const stop = document.createElementNS(svgNS, 'stop')
        stop.setAttribute('offset', offset)
        stop.setAttribute('stop-color', color)
        grad.appendChild(stop)
      }
      defs.appendChild(grad)
      const path = document.createElementNS(svgNS, 'path')
      path.setAttribute('class', 'dpg-beam-fallback-arc')
      path.setAttribute('d', d)
      path.setAttribute('pathLength', '100')
      path.setAttribute('stroke', `url(#${gradId})`)
      path.setAttribute('stroke-width', String(Number((2 * thicknessScale).toFixed(2))))
      path.setAttribute('stroke-linecap', 'round')
      path.setAttribute('stroke-dasharray', '32 68')
      svg.appendChild(defs)
      svg.appendChild(path)
      return svg
    }

    /**
     * Imperatively mounts and drives the WebGL SDF perimeter beam on any target container
     * (either DSH's `[data-composer-card]` or the settings panel live mini preview).
     */
    function attachComposerBeam(targetEl) {
      targetEl.setAttribute(COMPOSER_HOST_ATTR, 'true')

      const st = {
        active: false,
        paletteKey: 'gemini',
        speedScale: 1,
        thicknessScale: 1,
        pad: 6,
        box: { w: 0, h: 0, r: 18 },
        phase: 0.62,
        fade: 0,
        lastTs: 0,
        raf: 0,
        timer: 0,
        idleReleaseTimer: 0,
        glState: null,
        glFailed: false,
        inViewport: true,
        disposed: false,
      }

      let canvas = null
      let svgFallback = null
      let count = 0
      let paletteAt = -Infinity
      let lastDark = null
      let lastPaletteKey = null
      let uploaded = null
      const flat = new Float32Array(32)

      const reducedMql = typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null

      const measureBox = () => {
        const rect = targetEl.getBoundingClientRect?.()
        if (!targetEl.isConnected || !rect || rect.width < 20 || rect.height < 20) {
          st.box = { w: 0, h: 0, r: 18 }
          return false
        }
        const radius = (typeof getComputedStyle === 'function' ? parseFloat(getComputedStyle(targetEl)?.borderRadius) : NaN) || 18
        st.box = { w: rect.width, h: rect.height, r: radius }
        return true
      }

      const removeNodes = () => {
        if (canvas && canvas.isConnected) canvas.remove()
        if (svgFallback && svgFallback.isConnected) svgFallback.remove()
        svgFallback = null
      }

      const releaseGl = () => {
        const glState = st.glState
        st.glState = null
        if (!glState) return
        try {
          const { gl, buf, prog } = glState
          gl.deleteBuffer?.(buf)
          gl.deleteProgram?.(prog)
          gl.getExtension?.('WEBGL_lose_context')?.loseContext?.()
        } catch {
          // Ignore WebGL cleanup errors.
        }
      }

      const clearIdleRelease = () => {
        if (st.idleReleaseTimer) {
          clearTimeout(st.idleReleaseTimer)
          st.idleReleaseTimer = 0
        }
      }

      const scheduleIdleRelease = () => {
        if (st.idleReleaseTimer || st.disposed || !st.glState) return
        st.idleReleaseTimer = setTimeout(() => {
          st.idleReleaseTimer = 0
          if (st.disposed || st.active || st.fade > 0.001) return
          releaseGl()
          if (canvas) {
            canvas.removeEventListener('webglcontextlost', onContextLost, false)
            if (canvas.isConnected) canvas.remove()
            canvas = null
          }
        }, 10000)
      }

      const clearScheduled = () => {
        if (st.raf) { cancelAnimationFrame(st.raf); st.raf = 0 }
        if (st.timer) { clearTimeout(st.timer); st.timer = 0 }
      }

      const clearCanvas = () => {
        const gl = st.glState?.gl
        if (!gl || gl.isContextLost?.()) return
        try {
          gl.clearColor(0, 0, 0, 0)
          gl.clear(gl.COLOR_BUFFER_BIT)
        } catch {
          // Ignore clear errors.
        }
      }

      const syncFallbackSvg = () => {
        if (svgFallback && svgFallback.isConnected) svgFallback.remove()
        svgFallback = null
        if (!st.active || st.box.w < 20 || st.box.h < 20) {
          targetEl.removeAttribute(COMPOSER_ACTIVE_ATTR)
          return
        }
        targetEl.setAttribute(COMPOSER_ACTIVE_ATTR, 'true')
        svgFallback = buildSvgFallback(st.box, st.paletteKey, st.speedScale, st.thicknessScale, st.active)
        targetEl.appendChild(svgFallback)
      }

      const onContextLost = (e) => {
        e?.preventDefault?.()
        clearScheduled()
        st.glState = null
        st.glFailed = true
        if (canvas && canvas.isConnected) canvas.remove()
        canvas = null
        syncFallbackSvg()
      }

      const ensureCanvas = () => {
        if (st.glFailed) return false
        if (!canvas) {
          canvas = document.createElement('canvas')
          canvas.className = 'dpg-beam-canvas'
          canvas.setAttribute('aria-hidden', 'true')
          canvas.addEventListener('webglcontextlost', onContextLost, false)
        }
        if (canvas.parentElement !== targetEl) {
          targetEl.appendChild(canvas)
        }
        const pad = st.pad
        if (pad === 6) {
          canvas.style.inset = ''
          canvas.style.width = ''
          canvas.style.height = ''
        } else {
          canvas.style.inset = `-${pad}px`
          canvas.style.width = `calc(100% + ${pad * 2}px)`
          canvas.style.height = `calc(100% + ${pad * 2}px)`
        }
        if (!st.glState) {
          st.glState = initBeamGl(canvas)
          if (!st.glState) {
            st.glFailed = true
            canvas.removeEventListener('webglcontextlost', onContextLost, false)
            canvas.remove()
            canvas = null
            syncFallbackSvg()
            return false
          }
        }
        return true
      }

      const drawFrame = (now) => {
        if (st.disposed || st.glFailed) return
        if (!isFastVisible(targetEl, st.inViewport) || st.box.w < 20 || st.box.h < 20) {
          clearScheduled()
          st.lastTs = 0
          clearCanvas()
          return
        }

        const reduced = Boolean(reducedMql?.matches)
        const dt = st.lastTs ? Math.min(0.1, Math.max(0, (now - st.lastTs) / 1000)) : 0.016
        st.lastTs = now

        if (reduced) {
          st.fade = st.active ? 1 : 0
        } else {
          if (st.active) st.fade = Math.min(1, st.fade + dt / 0.32)
          else st.fade = Math.max(0, st.fade - dt / 0.55)
          st.phase = (st.phase + (dt * st.speedScale) / 2.8) % 1
        }

        if (st.fade <= 0.001 && !st.active) {
          clearCanvas()
          st.lastTs = 0
          if (targetEl.hasAttribute?.(COMPOSER_ACTIVE_ATTR)) targetEl.removeAttribute(COMPOSER_ACTIVE_ATTR)
          scheduleIdleRelease()
          return
        }

        clearIdleRelease()
        if (!ensureCanvas()) return
        if (targetEl.getAttribute?.(COMPOSER_ACTIVE_ATTR) !== 'true') {
          targetEl.setAttribute(COMPOSER_ACTIVE_ATTR, 'true')
        }

        const glState = st.glState
        const { gl, loc } = glState
        if (gl.isContextLost?.()) {
          onContextLost()
          return
        }

        const pad = st.pad
        const thickness = st.thicknessScale
        const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1))
        const cssW = st.box.w + pad * 2
        const cssH = st.box.h + pad * 2
        const pxW = Math.max(1, Math.round(cssW * dpr))
        const pxH = Math.max(1, Math.round(cssH * dpr))
        const resized = canvas.width !== pxW || canvas.height !== pxH
        if (resized) {
          canvas.width = pxW
          canvas.height = pxH
          gl.viewport(0, 0, pxW, pxH)
        }

        const dark = isDarkTheme()
        const followsAccent = st.paletteKey === 'accent'
        let paletteChanged = lastPaletteKey !== st.paletteKey
        if (!count || lastDark !== dark || paletteChanged || (followsAccent && now - paletteAt >= 500)) {
          const colors = resolveBeamColors(st.paletteKey)
          const nextCount = Math.min(8, colors.length)
          paletteChanged = paletteChanged || nextCount !== count
          count = nextCount
          for (let i = 0; i < count; i++) {
            for (let c = 0; c < 4; c++) {
              const val = Math.fround(colors[i][c] ?? 1)
              const idx = i * 4 + c
              if (flat[idx] !== val) paletteChanged = true
              flat[idx] = val
            }
          }
          lastDark = dark
          lastPaletteKey = st.paletteKey
          paletteAt = now
        }

        const easedFade = st.fade * st.fade * (3 - 2 * st.fade)
        gl.useProgram(glState.prog)
        const { w, h, r } = st.box
        if (
          !uploaded ||
          resized ||
          uploaded.dpr !== dpr ||
          uploaded.w !== w ||
          uploaded.h !== h ||
          uploaded.r !== r ||
          uploaded.pad !== pad ||
          uploaded.dark !== dark ||
          uploaded.thickness !== thickness ||
          paletteChanged
        ) {
          gl.uniform2f(loc.res, pxW, pxH)
          gl.uniform1f(loc.dpr, dpr)
          gl.uniform2f(loc.size, w, h)
          gl.uniform1f(loc.pad, pad)
          gl.uniform1f(loc.radius, Math.max(4, Math.min(r, w / 2, h / 2)))
          gl.uniform1f(loc.arc, 0.34)
          gl.uniform1f(loc.glow, (dark ? 12.5 : 9.0) * thickness)
          gl.uniform1f(loc.thickness, thickness)
          gl.uniform1f(loc.intensity, dark ? 0.96 : 0.90)
          gl.uniform1f(loc.dark, dark ? 1.0 : 0.0)
          gl.uniform4fv(loc.colors, flat)
          gl.uniform1i(loc.count, count)
          uploaded = { dpr, w, h, r, pad, dark, thickness }
        }

        gl.uniform1f(loc.phase, st.phase)
        gl.uniform1f(loc.fade, easedFade)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

        if (reduced) {
          st.lastTs = 0
          return
        }
        if (st.active || st.fade > 0.001) {
          scheduleNext()
        } else {
          st.lastTs = 0
          targetEl.removeAttribute(COMPOSER_ACTIVE_ATTR)
        }
      }

      const scheduleNext = () => {
        if (st.disposed || st.glFailed) return
        if (!isFastVisible(targetEl, st.inViewport)) return
        if (!(st.active || st.fade > 0.001)) return
        const focused = document.hasFocus?.() !== false
        if (focused) {
          if (st.timer) { clearTimeout(st.timer); st.timer = 0 }
          if (!st.raf) {
            st.raf = requestAnimationFrame((now) => {
              st.raf = 0
              drawFrame(now)
            })
          }
        } else if (!st.timer) {
          if (st.raf) { cancelAnimationFrame(st.raf); st.raf = 0 }
          st.timer = setTimeout(() => {
            st.timer = 0
            if (!isFastVisible(targetEl, st.inViewport) || !(st.active || st.fade > 0.001)) return
            if (!st.raf) {
              st.raf = requestAnimationFrame((now) => {
                st.raf = 0
                drawFrame(now)
              })
            }
          }, 50)
        }
      }

      const wake = () => {
        if (st.disposed) return
        if (st.glFailed) {
          syncFallbackSvg()
          return
        }
        measureBox()
        if (!isTargetVisible(targetEl, st.inViewport)) {
          clearScheduled()
          st.lastTs = 0
          clearCanvas()
          return
        }
        if (st.active || st.fade > 0.001) {
          clearIdleRelease()
          scheduleNext()
        }
      }

      const ro = typeof ResizeObserver === 'function'
        ? new ResizeObserver(() => {
          measureBox()
          if (st.glFailed && st.active) syncFallbackSvg()
          else wake()
        })
        : null
      ro?.observe(targetEl)

      const io = typeof IntersectionObserver === 'function'
        ? new IntersectionObserver((entries) => {
          const latest = entries[entries.length - 1]
          if (!latest) return
          st.inViewport = Boolean(latest.isIntersecting)
          wake()
        }, { threshold: 0 })
        : null
      io?.observe(targetEl)

      document.addEventListener('visibilitychange', wake)
      window.addEventListener('focus', wake)
      window.addEventListener('blur', wake)
      window.addEventListener('resize', wake)
      reducedMql?.addEventListener?.('change', wake)

      return {
        update({ active, paletteKey, speedScale, thicknessScale }) {
          if (st.disposed) return
          const clampedSpeed = clampNumber(speedScale, 0.25, 2, 1)
          const clampedThickness = clampNumber(thicknessScale, 0.25, 2, 1)
          const nextPad = Math.max(6, Math.ceil(4.4 * clampedThickness + 1.6))
          const changed = (
            st.active !== Boolean(active) ||
            st.paletteKey !== paletteKey ||
            st.speedScale !== clampedSpeed ||
            st.thicknessScale !== clampedThickness
          )
          st.active = Boolean(active)
          st.paletteKey = paletteKey || 'gemini'
          st.speedScale = clampedSpeed
          st.thicknessScale = clampedThickness
          st.pad = nextPad

          if (st.glFailed) {
            if (changed) {
              measureBox()
              syncFallbackSvg()
            }
            return
          }

          if (!changed && (st.raf || st.timer) && !st.glFailed) {
            return
          }

          if (st.active || st.fade > 0.001) {
            clearIdleRelease()
            wake()
          }
        },
        dispose() {
          st.disposed = true
          clearIdleRelease()
          clearScheduled()
          ro?.disconnect()
          io?.disconnect()
          document.removeEventListener('visibilitychange', wake)
          window.removeEventListener('focus', wake)
          window.removeEventListener('blur', wake)
          window.removeEventListener('resize', wake)
          reducedMql?.removeEventListener?.('change', wake)
          if (canvas) canvas.removeEventListener('webglcontextlost', onContextLost, false)
          releaseGl()
          removeNodes()
          targetEl.removeAttribute(COMPOSER_ACTIVE_ATTR)
          targetEl.removeAttribute(COMPOSER_HOST_ATTR)
        },
      }
    }

    const ORB_SEARCH_RE = /search|read|view|grep|find|list|glob|browse|inspect|resource|fetch|web|doc|wiki|drive|outline|symbol|lookup|query|recall|\bls\b|\brg\b/i
    const ORB_CONNECT_RE = /(?:^|[_:/-])mcp(?:[_:/-]|$)|subagent|swarm|agent|message|connect|sync|remote|ssh|quota|account|auth|login|feishu|wecom|dingtalk|tencent[_-]?(?:meeting|docs)|notion|linear|webhook/i

    function classifyToolName(name) {
      if (!name) return ''
      if (ORB_CONNECT_RE.test(name)) return 'connecting'
      if (ORB_SEARCH_RE.test(name)) return 'searching'
      return 'working'
    }

    function createEventSignalState() {
      return {
        activeCalls: new Map(),
        streamToolNames: new Map(),
        streamingKind: '',
        streamingToolName: '',
        retrying: false,
        hasTurnEnd: false,
        turnFailed: false,
      }
    }

    function applyEventEntries(state, entries, startIdx) {
      const resetStream = () => {
        state.streamToolNames.clear()
        state.streamingKind = ''
        state.streamingToolName = ''
      }

      for (let i = startIdx; i < entries.length; i++) {
        const entry = entries[i]
        const ev = entry?.event
        if (!ev) continue

        if (ev.type === 'turn/start') {
          state.activeCalls.clear()
          resetStream()
          state.retrying = false
          state.hasTurnEnd = false
          state.turnFailed = false
          continue
        }
        if (ev.type === 'turn/end') {
          state.activeCalls.clear()
          resetStream()
          state.retrying = false
          state.hasTurnEnd = true
          state.turnFailed = ev.data?.reason?.kind === 'error'
          continue
        }
        if (ev.type === 'step/start' || ev.type === 'assistant/attempt' || ev.type === 'assistant/message') {
          resetStream()
          if (ev.type === 'assistant/message') state.retrying = false
          continue
        }
        if (ev.type === 'llm/retry' || ev.type === 'llm/retry-started') {
          state.retrying = true
          continue
        }
        if (ev.type === 'llm/retry-succeeded' || ev.type === 'llm/retry-failed') {
          state.retrying = false
          continue
        }
        if (ev.type === 'tool/call') {
          resetStream()
          state.retrying = false
          const callId = ev.data?.callId !== undefined ? String(ev.data.callId) : `__anon_${i}`
          state.activeCalls.set(callId, { callId, name: ev.data?.name || ev.data?.toolName || '' })
          continue
        }
        if (ev.type === 'tool/result') {
          const callId = String(ev.data?.message?.source?.callId ?? ev.data?.callId ?? '')
          if (callId) state.activeCalls.delete(callId)
          continue
        }
        if (ev.type === 'tool/ptc-dispatch-start') {
          resetStream()
          state.retrying = false
          const subId = ev.data?.subCallId !== undefined ? String(ev.data.subCallId) : ''
          if (subId) state.activeCalls.set(`ptc:${subId}`, { callId: `ptc:${subId}`, name: ev.data?.name || '' })
          continue
        }
        if (ev.type === 'tool/ptc-dispatch') {
          const subId = ev.data?.subCallId !== undefined ? String(ev.data.subCallId) : ''
          if (subId) state.activeCalls.delete(`ptc:${subId}`)
          continue
        }
        if (ev.type === 'assistant/live-chunk') {
          state.retrying = false
          const chunk = ev.data?.chunk
          if (!chunk) continue
          if (chunk.type === 'block-start') {
            if (chunk.blockType === 'reasoning' || chunk.blockType === 'text' || chunk.blockType === 'tool-call') {
              state.streamingKind = chunk.blockType
              state.streamingToolName = ''
            }
          } else if (chunk.type === 'reasoning-delta') {
            state.streamingKind = 'reasoning'
            state.streamingToolName = ''
          } else if (chunk.type === 'text-delta') {
            if (String(chunk.text ?? '') !== '') {
              state.streamingKind = 'text'
              state.streamingToolName = ''
            }
          } else if (chunk.type === 'tool-call-delta') {
            const idxKey = chunk.index !== undefined ? `idx:${chunk.index}` : ''
            const idKey = chunk.id !== undefined ? `id:${chunk.id}` : ''
            let name = chunk.name || ''
            if (name) {
              if (idxKey) state.streamToolNames.set(idxKey, name)
              if (idKey) state.streamToolNames.set(idKey, name)
            } else {
              name = (idxKey && state.streamToolNames.get(idxKey)) || (idKey && state.streamToolNames.get(idKey)) || ''
            }
            state.streamingKind = 'tool-call'
            if (name) state.streamingToolName = name
          } else if (chunk.type === 'block-end' && chunk.block?.type === 'tool-call') {
            const name = chunk.block.name || ''
            if (name && chunk.index !== undefined) state.streamToolNames.set(`idx:${chunk.index}`, name)
            state.streamingKind = 'tool-call'
            if (name) state.streamingToolName = name
          }
        }
      }
    }

    function finalizeEventSignals(state) {
      const awaitingModel = !state.hasTurnEnd && state.activeCalls.size === 0 && state.streamingKind === ''
      return {
        runningCalls: [...state.activeCalls.values()],
        streamingKind: state.streamingKind,
        streamingToolName: state.streamingToolName,
        retrying: state.retrying,
        awaitingModel,
        hasTurnEnd: state.hasTurnEnd,
        turnFailed: state.turnFailed,
      }
    }

    function extractEventSignals(entries) {
      if (!Array.isArray(entries) || entries.length === 0) {
        return { runningCalls: [], streamingKind: '', streamingToolName: '', retrying: false, awaitingModel: true, hasTurnEnd: false, turnFailed: false }
      }
      const floor = Math.max(0, entries.length - 1200)
      let startIdx = floor
      for (let i = entries.length - 1; i >= floor; i--) {
        if (entries[i]?.event?.type === 'turn/start') {
          startIdx = i
          break
        }
      }
      const state = createEventSignalState()
      applyEventEntries(state, entries, startIdx)
      return finalizeEventSignals(state)
    }

    function resolveDshOrbMode({
      running = false,
      pendingInteraction = null,
      completed = false,
      failed = false,
      runningCalls = [],
      partialBlocks = [],
      retrying = false,
      awaitingModel = false,
      lastChunkType = '',
      streamingKind = '',
      streamingToolName = '',
    } = {}) {
      if (pendingInteraction && pendingInteraction.kind) return 'breathing'
      if (!running) {
        if (failed === true) return 'error'
        if (completed === true) return 'complete'
        return null
      }
      if (retrying === true) return 'connecting'

      if (Array.isArray(runningCalls) && runningCalls.length > 0) {
        let best = ''
        for (const c of runningCalls) {
          const cls = classifyToolName(c?.name || c?.toolName || '')
          if (cls === 'connecting') return 'connecting'
          if (cls === 'searching') best = 'searching'
          else if (!best && cls) best = cls
        }
        return best || 'working'
      }

      if (Array.isArray(partialBlocks) && partialBlocks.length > 0) {
        for (let i = partialBlocks.length - 1; i >= 0; i--) {
          const block = partialBlocks[i]
          if (!block) continue
          if (block.kind === 'text' && String(block.text || '').trim() !== '') return 'composing'
          if (block.kind === 'tool-call') {
            return classifyToolName(block.name || block.toolName || '') || 'working'
          }
          if (block.kind === 'reasoning') return 'solving'
        }
      }

      if (streamingKind === 'text' || lastChunkType === 'text-delta') return 'composing'
      if (streamingKind === 'tool-call' || lastChunkType === 'tool-call-delta') {
        return classifyToolName(streamingToolName) || 'working'
      }
      if (streamingKind === 'reasoning' || lastChunkType === 'reasoning-delta') return 'solving'
      if (awaitingModel === true) return 'connecting'
      return 'solving'
    }

    function orbModeLabel(mode, t) {
      if (mode === 'searching') return t.orbModeSearching
      if (mode === 'working') return t.orbModeWorking
      if (mode === 'composing') return t.orbModeComposing
      if (mode === 'connecting') return t.orbModeConnecting
      if (mode === 'breathing') return t.orbModeBreathing
      if (mode === 'complete') return t.orbModeComplete
      if (mode === 'error') return t.orbModeError
      return t.orbModeSolving
    }

    const ORB_N = 128
    const ORB_CONN_HUB_COUNT = 26
    const ORB_CONN_HUB_INDICES = (() => {
      const idxs = []
      for (let k = 0; k < ORB_CONN_HUB_COUNT; k++) {
        idxs.push(Math.floor(((k + 0.5) * ORB_N) / ORB_CONN_HUB_COUNT))
      }
      return idxs
    })()
    const ORB_SEEDS = (() => {
      const out = []
      const ga = Math.PI * (3 - Math.sqrt(5))
      const rings = 8
      const perRing = 16
      const hubRankByParticle = new Int16Array(ORB_N).fill(-1)
      for (let k = 0; k < ORB_CONN_HUB_INDICES.length; k++) {
        hubRankByParticle[ORB_CONN_HUB_INDICES[k]] = k
      }
      const bgCount = ORB_N - ORB_CONN_HUB_COUNT
      let bgRank = 0
      for (let i = 0; i < ORB_N; i++) {
        const fy = 1 - ((i + 0.5) / ORB_N) * 2
        const fr = Math.sqrt(Math.max(0, 1 - fy * fy))
        const fth = ga * i
        const row = Math.floor(i / perRing)
        const col = i % perRing
        const latPhi = ((row + 0.8) / (rings + 0.6)) * Math.PI
        const latTh = (col / perRing) * Math.PI * 2
        const h1 = ((i * 37 + 13) % 97) / 97
        const h2 = ((i * 53 + 29) % 89) / 89
        const h3 = ((i * 71 + 7) % 83) / 83

        const hubRank = hubRankByParticle[i]
        const isConnHub = hubRank >= 0
        let hubFx = 0
        let hubFy = 0
        let hubFz = 0
        let hubPhi = 0
        let hubTh = 0
        let bgFx = 0
        let bgFy = 0
        let bgFz = 0
        if (isConnHub) {
          hubFy = 1 - ((hubRank + 0.5) / ORB_CONN_HUB_COUNT) * 2
          const hubFr = Math.sqrt(Math.max(0, 1 - hubFy * hubFy))
          hubTh = ga * hubRank
          hubFx = Math.cos(hubTh) * hubFr
          hubFz = Math.sin(hubTh) * hubFr
          hubPhi = Math.acos(Math.max(-1, Math.min(1, hubFy)))
        } else {
          bgFy = 1 - ((bgRank + 0.5) / bgCount) * 2
          const bgFr = Math.sqrt(Math.max(0, 1 - bgFy * bgFy))
          const bgTh = ga * bgRank
          bgFx = Math.cos(bgTh) * bgFr
          bgFz = Math.sin(bgTh) * bgFr
          bgRank++
        }

        out.push({
          fx: Math.cos(fth) * fr,
          fy,
          fz: Math.sin(fth) * fr,
          fth,
          row,
          col,
          latPhi,
          latTh,
          h1,
          h2,
          h3,
          isConnHub,
          hubFx,
          hubFy,
          hubFz,
          hubPhi,
          hubTh,
          bgFx,
          bgFy,
          bgFz,
        })
      }
      return out
    })()
    const ORB_CONN_EDGES = (() => {
      const edges = []
      for (let a = 0; a < ORB_CONN_HUB_INDICES.length; a++) {
        const ia = ORB_CONN_HUB_INDICES[a]
        const sa = ORB_SEEDS[ia]
        for (let b = a + 1; b < ORB_CONN_HUB_INDICES.length; b++) {
          const ib = ORB_CONN_HUB_INDICES[b]
          const sb = ORB_SEEDS[ib]
          const d = Math.hypot(sa.hubFx - sb.hubFx, sa.hubFy - sb.hubFy, sa.hubFz - sb.hubFz)
          if (d < 0.88) edges.push([ia, ib])
        }
      }
      return edges
    })()
    const ORB_CONN_PULSE_EDGES = (() => {
      const out = []
      const total = ORB_CONN_EDGES.length
      const count = Math.min(6, total)
      for (let k = 0; k < count; k++) {
        out.push(ORB_CONN_EDGES[Math.floor(((k + 0.5) * total) / count)])
      }
      return out
    })()

    function rot3(x, y, z, ax, ay) {
      const ca = Math.cos(ay)
      const sa = Math.sin(ay)
      const x1 = x * ca + z * sa
      const z1 = -x * sa + z * ca
      const cb = Math.cos(ax)
      const sb = Math.sin(ax)
      const y2 = y * cb - z1 * sb
      const z2 = y * sb + z1 * cb
      return [x1, y2, z2]
    }

    function orbParticleTarget(mode, i, t) {
      const s = ORB_SEEDS[i]
      if (mode === 'complete' || mode === 'error') {
        const ringDots = 42
        const visible = i % 3 === 0 && i < ringDots * 3
        const ang = visible
          ? ((i / 3) / ringDots) * Math.PI * 2 - Math.PI / 2
          : (i / ORB_N) * Math.PI * 2 - Math.PI / 2
        const jitter = mode === 'error' ? (((i * 3) % 5) - 2) * 0.045 : 0
        const rad = 1.02 + jitter
        const [x, y, z] = rot3(Math.cos(ang) * rad, Math.sin(ang) * rad, 0, 0.12, -0.08)
        return { x, y, z, a: visible ? 0.78 : 0, r: visible ? 0.78 : 0.4 }
      }
      if (mode === 'breathing') {
        const b = Math.sin(t * 1.9)
        const outer = i < 84
        const idx = outer ? i : i - 84
        const cnt = outer ? 84 : 44
        const ang = (idx / cnt) * Math.PI * 2 + (outer ? t * 0.22 : -t * 0.3)
        const rad = outer ? 0.98 + b * 0.07 : 0.66 - b * 0.05
        const visible = idx % 2 === 0
        const [x, y, z] = rot3(Math.cos(ang) * rad, Math.sin(ang) * rad, Math.sin(ang * 2) * 0.06, 0.12, Math.sin(t * 0.5) * 0.12)
        return { x, y, z, a: visible ? (outer ? 0.85 : 0.44) : 0, r: outer ? 0.78 : 0.62 }
      }
      if (mode === 'solving') {
        const lock = Math.sin(t * 0.85)
        const rowDir = s.row % 2 === 0 ? 1 : -1
        const twist = Math.max(0, lock) * 0.55 * rowDir
        const th = s.latTh + t * 0.42 * rowDir + twist
        const sp = Math.sin(s.latPhi)
        const cp = Math.cos(s.latPhi)
        const [x, y, z] = rot3(sp * Math.cos(th), cp, sp * Math.sin(th), 0.32, t * 0.38)
        return { x, y, z, a: 0.84, r: 0.74 }
      }
      if (mode === 'searching') {
        const [x, y, z] = rot3(s.fx, s.fy, s.fz, 0.26, t * 0.52)
        const scan = (t * 2.1) % (Math.PI * 2)
        const ang = (Math.atan2(x, z) + Math.PI * 2) % (Math.PI * 2)
        let diff = Math.abs(ang - scan)
        if (diff > Math.PI) diff = Math.PI * 2 - diff
        const beam = Math.max(0, 1 - diff / 0.52)
        return { x, y, z, a: 0.36 + beam * 0.64, r: 0.64 + beam * 0.46 }
      }
      if (mode === 'composing') {
        const col = i % 16
        const row = Math.floor(i / 16)
        const u = (col / 16) * Math.PI * 2 + t * 0.42
        const v = ((row + 0.6) / 8.2) * Math.PI
        const sp = Math.sin(v)
        const cp = Math.cos(v)
        const ripple = Math.sin(u * 2 - t * 2.8 + row * 0.65) * 0.11 * sp
        const rad = 0.98 + ripple
        const [x, y, z] = rot3(sp * Math.cos(u) * rad, cp * rad, sp * Math.sin(u) * rad, 0.26, t * 0.32)
        const crest = 0.5 + 0.5 * Math.sin(u * 2 - t * 2.8 + row * 0.65)
        return { x, y, z, a: 0.34 + crest * 0.64, r: 0.64 + crest * 0.32 }
      }
      if (mode === 'working') {
        const phi0 = Math.acos(Math.max(-1, Math.min(1, s.fy)))
        const flow = t * 0.9 + 0.55 * Math.sin(phi0 * 2 - t * 1.2)
        const th = s.fth + flow
        const phi = Math.max(0.14, Math.min(Math.PI - 0.14, phi0 + Math.sin(t * 1.7 + s.h1 * 6.283) * 0.16))
        const sp = Math.sin(phi)
        const cp = Math.cos(phi)
        const rad = 0.96 + 0.06 * Math.sin(t * 2.4 + s.h2 * 6.283)
        const [x, y, z] = rot3(sp * Math.cos(th) * rad, cp * rad, sp * Math.sin(th) * rad, 0.24, t * 0.45)
        const pulse = 0.5 + 0.5 * Math.sin(t * 3.2 + s.h3 * 6.283)
        return { x, y, z, a: 0.36 + pulse * 0.6, r: 0.62 + pulse * 0.36 }
      }
      if (s.isConnHub) {
        const phi = Math.max(0.14, Math.min(Math.PI - 0.14, s.hubPhi + Math.sin(t * (0.48 + s.h1 * 0.24) + s.h2 * 6.283) * 0.11))
        const th = s.hubTh + Math.cos(t * (0.42 + s.h3 * 0.2) + s.h1 * 6.283) * 0.12
        const rad = 0.96 + 0.04 * Math.sin(t * 1.1 + s.h2 * 6.283)
        const sp = Math.sin(phi)
        const [x, y, z] = rot3(sp * Math.cos(th) * rad, Math.cos(phi) * rad, sp * Math.sin(th) * rad, 0.24, t * 0.24)
        return { x, y, z, a: 0.94, r: 0.86 }
      }
      const [x, y, z] = rot3(s.bgFx * 0.95, s.bgFy * 0.95, s.bgFz * 0.95, 0.24, t * 0.2)
      return { x, y, z, a: 0.24, r: 0.52 }
    }

    function drawMorphOrb(ctx2d, size, particles, channels, t, isDark, fadeAlpha, mode, projectedBuf) {
      const cx = size / 2
      const cy = size / 2
      const R = size * 0.39
      const fov = 3.4
      const unit = size / 44
      const minRadius = size <= 24 ? 0.65 : 0.45
      const rgb = mode === 'breathing'
        ? (isDark ? [251, 191, 36] : [217, 119, 6])
        : mode === 'error'
          ? (isDark ? [248, 113, 113] : [220, 38, 38])
          : (isDark ? [244, 244, 246] : [24, 24, 27])
      const rgba = (a) => {
        const alpha = Number.isFinite(a) && Number.isFinite(fadeAlpha)
          ? Math.max(0, Math.min(1, a * fadeAlpha))
          : 0
        return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(3)})`
      }

      ctx2d.clearRect(0, 0, size, size)
      if (fadeAlpha <= 0.005) return

      const projected = Array.isArray(projectedBuf) && projectedBuf.length === particles.length
        ? projectedBuf
        : Array.from({ length: particles.length }, () => ({ sx: 0, sy: 0, z: 0, s: 1, d: 0.5, a: 0, r: 0.5 }))
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const s = fov / (fov - p.z)
        const slot = projected[i]
        slot.sx = cx + p.x * R * s
        slot.sy = cy + p.y * R * s
        slot.z = p.z
        slot.s = s
        slot.d = Math.max(0, Math.min(1, (p.z + 1) * 0.5))
        slot.a = p.a
        slot.r = p.r
      }

      const edgeChannel = channels?.edge || 0
      if (edgeChannel > 0.01) {
        ctx2d.lineWidth = Math.max(0.55, unit * 0.6)
        for (let k = 0; k < ORB_CONN_EDGES.length; k++) {
          const [ia, ib] = ORB_CONN_EDGES[k]
          const a0 = particles[ia]
          const b0 = particles[ib]
          const dist = Math.hypot(a0.x - b0.x, a0.y - b0.y, a0.z - b0.z)
          const fade = Math.max(0, 1 - dist / 1.25)
          if (fade <= 0.01) continue
          const pa = projected[ia]
          const pb = projected[ib]
          const depth = 0.22 + 0.78 * ((pa.d + pb.d) * 0.5)
          ctx2d.strokeStyle = rgba(fade * depth * edgeChannel * (isDark ? 0.5 : 0.4))
          ctx2d.beginPath()
          ctx2d.moveTo(pa.sx, pa.sy)
          ctx2d.lineTo(pb.sx, pb.sy)
          ctx2d.stroke()
        }
        const pulseRadius = Math.max(0.75, unit * 0.95)
        for (let k = 0; k < ORB_CONN_PULSE_EDGES.length; k++) {
          const [ia, ib] = ORB_CONN_PULSE_EDGES[k]
          const pa = projected[ia]
          const pb = projected[ib]
          const u = (t * 0.48 + k * 0.167) % 1
          const env = Math.sin(u * Math.PI)
          if (env <= 0.02) continue
          const depth = 0.35 + 0.65 * ((pa.d + pb.d) * 0.5)
          ctx2d.fillStyle = rgba(0.95 * env * depth * edgeChannel)
          ctx2d.beginPath()
          ctx2d.arc(pa.sx + (pb.sx - pa.sx) * u, pa.sy + (pb.sy - pa.sy) * u, pulseRadius, 0, Math.PI * 2)
          ctx2d.fill()
        }
      }

      projected.sort((a, b) => a.z - b.z)
      for (const p of projected) {
        if (p.a < 0.015) continue
        const d = Math.max(0, Math.min(1, p.d))
        const depthAlpha = p.a * (0.16 + 0.84 * Math.pow(d, 1.15))
        if (!Number.isFinite(depthAlpha) || depthAlpha * fadeAlpha <= 0.002) continue
        ctx2d.fillStyle = rgba(depthAlpha * (isDark ? 0.96 : 0.88))
        ctx2d.beginPath()
        ctx2d.arc(p.sx, p.sy, Math.max(minRadius, p.r * unit * p.s), 0, Math.PI * 2)
        ctx2d.fill()
      }

      const checkCh = channels?.check || 0
      const errCh = channels?.err || 0
      if (checkCh > 0.02 || errCh > 0.02) {
        ctx2d.save()
        ctx2d.lineCap = 'round'
        ctx2d.lineJoin = 'round'
        ctx2d.lineWidth = Math.max(1.65, size * 0.042)
        if (checkCh > 0.02) {
          ctx2d.strokeStyle = rgba(0.88 * checkCh)
          ctx2d.beginPath()
          ctx2d.moveTo(cx - size * 0.12, cy + size * 0.01)
          ctx2d.lineTo(cx - size * 0.03, cy + size * 0.1)
          ctx2d.lineTo(cx + size * 0.13, cy - size * 0.09)
          ctx2d.stroke()
        }
        if (errCh > 0.02) {
          ctx2d.strokeStyle = rgba(0.88 * errCh)
          ctx2d.fillStyle = rgba(0.88 * errCh)
          ctx2d.beginPath()
          ctx2d.moveTo(cx, cy - size * 0.12)
          ctx2d.lineTo(cx, cy + size * 0.03)
          ctx2d.stroke()
          ctx2d.beginPath()
          ctx2d.arc(cx, cy + size * 0.11, Math.max(1.1, size * 0.026), 0, Math.PI * 2)
          ctx2d.fill()
        }
        ctx2d.restore()
      }
    }

    const ORB_MORPH_DURATION = 0.42
    const ORB_MORPH_HOLD = 0.14

    function attachStatusOrb(mountEl) {
      const wrap = document.createElement('span')
      wrap.className = 'dpg-orb-wrap'
      wrap.setAttribute(ORB_UI_ATTR, 'true')
      wrap.setAttribute('aria-hidden', 'true')
      const canvas = document.createElement('canvas')
      canvas.setAttribute('aria-hidden', 'true')
      wrap.appendChild(canvas)
      mountEl.appendChild(wrap)

      const st = {
        active: false,
        mode: 'solving',
        size: 40,
        t: 1.2,
        fade: 0,
        morphElapsed: 1,
        morphing: false,
        settleElapsed: 0,
        queuedMode: null,
        channels: { edge: 0, check: 0, err: 0 },
        particles: Array.from({ length: ORB_N }, (_, i) => orbParticleTarget('solving', i, 1.2)),
        projected: Array.from({ length: ORB_N }, () => ({ sx: 0, sy: 0, z: 0, s: 1, d: 0.5, a: 0, r: 0.5 })),
        lastTs: 0,
        raf: 0,
        timer: 0,
        inViewport: true,
        disposed: false,
      }

      const reducedMql = typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null

      const clearScheduled = () => {
        if (st.raf) { cancelAnimationFrame(st.raf); st.raf = 0 }
        if (st.timer) { clearTimeout(st.timer); st.timer = 0 }
      }

      const drawNow = () => {
        if (!canvas.getContext) return
        const ctx2d = canvas.getContext('2d')
        if (!ctx2d) return
        const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1))
        const px = Math.max(1, Math.round(st.size * dpr))
        if (canvas.width !== px || canvas.height !== px) {
          canvas.width = px
          canvas.height = px
        }
        ctx2d.save()
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0)
        drawMorphOrb(ctx2d, st.size, st.particles, st.channels, st.t, isDarkTheme(), st.fade, st.mode, st.projected)
        ctx2d.restore()
      }

      const snapStateToMode = (targetMode) => {
        st.mode = targetMode
        st.morphing = false
        st.morphElapsed = 1
        st.settleElapsed = 0
        st.queuedMode = null
        for (let i = 0; i < ORB_N; i++) st.particles[i] = orbParticleTarget(targetMode, i, st.t)
        st.channels.edge = targetMode === 'connecting' ? 1 : 0
        st.channels.check = targetMode === 'complete' ? 1 : 0
        st.channels.err = targetMode === 'error' ? 1 : 0
      }

      const snapToTarget = () => {
        snapStateToMode(st.mode)
        st.fade = st.active ? 1 : 0
        drawNow()
      }

      const step = (now) => {
        if (st.disposed) return
        if (!isFastVisible(wrap, st.inViewport)) {
          clearScheduled()
          st.lastTs = 0
          return
        }
        const reduced = Boolean(reducedMql?.matches)
        const isAnimated = st.mode !== 'complete' && st.mode !== 'error'
        const dt = st.lastTs ? Math.min(0.05, Math.max(0.001, (now - st.lastTs) / 1000)) : 0.016
        st.lastTs = now

        if (reduced) {
          if (st.queuedMode !== null) {
            st.mode = st.queuedMode
            st.queuedMode = null
          }
          snapToTarget()
          st.lastTs = 0
          return
        }

        const fadeTarget = st.active ? 1 : 0
        if (st.active) st.fade = Math.min(1, st.fade + dt / 0.25)
        else st.fade = Math.max(0, st.fade - dt / 0.35)

        if (st.fade <= 0.005 && !st.active) {
          drawNow()
          st.lastTs = 0
          return
        }

        if (isAnimated) st.t += dt
        if (st.morphing) {
          st.morphElapsed = Math.min(1, st.morphElapsed + dt / ORB_MORPH_DURATION)
        } else {
          st.morphElapsed = 1
        }
        const morphEase = st.morphElapsed * st.morphElapsed * (3 - 2 * st.morphElapsed)
        const k = 1 - Math.exp(-dt * (5.5 + 7.5 * morphEase))
        const chK = 1 - Math.exp(-dt * (5.0 + 7.0 * morphEase))
        let maxDelta = Math.abs(fadeTarget - st.fade)
        for (let i = 0; i < ORB_N; i++) {
          const p = st.particles[i]
          const tg = orbParticleTarget(st.mode, i, st.t)
          const dx = tg.x - p.x
          const dy = tg.y - p.y
          const dz = tg.z - p.z
          const da = tg.a - p.a
          p.x += dx * k
          p.y += dy * k
          p.z += dz * k
          p.a += da * k
          p.r += (tg.r - p.r) * k
          const d = Math.abs(dx) + Math.abs(dy) + Math.abs(dz) + Math.abs(da)
          if (d > maxDelta) maxDelta = d
        }
        const chTargets = {
          edge: st.mode === 'connecting' ? 1 : 0,
          check: st.mode === 'complete' ? 1 : 0,
          err: st.mode === 'error' ? 1 : 0,
        }
        for (const key of ['edge', 'check', 'err']) {
          const diff = chTargets[key] - st.channels[key]
          st.channels[key] += diff * chK
          if (Math.abs(diff) > maxDelta) maxDelta = Math.abs(diff)
        }
        drawNow()

        const isTerminal = !isAnimated
        const morphFinished = st.morphElapsed >= 1 && (!isTerminal || maxDelta < 0.008)

        if (st.morphing && morphFinished) {
          if (st.queuedMode !== null && st.queuedMode !== st.mode) {
            st.settleElapsed += dt
            if (st.settleElapsed >= ORB_MORPH_HOLD) {
              st.mode = st.queuedMode
              st.queuedMode = null
              st.morphing = true
              st.morphElapsed = 0
              st.settleElapsed = 0
            }
          } else {
            st.morphing = false
            st.settleElapsed = 0
            st.queuedMode = null
          }
        } else if (!st.morphing && st.queuedMode !== null && st.queuedMode !== st.mode) {
          st.mode = st.queuedMode
          st.queuedMode = null
          st.morphing = true
          st.morphElapsed = 0
          st.settleElapsed = 0
        }

        const settledTerminal = (
          st.mode === 'complete' || st.mode === 'error'
        ) && !st.morphing && st.queuedMode === null && maxDelta < 0.006 && Math.abs(fadeTarget - st.fade) < 0.004
        if (settledTerminal) {
          snapToTarget()
          st.lastTs = 0
          return
        }

        if (st.active || st.fade > 0.005) scheduleNext()
        else st.lastTs = 0
      }

      const scheduleNext = () => {
        if (st.disposed || !isFastVisible(wrap, st.inViewport)) return
        if (!(st.active || st.fade > 0.005)) return
        const focused = document.hasFocus?.() !== false
        if (focused) {
          if (st.timer) { clearTimeout(st.timer); st.timer = 0 }
          if (!st.raf) {
            st.raf = requestAnimationFrame((now) => {
              st.raf = 0
              step(now)
            })
          }
        } else if (!st.timer) {
          if (st.raf) { cancelAnimationFrame(st.raf); st.raf = 0 }
          st.timer = setTimeout(() => {
            st.timer = 0
            if (!isFastVisible(wrap, st.inViewport) || !(st.active || st.fade > 0.005)) return
            if (!st.raf) {
              st.raf = requestAnimationFrame((now) => {
                st.raf = 0
                step(now)
              })
            }
          }, 50)
        }
      }

      const wake = () => {
        if (st.disposed) return
        if (!isTargetVisible(wrap, st.inViewport)) {
          clearScheduled()
          st.lastTs = 0
          return
        }
        if (st.active || st.fade > 0.005) scheduleNext()
      }

      const io = typeof IntersectionObserver === 'function'
        ? new IntersectionObserver((entries) => {
          const latest = entries[entries.length - 1]
          if (!latest) return
          st.inViewport = Boolean(latest.isIntersecting)
          wake()
        }, { threshold: 0 })
        : null
      io?.observe(wrap)

      document.addEventListener('visibilitychange', wake)
      window.addEventListener('focus', wake)
      window.addEventListener('blur', wake)
      reducedMql?.addEventListener?.('change', wake)

      return {
        el: wrap,
        getState: () => ({
          mode: st.mode,
          morphing: st.morphing,
          morphElapsed: st.morphElapsed,
          queuedMode: st.queuedMode,
        }),
        update({ active, mode, size }) {
          if (st.disposed) return
          const nextSize = Math.max(16, Math.round(Number(size) || 40))
          const nextMode = mode || 'solving'
          const nextActive = Boolean(active)
          const sizeChanged = wrap.style.width !== `${nextSize}px`
          if (sizeChanged) {
            wrap.style.width = `${nextSize}px`
            wrap.style.height = `${nextSize}px`
          }

          const wasHidden = !st.active && st.fade <= 0.005
          let stateChanged = st.active !== nextActive || st.size !== nextSize
          st.active = nextActive
          st.size = nextSize

          if (wasHidden && nextActive) {
            if (st.mode !== nextMode || st.morphing || st.queuedMode !== null) {
              snapStateToMode(nextMode)
              stateChanged = true
            }
          } else if (nextMode === st.mode) {
            if (st.queuedMode !== null) {
              st.queuedMode = null
              stateChanged = true
            }
          } else if (st.morphing) {
            if (st.queuedMode !== nextMode) {
              st.queuedMode = nextMode
              stateChanged = true
            }
          } else {
            st.mode = nextMode
            st.morphing = true
            st.morphElapsed = 0
            st.settleElapsed = 0
            st.queuedMode = null
            stateChanged = true
          }

          if (!stateChanged && (st.raf || st.timer)) return
          if (st.active || st.fade > 0.005) wake()
        },
        dispose() {
          st.disposed = true
          clearScheduled()
          io?.disconnect()
          document.removeEventListener('visibilitychange', wake)
          window.removeEventListener('focus', wake)
          window.removeEventListener('blur', wake)
          reducedMql?.removeEventListener?.('change', wake)
          if (wrap.isConnected) wrap.remove()
        },
      }
    }

    function buildSidebarBeamLayer() {
      const layer = document.createElement('span')
      layer.className = 'dpg-sb-beam-layer'
      layer.setAttribute(SB_LAYER_ATTR, 'true')
      layer.setAttribute('aria-hidden', 'true')

      const createPart = (cls, innerCls) => {
        const wrap = document.createElement('span')
        wrap.className = cls
        const fade = document.createElement('span')
        fade.className = 'dpg-sb-fade'
        const slide = document.createElement('span')
        slide.className = 'dpg-sb-slide'
        const inner = document.createElement('span')
        inner.className = innerCls
        for (const p of ['dpg-sb-p1', 'dpg-sb-p2', 'dpg-sb-p3']) {
          const spot = document.createElement('span')
          spot.className = p
          inner.appendChild(spot)
        }
        slide.appendChild(inner)
        fade.appendChild(slide)
        wrap.appendChild(fade)
        return wrap
      }

      layer.appendChild(createPart('dpg-sb-beam-glow', 'dpg-sb-plume'))
      layer.appendChild(createPart('dpg-sb-beam-border', 'dpg-sb-edge'))
      return layer
    }

    function clearSidebarRow(row) {
      row.removeAttribute(SB_RUNNING_ATTR)
      row.removeAttribute(SB_STATE_ATTR)
      const layers = row.querySelectorAll?.(`:scope > [${SB_LAYER_ATTR}="true"]`)
      if (layers) {
        for (const l of layers) l.remove()
      }
    }

    function applySidebarRow(row, state) {
      if (row.getAttribute(SB_RUNNING_ATTR) !== 'true') row.setAttribute(SB_RUNNING_ATTR, 'true')
      if (row.getAttribute(SB_STATE_ATTR) !== state) row.setAttribute(SB_STATE_ATTR, state)
      const existing = row.querySelector?.(`:scope > [${SB_LAYER_ATTR}="true"]`)
      if (!existing) {
        row.appendChild(buildSidebarBeamLayer())
      }
    }

    function createStore(ctx) {
      let state = {
        settings: readCachedSettings(),
        saving: false,
        error: null,
      }
      const listeners = new Set()
      let disposed = false

      const emit = () => {
        for (const listener of [...listeners]) listener()
      }

      const setSettings = (next) => {
        if (settingsEqual(next, state.settings)) return
        state = { ...state, settings: next }
        writeCachedSettings(next)
        emit()
      }

      let saveSeq = 0
      let persistChain = Promise.resolve()
      let debounceTimer = null
      let pendingSave = null

      const syncFromHost = async () => {
        const startSeq = saveSeq
        try {
          const res = await fetch(SETTINGS_ROUTE, { method: 'GET' })
          if (!res.ok || disposed) return
          const data = await res.json()
          if (disposed || saveSeq !== startSeq) return
          setSettings(sanitizeSettings(data, state.settings))
        } catch {
          // Keep cached settings if host is unreachable.
        }
      }

      const enqueueSave = ({ seq, next }) => {
        const task = persistChain.then(async () => {
          if (disposed) return
          try {
            const res = await fetch(SETTINGS_ROUTE, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify(next),
            })
            if (!res.ok) {
              const detail = await res.text().catch(() => '')
              throw new Error(`HTTP ${res.status}${detail ? ` ${detail}` : ''}`)
            }
            const saved = sanitizeSettings(await res.json(), next)
            if (disposed || seq !== saveSeq) return
            state = { settings: saved, saving: false, error: null }
            writeCachedSettings(saved)
            emit()
          } catch (error) {
            if (disposed || seq !== saveSeq) return
            const msg = error instanceof Error ? error.message : String(error)
            state = { settings: state.settings, saving: false, error: `${dict().saveFailed}: ${msg}` }
            emit()
            if (typeof ctx.get === 'function') {
              try { ctx.get('contextMenus')?.notify?.(state.error, false) } catch {}
            }
          }
        })
        persistChain = task.catch(() => {})
        return task
      }

      const flushPending = () => {
        if (debounceTimer !== null) {
          clearTimeout(debounceTimer)
          debounceTimer = null
        }
        if (pendingSave !== null) {
          const item = pendingSave
          pendingSave = null
          return enqueueSave(item)
        }
        return persistChain
      }

      const update = (patch, { debounceMs = 0 } = {}) => {
        const prev = state.settings
        const next = sanitizeSettings({ ...prev, ...patch }, prev)
        if (settingsEqual(next, prev)) return Promise.resolve()
        const seq = ++saveSeq
        state = { settings: next, saving: true, error: null }
        writeCachedSettings(next)
        emit()

        if (debounceMs > 0) {
          pendingSave = { seq, next }
          if (debounceTimer !== null) clearTimeout(debounceTimer)
          debounceTimer = setTimeout(() => {
            debounceTimer = null
            const item = pendingSave
            pendingSave = null
            if (item) void enqueueSave(item)
          }, debounceMs)
          return Promise.resolve()
        }

        if (debounceTimer !== null) {
          clearTimeout(debounceTimer)
          debounceTimer = null
        }
        pendingSave = null
        return enqueueSave({ seq, next })
      }

      return {
        getSnapshot: () => state,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        syncFromHost,
        update,
        flush: flushPending,
        reset: () => update({ ...DEFAULT_SETTINGS }),
        dispose: () => {
          void flushPending()
          disposed = true
          listeners.clear()
        },
      }
    }

    function createSessionObserver(ctx, onChange) {
      let unsubs = []
      const bindingWatchers = new Map()
      const wasRunning = new Set()
      const completedSessions = new Set()

      const safeGet = (name) => {
        try {
          return (typeof ctx.get === 'function' ? ctx.get(name) : undefined) ?? ctx[name]
        } catch {
          return undefined
        }
      }

      const readStatusMap = () => {
        const svc = safeGet('uiSession.sessionStatus')
        if (!svc) return null
        return typeof svc.getSnapshot === 'function' ? svc.getSnapshot() : svc
      }

      const readSessionList = () => {
        const sessions = safeGet('sessions')
        if (!sessions) return null
        return sessions.list?.getSnapshot?.() ?? sessions.getSnapshot?.() ?? null
      }

      const ensureBinding = (sessionId) => {
        if (!sessionId) return null
        const sessions = safeGet('sessions')
        if (!sessions || typeof sessions.binding !== 'function') return null
        let binding = null
        try { binding = sessions.binding(sessionId) || null } catch { return null }
        const existing = bindingWatchers.get(sessionId)
        if (existing && existing.binding === binding) return binding
        if (existing) {
          existing.dispose()
          bindingWatchers.delete(sessionId)
        }
        if (!binding) return null
        const localUnsubs = []
        if (typeof binding.session?.subscribe === 'function') {
          localUnsubs.push(binding.session.subscribe(onChange))
        }
        if (typeof binding.eventSource?.subscribe === 'function') {
          localUnsubs.push(binding.eventSource.subscribe(onChange))
        }
        bindingWatchers.set(sessionId, {
          binding,
          dispose() {
            for (const fn of localUnsubs) { try { fn() } catch {} }
          },
        })
        return binding
      }

      const getSessionBeamState = (sessionId) => {
        if (!sessionId) return null
        const statusMap = readStatusMap()
        const status = statusMap instanceof Map ? statusMap.get(sessionId) : statusMap?.[sessionId]
        const list = readSessionList()
        const item = list?.byId?.[sessionId]
        if (status?.pendingInteraction?.kind) return 'waiting'
        if (status?.running === true || item?.running === true) return 'running'
        return null
      }

      const eventSignalsCache = new WeakMap()
      const readEventSignals = (binding) => {
        const entries = binding?.eventSource?.getSnapshot?.()?.entries
        if (!Array.isArray(entries) || entries.length === 0) {
          return { runningCalls: [], streamingKind: '', streamingToolName: '', retrying: false, awaitingModel: true, hasTurnEnd: false, turnFailed: false }
        }
        const first = entries[0]
        const last = entries[entries.length - 1]
        const cached = binding && typeof binding === 'object' ? eventSignalsCache.get(binding) : undefined
        if (cached && cached.len === entries.length && cached.first === first && cached.last === last) {
          return cached.signals
        }
        let state
        if (cached && entries.length > cached.len && entries[0] === cached.first && entries[cached.len - 1] === cached.last) {
          state = cached.state
          applyEventEntries(state, entries, cached.len)
        } else {
          const floor = Math.max(0, entries.length - 1200)
          let startIdx = floor
          for (let i = entries.length - 1; i >= floor; i--) {
            if (entries[i]?.event?.type === 'turn/start') {
              startIdx = i
              break
            }
          }
          state = createEventSignalState()
          applyEventEntries(state, entries, startIdx)
        }
        const signals = finalizeEventSignals(state)
        if (binding && typeof binding === 'object') {
          eventSignalsCache.set(binding, { len: entries.length, first, last, state, signals })
        }
        return signals
      }

      const getSessionOrbMode = (sessionId) => {
        if (!sessionId) return null
        const statusMap = readStatusMap()
        const status = statusMap instanceof Map ? statusMap.get(sessionId) : statusMap?.[sessionId]
        const list = readSessionList()
        const item = list?.byId?.[sessionId]
        if (item?.blank === true) {
          wasRunning.delete(sessionId)
          completedSessions.delete(sessionId)
          return null
        }

        const pendingInteraction = status?.pendingInteraction ?? null
        const isRunning = Boolean(status?.running === true || item?.running === true)
        if (isRunning) {
          wasRunning.add(sessionId)
          completedSessions.delete(sessionId)
        } else if (!pendingInteraction?.kind && wasRunning.has(sessionId)) {
          wasRunning.delete(sessionId)
          completedSessions.add(sessionId)
        }

        const binding = (isRunning || pendingInteraction?.kind || sessionId === getMainSessionId())
          ? ensureBinding(sessionId)
          : null

        if (!pendingInteraction?.kind && !isRunning) {
          const { hasTurnEnd, turnFailed } = readEventSignals(binding)
          const failed = Boolean(status?.completionFailed === true || turnFailed)
          const completed = Boolean(status?.completionUnread === true || completedSessions.has(sessionId) || hasTurnEnd)
          if (!completed && !failed) {
            const stale = bindingWatchers.get(sessionId)
            if (stale && sessionId !== getMainSessionId()) {
              stale.dispose()
              bindingWatchers.delete(sessionId)
            }
          }
          return resolveDshOrbMode({
            running: false,
            pendingInteraction: null,
            completed,
            failed,
          })
        }

        const snap = binding?.session?.getSnapshot?.()
        const eventSignals = readEventSignals(binding)
        const runningCalls = Array.isArray(snap?.runningCalls) && snap.runningCalls.length > 0
          ? [...snap.runningCalls, ...eventSignals.runningCalls]
          : eventSignals.runningCalls
        return resolveDshOrbMode({
          running: isRunning,
          pendingInteraction,
          runningCalls,
          partialBlocks: snap?.partial?.blocks,
          retrying: eventSignals.retrying,
          awaitingModel: eventSignals.awaitingModel,
          streamingKind: eventSignals.streamingKind,
          streamingToolName: eventSignals.streamingToolName,
        })
      }

      const getMainSessionId = () => {
        const list = readSessionList()
        const byId = list?.byId
        if (!byId || typeof byId !== 'object') return undefined
        for (const candidate of Object.values(byId)) {
          if ((candidate?.retainedBy?.mainView ?? 0) > 0) return candidate.id
        }
        return undefined
      }

      const hasAnyActiveSession = () => {
        const statusMap = readStatusMap()
        if (statusMap instanceof Map) {
          for (const v of statusMap.values()) {
            if (v?.running === true || v?.pendingInteraction?.kind) return true
          }
        } else if (statusMap && typeof statusMap === 'object') {
          for (const v of Object.values(statusMap)) {
            if (v?.running === true || v?.pendingInteraction?.kind) return true
          }
        }
        const list = readSessionList()
        const byId = list?.byId
        if (byId && typeof byId === 'object') {
          for (const item of Object.values(byId)) {
            if (item?.running === true) return true
          }
        }
        return false
      }

      const bind = () => {
        for (const fn of unsubs) { try { fn() } catch {} }
        unsubs = []
        wasRunning.clear()
        completedSessions.clear()
        for (const w of bindingWatchers.values()) w.dispose()
        bindingWatchers.clear()

        const statusSvc = safeGet('uiSession.sessionStatus')
        if (typeof statusSvc?.subscribe === 'function') {
          unsubs.push(statusSvc.subscribe(() => onChange('status')))
        }
        const sessions = safeGet('sessions')
        const listSub = sessions?.list?.subscribe ?? sessions?.subscribe
        if (typeof listSub === 'function') {
          unsubs.push(listSub.call(sessions?.list ?? sessions, () => onChange('status')))
        }
      }

      bind()
      const disposeReset = typeof ctx.on === 'function' ? ctx.on('connection/reset', () => {
        bind()
        onChange('status')
      }) : null

      const pruneWatchers = (keepIds) => {
        const keep = keepIds instanceof Set ? keepIds : new Set()
        for (const [id, watcher] of [...bindingWatchers.entries()]) {
          if (keep.has(id)) continue
          if (getSessionBeamState(id) !== null) continue
          watcher.dispose()
          bindingWatchers.delete(id)
        }
        const list = readSessionList()
        const byId = list?.byId && typeof list.byId === 'object' ? list.byId : null
        for (const id of [...completedSessions]) {
          if (keep.has(id)) continue
          if (byId && Object.hasOwn(byId, id)) continue
          completedSessions.delete(id)
        }
      }

      return {
        getSessionBeamState,
        getSessionOrbMode,
        getMainSessionId,
        hasAnyActiveSession,
        pruneWatchers,
        dispose() {
          disposeReset?.()
          wasRunning.clear()
          completedSessions.clear()
          for (const w of bindingWatchers.values()) w.dispose()
          bindingWatchers.clear()
          for (const fn of unsubs) { try { fn() } catch {} }
          unsubs = []
        },
      }
    }

    function createOrbModeSmoother({
      minDwellMs = 650,
      returnToSolvingDelayMs = 180,
      now = () => (typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now()),
    } = {}) {
      const CONCRETE_MODES = new Set(['searching', 'working', 'composing', 'connecting'])
      const IMMEDIATE_MODES = new Set([null, 'breathing', 'complete', 'error'])

      let committed = null
      let committedAt = 0
      let pendingMode = null
      let pendingReadyAt = 0

      return {
        evaluate(rawMode) {
          const ts = now()
          const next = rawMode ?? null
          if (next === committed) {
            pendingMode = null
            pendingReadyAt = 0
            return { mode: committed, nextCheckMs: 0 }
          }

          const immediate = (
            IMMEDIATE_MODES.has(next) ||
            IMMEDIATE_MODES.has(committed) ||
            (committed === 'solving' && CONCRETE_MODES.has(next))
          )

          if (immediate) {
            committed = next
            committedAt = ts
            pendingMode = null
            pendingReadyAt = 0
            return { mode: committed, nextCheckMs: 0 }
          }

          const dwellUntil = committedAt + minDwellMs
          const needGapDebounce = CONCRETE_MODES.has(committed) && next === 'solving'
          if (next !== pendingMode) {
            pendingMode = next
            const gapUntil = needGapDebounce ? ts + returnToSolvingDelayMs : ts
            pendingReadyAt = Math.max(dwellUntil, gapUntil)
          }

          if (ts >= pendingReadyAt) {
            committed = pendingMode
            committedAt = ts
            pendingMode = null
            pendingReadyAt = 0
            return { mode: committed, nextCheckMs: 0 }
          }

          return { mode: committed, nextCheckMs: Math.max(1, Math.ceil(pendingReadyAt - ts)) }
        },
        reset() {
          committed = null
          committedAt = 0
          pendingMode = null
          pendingReadyAt = 0
        },
      }
    }

    function createRuntimeEngine(ctx, store) {
      const composerHosts = new Map()
      const composerOrbs = new Map()
      const orbSmoothers = new Map()
      let headerOrb = null
      let statusLineOrb = null
      let syncRaf = 0
      let throttleTimer = 0
      let dwellTimer = 0
      let lastSyncAt = 0
      let disposed = false

      const sessionObs = createSessionObserver(ctx, (kind) => {
        if (kind === 'status') scheduleImmediateSync()
        else scheduleThrottledSync()
      })

      const clearHeaderOrb = () => {
        if (!headerOrb) return
        headerOrb.ctrl.dispose()
        if (headerOrb.pill.isConnected) headerOrb.pill.remove()
        headerOrb = null
      }

      const clearStatusLineOrb = () => {
        if (!statusLineOrb) return
        statusLineOrb.ctrl.dispose()
        if (statusLineOrb.slot.isConnected) statusLineOrb.slot.remove()
        if (statusLineOrb.row?.isConnected) statusLineOrb.row.removeAttribute(STATUS_ORB_ACTIVE_ATTR)
        statusLineOrb = null
      }

      const disposeComposerOrb = (card) => {
        const entry = composerOrbs.get(card)
        if (entry) {
          entry.ro?.disconnect()
          entry.ctrl.dispose()
          if (entry.layer.isConnected) entry.layer.remove()
          composerOrbs.delete(card)
        }
        if (card?.isConnected) card.removeAttribute(COMPOSER_ORB_ACTIVE_ATTR)
      }

      const smoothSessionOrbMode = (key, rawMode, scheduleDwell) => {
        let smoother = orbSmoothers.get(key)
        if (!smoother) {
          smoother = createOrbModeSmoother()
          orbSmoothers.set(key, smoother)
        }
        const { mode, nextCheckMs } = smoother.evaluate(rawMode)
        if (nextCheckMs > 0) scheduleDwell(nextCheckMs)
        return mode
      }

      const syncRootAttributes = (settings) => {
        const docEl = document.documentElement
        if (!docEl) return
        const resolvedSidebarPalette = settings.sidebarPalette === 'sync'
          ? settings.composerPalette
          : settings.sidebarPalette
        if (docEl.getAttribute('data-dpg-sb-style') !== settings.sidebarStyle) {
          docEl.setAttribute('data-dpg-sb-style', settings.sidebarStyle)
        }
        if (docEl.getAttribute('data-dpg-sb-palette') !== resolvedSidebarPalette) {
          docEl.setAttribute('data-dpg-sb-palette', resolvedSidebarPalette)
        }
        const speedStr = String(settings.sidebarSpeed)
        if (docEl.style.getPropertyValue('--dpg-sb-speed') !== speedStr) {
          docEl.style.setProperty('--dpg-sb-speed', speedStr)
        }
      }

      const queryComposerSurfaceCards = () => {
        const surfaceCards = new Map()
        for (const card of document.querySelectorAll('[data-composer-card]')) {
          surfaceCards.set(card, { isTakeover: false })
        }
        for (const wrap of document.querySelectorAll('[data-approval-key]')) {
          const card = wrap.firstElementChild || wrap.children?.[0]
          if (card) surfaceCards.set(card, { isTakeover: true })
        }
        for (const wrap of document.querySelectorAll('[data-question-key]')) {
          const card = wrap.firstElementChild || wrap.children?.[0]
          if (card) surfaceCards.set(card, { isTakeover: true })
        }
        return surfaceCards
      }

      const syncNow = () => {
        syncRaf = 0
        if (throttleTimer) { clearTimeout(throttleTimer); throttleTimer = 0 }
        if (disposed) return
        lastSyncAt = Date.now()
        const { settings } = store.getSnapshot()
        syncRootAttributes(settings)

        let nextDwellDelay = 0
        const recordDwell = (ms) => {
          if (ms > 0 && (!nextDwellDelay || ms < nextDwellDelay)) nextDwellDelay = ms
        }

        const anyActive = sessionObs.hasAnyActiveSession()
        const mainId = sessionObs.getMainSessionId()
        const showOrbGlobal = Boolean(settings.enabled && settings.orbEnabled)
        const isComposerOrbPlace = settings.orbPlacement === 'composer-center' || settings.orbPlacement === 'composer-left'

        const sessionOrbModes = new Map()
        const getSmoothedOrbMode = (sessionId) => {
          const key = sessionId || '__main__'
          if (sessionOrbModes.has(key)) return sessionOrbModes.get(key)
          const rawOrbMode = sessionObs.getSessionOrbMode(sessionId)
          const smoothed = smoothSessionOrbMode(key, rawOrbMode, recordDwell)
          sessionOrbModes.set(key, smoothed)
          return smoothed
        }

        // 1. Sync composer cards + pending takeover cards (border beam + optional composer-background orb)
        const surfaceCards = queryComposerSurfaceCards()
        const cards = new Set(surfaceCards.keys())
        const keepSessionIds = new Set()
        if (mainId) keepSessionIds.add(mainId)
        for (const [el, ctrl] of composerHosts.entries()) {
          if (!cards.has(el) || !el.isConnected) {
            ctrl.dispose()
            composerHosts.delete(el)
          }
        }
        for (const el of [...composerOrbs.keys()]) {
          if (!cards.has(el) || !el.isConnected) disposeComposerOrb(el)
        }

        let activeOrbMode = null
        for (const [card, { isTakeover }] of surfaceCards.entries()) {
          let ctrl = composerHosts.get(card)
          if (!ctrl) {
            ctrl = attachComposerBeam(card)
            composerHosts.set(card, ctrl)
          }
          const sessionId = card.closest?.('[data-conversation-session]')?.dataset?.conversationSession || mainId
          if (sessionId) keepSessionIds.add(sessionId)
          const sessionState = sessionObs.getSessionBeamState(sessionId) || (isTakeover ? 'waiting' : null)
          const active = Boolean(
            settings.enabled &&
            settings.composerBeam &&
            (sessionState !== null || settings.alwaysPreview),
          )
          const paletteKey = sessionState === 'waiting' ? 'waiting' : settings.composerPalette
          ctrl.update({
            active,
            paletteKey,
            speedScale: settings.composerSpeed,
            thicknessScale: settings.composerThickness,
          })

          const smoothedOrbMode = getSmoothedOrbMode(sessionId)
          const effectiveOrbMode = smoothedOrbMode || (isTakeover ? 'breathing' : (settings.alwaysPreview ? 'solving' : null))
          if (effectiveOrbMode && !activeOrbMode) activeOrbMode = effectiveOrbMode
          const composerOrbMode = effectiveOrbMode === 'breathing' ? null : effectiveOrbMode

          if (showOrbGlobal && isComposerOrbPlace && !isTakeover) {
            let entry = composerOrbs.get(card)
            if (!entry && composerOrbMode) {
              const layer = document.createElement('div')
              layer.className = 'dpg-composer-orb-layer'
              layer.setAttribute(ORB_UI_ATTR, 'true')
              layer.setAttribute('aria-hidden', 'true')
              const glass = card.querySelector?.(':scope > [data-dcu-glass-composer-surface]')
              if (glass && glass.parentElement === card) {
                card.insertBefore(layer, glass.nextSibling)
              } else {
                card.insertBefore(layer, card.firstChild)
              }
              const newEntry = {
                layer,
                ctrl: attachStatusOrb(layer),
                cardHeight: card.getBoundingClientRect?.().height || 84,
                lastMode: composerOrbMode,
                ro: null,
              }
              if (typeof ResizeObserver === 'function') {
                newEntry.ro = new ResizeObserver((entries) => {
                  const h = entries[entries.length - 1]?.contentRect?.height
                  if (h && h > 0) {
                    newEntry.cardHeight = h
                    scheduleImmediateSync()
                  }
                })
                newEntry.ro.observe(card)
              }
              entry = newEntry
              composerOrbs.set(card, entry)
            }
            if (entry) {
              const orbPx = Math.min(settings.orbSize, Math.max(44, Math.floor(entry.cardHeight * 0.96)))
              if (composerOrbMode) {
                if (card.getAttribute(COMPOSER_ORB_ACTIVE_ATTR) !== 'true') card.setAttribute(COMPOSER_ORB_ACTIVE_ATTR, 'true')
                if (entry.layer.getAttribute('data-placement') !== settings.orbPlacement) entry.layer.setAttribute('data-placement', settings.orbPlacement)
                const opacityStr = String(settings.orbOpacity)
                if (entry.layer.style.opacity !== opacityStr) entry.layer.style.opacity = opacityStr
                entry.lastMode = composerOrbMode
                entry.ctrl.update({ active: true, mode: composerOrbMode, size: orbPx })
              } else {
                if (card.hasAttribute?.(COMPOSER_ORB_ACTIVE_ATTR)) card.removeAttribute(COMPOSER_ORB_ACTIVE_ATTR)
                entry.ctrl.update({ active: false, mode: entry.lastMode || 'solving', size: orbPx })
              }
            }
          } else {
            disposeComposerOrb(card)
          }
        }

        if (!activeOrbMode && mainId) {
          activeOrbMode = getSmoothedOrbMode(mainId) || (settings.alwaysPreview ? 'solving' : null)
        } else if (!activeOrbMode && settings.alwaysPreview) {
          activeOrbMode = 'solving'
        }

        // 2. Sync header orb placement (frameless left-aligned orb before breadcrumbs/title, session pages only)
        const headerActions = document.querySelector?.('[data-slot="conversation.session.header.actions"]')
        const headerBar = headerActions?.closest?.('header[data-window-drag]') || null
        const crumbsNav = headerBar?.querySelector?.('nav') || null
        const headerEl = crumbsNav?.parentElement || headerActions?.parentElement || null
        if (showOrbGlobal && settings.orbPlacement === 'header' && activeOrbMode && headerEl) {
          if (!headerOrb || !headerOrb.pill.isConnected || headerOrb.host !== headerEl) {
            clearHeaderOrb()
            const pill = document.createElement('div')
            pill.className = 'dpg-header-orb-pill'
            pill.setAttribute(ORB_UI_ATTR, 'true')
            const orbCtrl = attachStatusOrb(pill)
            if (crumbsNav && crumbsNav.parentElement === headerEl) {
              headerEl.insertBefore(pill, crumbsNav)
            } else {
              headerEl.insertBefore(pill, headerEl.firstChild)
            }
            headerOrb = { host: headerEl, pill, ctrl: orbCtrl }
          }
          const tip = orbModeLabel(activeOrbMode, dict())
          if (headerOrb.pill.title !== tip) headerOrb.pill.title = tip
          headerOrb.ctrl.update({ active: true, mode: activeOrbMode, size: 34 })
        } else {
          clearHeaderOrb()
        }

        // 3. Sync status-line orb placement ([data-chat-running])
        const runningRow = document.querySelector?.('[data-chat-running]')
        const runningContent = runningRow?.querySelector?.('[class*="runningContent"]') || runningRow
        const showStatusLineOrb = Boolean(
          showOrbGlobal &&
          settings.orbPlacement === 'status-line' &&
          activeOrbMode &&
          activeOrbMode !== 'complete' &&
          activeOrbMode !== 'error' &&
          runningRow &&
          !runningRow.hasAttribute?.('hidden') &&
          runningContent,
        )
        if (showStatusLineOrb) {
          if (!statusLineOrb || !statusLineOrb.slot.isConnected || statusLineOrb.content !== runningContent) {
            clearStatusLineOrb()
            const slot = document.createElement('span')
            slot.className = 'dpg-status-orb-slot'
            slot.setAttribute(ORB_UI_ATTR, 'true')
            slot.setAttribute('aria-hidden', 'true')
            const orbCtrl = attachStatusOrb(slot)
            runningContent.insertBefore(slot, runningContent.firstChild)
            statusLineOrb = { row: runningRow, content: runningContent, slot, ctrl: orbCtrl }
          }
          runningRow.setAttribute(STATUS_ORB_ACTIVE_ATTR, 'true')
          statusLineOrb.ctrl.update({ active: true, mode: activeOrbMode, size: 20 })
        } else {
          clearStatusLineOrb()
        }

        // 4. Sync sidebar session rows
        const rows = [...document.querySelectorAll('[data-row-key^="session:"]')]
        const previewRow = (
          settings.enabled &&
          settings.sidebarBeam &&
          settings.alwaysPreview &&
          !anyActive &&
          rows.length > 0
        )
          ? (rows.find((r) => r.getAttribute('aria-selected') === 'true') || rows[0])
          : null

        for (const row of rows) {
          const rawKey = row.getAttribute('data-row-key') || ''
          const sessionId = rawKey.slice('session:'.length)
          const realState = sessionObs.getSessionBeamState(sessionId)
          const effectiveState = realState || (row === previewRow ? 'running' : null)
          if (settings.enabled && settings.sidebarBeam && effectiveState !== null) {
            applySidebarRow(row, effectiveState)
          } else {
            clearSidebarRow(row)
          }
        }

        sessionObs.pruneWatchers(keepSessionIds)
        for (const key of [...orbSmoothers.keys()]) {
          if (key === '__main__' || keepSessionIds.has(key)) continue
          if (sessionObs.getSessionBeamState(key) !== null) continue
          orbSmoothers.delete(key)
        }

        if (dwellTimer) { clearTimeout(dwellTimer); dwellTimer = 0 }
        if (nextDwellDelay > 0 && !disposed) {
          dwellTimer = setTimeout(() => {
            dwellTimer = 0
            scheduleImmediateSync()
          }, nextDwellDelay + 4)
        }
      }

      const scheduleImmediateSync = () => {
        if (disposed) return
        if (throttleTimer) { clearTimeout(throttleTimer); throttleTimer = 0 }
        if (!syncRaf) syncRaf = requestAnimationFrame(syncNow)
      }

      const scheduleThrottledSync = () => {
        if (disposed || syncRaf) return
        const elapsed = Date.now() - lastSyncAt
        if (elapsed >= 120) {
          scheduleImmediateSync()
          return
        }
        if (!throttleTimer) {
          throttleTimer = setTimeout(() => {
            throttleTimer = 0
            scheduleImmediateSync()
          }, 120 - elapsed)
        }
      }

      const isOwnMutationNode = (node) => {
        if (!(node instanceof Element)) return false
        return (
          node.classList?.contains('dpg-beam-canvas') ||
          node.classList?.contains('dpg-beam-fallback-svg') ||
          node.hasAttribute?.(SB_LAYER_ATTR) ||
          node.hasAttribute?.(ORB_UI_ATTR) ||
          Boolean(node.closest?.(`[${SB_LAYER_ATTR}="true"]`)) ||
          Boolean(node.closest?.(`[${ORB_UI_ATTR}="true"]`))
        )
      }

      const isTakeoverOrComposerNode = (node) => {
        if (!(node instanceof Element)) return false
        return (
          node.hasAttribute?.('data-approval-key') ||
          node.hasAttribute?.('data-question-key') ||
          node.hasAttribute?.('data-composer-card') ||
          node.hasAttribute?.('data-composer-seat') ||
          Boolean(node.querySelector?.('[data-approval-key], [data-question-key], [data-composer-card]'))
        )
      }

      const isDirectSurfaceNode = (node) => {
        if (!(node instanceof Element)) return false
        return (
          node.hasAttribute?.('data-chat-running') ||
          node.hasAttribute?.('data-approval-key') ||
          node.hasAttribute?.('data-question-key') ||
          node.hasAttribute?.('data-composer-card')
        )
      }

      const mo = typeof MutationObserver === 'function' && document.body
        ? new MutationObserver((records) => {
          let needsImmediate = false
          let needsThrottled = false
          for (const rec of records) {
            if (isOwnMutationNode(rec.target)) continue
            const targetEl = rec.target instanceof Element ? rec.target : null
            const inSeat = Boolean(targetEl?.closest?.('[data-composer-seat]'))
            const inScroll = !inSeat && Boolean(targetEl?.closest?.('[data-conversation-scroll]'))
            if (rec.type === 'childList') {
              const changed = [...rec.addedNodes, ...rec.removedNodes]
              if (changed.length > 0 && changed.every(isOwnMutationNode)) continue
              if (inScroll) {
                // Skip subtree querySelector scans during high-frequency streaming inside the chat scroll view.
                if (changed.some(isDirectSurfaceNode)) needsImmediate = true
                continue
              }
              if (inSeat || changed.some(isTakeoverOrComposerNode)) needsImmediate = true
              else needsThrottled = true
            } else {
              const surfaceAttr = rec.attributeName === 'data-approval-key' || rec.attributeName === 'data-question-key' || rec.attributeName === 'data-composer-card'
              if (inScroll && rec.attributeName !== 'data-chat-running' && !surfaceAttr) {
                continue
              }
              if (surfaceAttr) needsImmediate = true
              else needsThrottled = true
            }
          }
          if (needsImmediate) scheduleImmediateSync()
          else if (needsThrottled) scheduleThrottledSync()
        })
        : null
      if (mo && document.body) {
        mo.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['data-composer-card', 'data-approval-key', 'data-question-key', 'data-row-key', 'data-conversation-session', 'data-chat-running', 'aria-selected', 'data-ds-dark-theme'],
        })
      }

      const unsubStore = store.subscribe(scheduleImmediateSync)
      syncNow()

      return {
        syncNow,
        dispose() {
          disposed = true
          if (syncRaf) { cancelAnimationFrame(syncRaf); syncRaf = 0 }
          if (throttleTimer) { clearTimeout(throttleTimer); throttleTimer = 0 }
            if (dwellTimer) { clearTimeout(dwellTimer); dwellTimer = 0 }
          mo?.disconnect()
          unsubStore()
          sessionObs.dispose()
          orbSmoothers.clear()
          for (const ctrl of composerHosts.values()) ctrl.dispose()
          composerHosts.clear()
          for (const el of [...composerOrbs.keys()]) disposeComposerOrb(el)
          clearHeaderOrb()
          clearStatusLineOrb()
          for (const row of document.querySelectorAll(`[${SB_RUNNING_ATTR}="true"]`)) {
            clearSidebarRow(row)
          }
          const docEl = document.documentElement
          if (docEl) {
            docEl.removeAttribute('data-dpg-sb-style')
            docEl.removeAttribute('data-dpg-sb-palette')
            docEl.style.removeProperty('--dpg-sb-speed')
          }
        },
      }
    }

    function LiveMiniPreview({ settings, t }) {
      const composerRef = React.useRef(null)
      const orbLayerRef = React.useRef(null)
      const beamCtrlRef = React.useRef(null)
      const orbCtrlRef = React.useRef(null)
      const runRowRef = React.useRef(null)
      const waitRowRef = React.useRef(null)
      const [previewMode, setPreviewMode] = typeof React.useState === 'function'
        ? React.useState('solving')
        : ['solving', () => {}]

      React.useEffect(() => {
        const el = composerRef.current
        const orbEl = orbLayerRef.current
        if (!el) return
        const ctrl = attachComposerBeam(el)
        beamCtrlRef.current = ctrl
        if (orbEl) orbCtrlRef.current = attachStatusOrb(orbEl)
        return () => {
          ctrl.dispose()
          beamCtrlRef.current = null
          orbCtrlRef.current?.dispose()
          orbCtrlRef.current = null
        }
      }, [])

      React.useEffect(() => {
        beamCtrlRef.current?.update({
          active: settings.enabled && settings.composerBeam,
          paletteKey: settings.composerPalette,
          speedScale: settings.composerSpeed,
          thicknessScale: settings.composerThickness,
        })
        const showOrb = settings.enabled && settings.orbEnabled
        if (orbLayerRef.current) {
          orbLayerRef.current.setAttribute('data-placement', settings.orbPlacement === 'composer-left' ? 'composer-left' : 'composer-center')
          orbLayerRef.current.style.opacity = showOrb ? String(settings.orbOpacity) : '0'
        }
        orbCtrlRef.current?.update({
          active: showOrb,
          mode: previewMode,
          size: Math.min(62, Math.max(40, Math.round(settings.orbSize * 0.78))),
        })
        const showSb = settings.enabled && settings.sidebarBeam
        if (runRowRef.current) {
          if (showSb) applySidebarRow(runRowRef.current, 'running')
          else clearSidebarRow(runRowRef.current)
        }
        if (waitRowRef.current) {
          if (showSb) applySidebarRow(waitRowRef.current, 'waiting')
          else clearSidebarRow(waitRowRef.current)
        }
      }, [
        settings.enabled,
        settings.composerBeam,
        settings.composerPalette,
        settings.composerSpeed,
        settings.composerThickness,
        settings.sidebarBeam,
        settings.sidebarStyle,
        settings.sidebarPalette,
        settings.sidebarSpeed,
        settings.orbEnabled,
        settings.orbPlacement,
        settings.orbOpacity,
        settings.orbSize,
        previewMode,
      ])

      return h('div', { className: 'dpg-preview-box' }, [
        h('div', { key: 'head', className: 'dpg-preview-head' }, [
          h('span', { key: 'lbl', className: 'dpg-preview-label' }, t.liveBoxLabel),
          h('div', { key: 'modes', className: 'dpg-preview-mode-pills' }, ORB_MODES.map((m) =>
            h('button', {
              key: m,
              type: 'button',
              className: 'dpg-preview-mode-btn',
              'data-active': String(previewMode === m),
              onClick: () => setPreviewMode(m),
            }, orbModeLabel(m, t)),
          )),
        ]),
        h('div', { key: 'grid', className: 'dpg-preview-grid' }, [
          h('div', { key: 'comp', ref: composerRef, className: 'dpg-preview-composer' }, [
            h('div', { key: 'orb', ref: orbLayerRef, className: 'dpg-composer-orb-layer', [ORB_UI_ATTR]: 'true', 'aria-hidden': true }),
            h('span', { key: 'ph' }, t.liveComposerText),
            h('div', { key: 'meta', className: 'dpg-preview-composer-meta' }, [
              h('span', { key: 'm1' }, '+ DeepSeek'),
              h('span', { key: 'm2' }, '• 236 tok/s'),
            ]),
          ]),
          h('div', { key: 'sb', className: 'dpg-preview-sb-col' }, [
            h('div', { key: 'r1', ref: runRowRef, className: 'dpg-preview-sb-row' }, [
              h('span', { key: 't1', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, t.liveSessionRunning),
              h('span', { key: 's1', className: 'dpg-preview-sb-tag' }, t.liveSessionSteps),
            ]),
            h('div', { key: 'r2', ref: waitRowRef, className: 'dpg-preview-sb-row' }, [
              h('span', { key: 't2', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, t.liveSessionWaiting),
              h('span', { key: 's2', className: 'dpg-preview-sb-tag' }, t.liveSessionApproval),
            ]),
          ]),
        ]),
      ])
    }

    function SwitchRow({ title, desc, checked, onToggle, t }) {
      return h('div', { className: 'dpg-row' }, [
        h('div', { key: 'info', className: 'dpg-info' }, [
          h('div', { key: 'nr', className: 'dpg-name-row' }, [
            h('span', { key: 'name', className: 'dpg-name' }, title),
            h('span', { key: 'badge', className: 'dpg-badge', 'data-on': String(checked) }, checked ? t.on : t.off),
          ]),
          h('span', { key: 'desc', className: 'dpg-desc' }, desc),
        ]),
        h('button', {
          key: 'sw',
          type: 'button',
          role: 'switch',
          className: 'dpg-switch',
          'aria-checked': String(checked),
          'aria-label': title,
          onClick: onToggle,
        }, h('span', { className: 'dpg-thumb' })),
      ])
    }

    function SwatchDot({ paletteKey }) {
      const colors = PALETTE_SWATCHES[paletteKey]
      if (!colors) return null
      return h('span', {
        className: 'dpg-swatch',
        style: { background: `linear-gradient(135deg, ${colors.join(', ')})` },
      })
    }

    function createSettingsSection(store) {
      return function PowertoolsGlowSettings() {
        const snapshot = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
        const s = snapshot.settings
        const t = dict()

        const paletteLabels = {
          sync: t.paletteSync,
          gemini: t.paletteGemini,
          aurora: t.paletteAurora,
          colorful: t.paletteColorful,
          neon: t.paletteNeon,
          accent: t.paletteAccent,
        }

        const styleLabels = {
          'pulse-inner': t.stylePulseInner,
          'pulse-outside': t.stylePulseOutside,
          sweep: t.styleSweep,
        }

        const placementLabels = {
          'composer-center': t.orbPlaceComposerCenter,
          'composer-left': t.orbPlaceComposerLeft,
          header: t.orbPlaceHeader,
          'status-line': t.orbPlaceStatusLine,
        }

        return h('div', { className: 'dpg-panel' }, [
          h('div', { key: 'hdr', className: 'dpg-header' }, [
            h('div', { key: 'ht', className: 'dpg-header-text' }, [
              h('h3', { key: 'title', className: 'dpg-title' }, t.settingsTitle),
              h('p', { key: 'sub', className: 'dpg-subtitle' }, t.settingsSubtitle),
            ]),
            h('button', {
              key: 'reset',
              type: 'button',
              className: 'dpg-reset-btn',
              onClick: () => void store.reset(),
            }, t.resetDefaults),
          ]),

          h(LiveMiniPreview, { key: 'preview', settings: s, t }),

          h('div', { key: 'global', className: 'dpg-card' }, [
            h(SwitchRow, {
              key: 'en',
              title: t.enabledTitle,
              desc: t.enabledDesc,
              checked: s.enabled,
              onToggle: () => void store.update({ enabled: !s.enabled }),
              t,
            }),
            h('div', { key: 'div', className: 'dpg-control-group' }, [
              h(SwitchRow, {
                key: 'ap',
                title: t.previewTitle,
                desc: t.previewDesc,
                checked: s.alwaysPreview,
                onToggle: () => void store.update({ alwaysPreview: !s.alwaysPreview }),
                t,
              }),
            ]),
          ]),

          h('div', { key: 'comp-sec', className: 'dpg-section' }, [
            h('span', { key: 'lbl', className: 'dpg-section-title' }, t.composerSection),
            h('div', { key: 'card', className: 'dpg-card' }, [
              h(SwitchRow, {
                key: 'cb',
                title: t.composerTitle,
                desc: t.composerDesc,
                checked: s.composerBeam,
                onToggle: () => void store.update({ composerBeam: !s.composerBeam }),
                t,
              }),
              h('div', { key: 'pal', className: 'dpg-control-group' }, [
                h('span', { key: 'pl', className: 'dpg-control-label' }, t.paletteLabel),
                h('div', { key: 'pc', className: 'dpg-chips' }, COMPOSER_PALETTES.map((key) =>
                  h('button', {
                    key,
                    type: 'button',
                    className: 'dpg-chip',
                    'data-active': String(s.composerPalette === key),
                    onClick: () => void store.update({ composerPalette: key }),
                  }, [
                    h(SwatchDot, { key: 'dot', paletteKey: key }),
                    h('span', { key: 'txt' }, paletteLabels[key]),
                  ]),
                )),
              ]),
              h('div', { key: 'spd', className: 'dpg-control-group' }, [
                h('div', { key: 'sl', className: 'dpg-control-label' }, [
                  h('span', { key: 'l' }, t.speedLabel),
                  h('span', { key: 'v', className: 'dpg-slider-val' }, `${s.composerSpeed.toFixed(2)}x`),
                ]),
                h('div', { key: 'sr', className: 'dpg-slider-row' }, [
                  h('input', {
                    key: 'in',
                    type: 'range',
                    className: 'dpg-slider',
                    min: 0.25,
                    max: 2,
                    step: 0.05,
                    value: s.composerSpeed,
                    onChange: (e) => void store.update({ composerSpeed: Number(e.target.value) }, { debounceMs: 250 }),
                  }),
                ]),
              ]),
              h('div', { key: 'thk', className: 'dpg-control-group' }, [
                h('div', { key: 'tl', className: 'dpg-control-label' }, [
                  h('span', { key: 'l' }, t.thicknessLabel),
                  h('span', { key: 'v', className: 'dpg-slider-val' }, `${s.composerThickness.toFixed(2)}x`),
                ]),
                h('div', { key: 'tr', className: 'dpg-slider-row' }, [
                  h('input', {
                    key: 'in',
                    type: 'range',
                    className: 'dpg-slider',
                    min: 0.25,
                    max: 2,
                    step: 0.05,
                    value: s.composerThickness,
                    onChange: (e) => void store.update({ composerThickness: Number(e.target.value) }, { debounceMs: 250 }),
                  }),
                ]),
              ]),
            ]),
          ]),

          h('div', { key: 'sb-sec', className: 'dpg-section' }, [
            h('span', { key: 'lbl', className: 'dpg-section-title' }, t.sidebarSection),
            h('div', { key: 'card', className: 'dpg-card' }, [
              h(SwitchRow, {
                key: 'sb',
                title: t.sidebarTitle,
                desc: t.sidebarDesc,
                checked: s.sidebarBeam,
                onToggle: () => void store.update({ sidebarBeam: !s.sidebarBeam }),
                t,
              }),
              h('div', { key: 'sty', className: 'dpg-control-group' }, [
                h('span', { key: 'sl', className: 'dpg-control-label' }, t.styleLabel),
                h('div', { key: 'sc', className: 'dpg-chips' }, SIDEBAR_STYLES.map((key) =>
                  h('button', {
                    key,
                    type: 'button',
                    className: 'dpg-chip',
                    'data-active': String(s.sidebarStyle === key),
                    onClick: () => void store.update({ sidebarStyle: key }),
                  }, styleLabels[key]),
                )),
              ]),
              h('div', { key: 'spal', className: 'dpg-control-group' }, [
                h('span', { key: 'spl', className: 'dpg-control-label' }, t.paletteLabel),
                h('div', { key: 'spc', className: 'dpg-chips' }, SIDEBAR_PALETTES.map((key) =>
                  h('button', {
                    key,
                    type: 'button',
                    className: 'dpg-chip',
                    'data-active': String(s.sidebarPalette === key),
                    onClick: () => void store.update({ sidebarPalette: key }),
                  }, [
                    key !== 'sync' && h(SwatchDot, { key: 'dot', paletteKey: key }),
                    h('span', { key: 'txt' }, paletteLabels[key]),
                  ]),
                )),
              ]),
              h('div', { key: 'sspd', className: 'dpg-control-group' }, [
                h('div', { key: 'ssl', className: 'dpg-control-label' }, [
                  h('span', { key: 'l' }, t.speedLabel),
                  h('span', { key: 'v', className: 'dpg-slider-val' }, `${s.sidebarSpeed.toFixed(2)}x`),
                ]),
                h('div', { key: 'ssr', className: 'dpg-slider-row' }, [
                  h('input', {
                    key: 'in',
                    type: 'range',
                    className: 'dpg-slider',
                    min: 0.25,
                    max: 2,
                    step: 0.05,
                    value: s.sidebarSpeed,
                    onChange: (e) => void store.update({ sidebarSpeed: Number(e.target.value) }, { debounceMs: 250 }),
                  }),
                ]),
              ]),
            ]),
          ]),

          h('div', { key: 'orb-sec', className: 'dpg-section' }, [
            h('span', { key: 'lbl', className: 'dpg-section-title' }, t.orbSection),
            h('div', { key: 'card', className: 'dpg-card' }, [
              h(SwitchRow, {
                key: 'ob',
                title: t.orbTitle,
                desc: t.orbDesc,
                checked: s.orbEnabled,
                onToggle: () => void store.update({ orbEnabled: !s.orbEnabled }),
                t,
              }),
              h('div', { key: 'plc', className: 'dpg-control-group' }, [
                h('span', { key: 'pl', className: 'dpg-control-label' }, t.orbPlacementLabel),
                h('div', { key: 'pc', className: 'dpg-chips' }, ORB_PLACEMENTS.map((key) =>
                  h('button', {
                    key,
                    type: 'button',
                    className: 'dpg-chip',
                    'data-active': String(s.orbPlacement === key),
                    onClick: () => void store.update({ orbPlacement: key }),
                  }, placementLabels[key]),
                )),
              ]),
              h('div', { key: 'opa', className: 'dpg-control-group' }, [
                h('div', { key: 'ol', className: 'dpg-control-label' }, [
                  h('span', { key: 'l' }, t.orbOpacityLabel),
                  h('span', { key: 'v', className: 'dpg-slider-val' }, `${Math.round(s.orbOpacity * 100)}%`),
                ]),
                h('div', { key: 'or', className: 'dpg-slider-row' }, [
                  h('input', {
                    key: 'in',
                    type: 'range',
                    className: 'dpg-slider',
                    'data-unit': '%',
                    min: 0.1,
                    max: 1,
                    step: 0.02,
                    value: s.orbOpacity,
                    onChange: (e) => void store.update({ orbOpacity: Number(e.target.value) }, { debounceMs: 250 }),
                  }),
                ]),
              ]),
              h('div', { key: 'siz', className: 'dpg-control-group' }, [
                h('div', { key: 'zl', className: 'dpg-control-label' }, [
                  h('span', { key: 'l' }, t.orbSizeLabel),
                  h('span', { key: 'v', className: 'dpg-slider-val' }, `${s.orbSize}px`),
                ]),
                h('div', { key: 'zr', className: 'dpg-slider-row' }, [
                  h('input', {
                    key: 'in',
                    type: 'range',
                    className: 'dpg-slider',
                    'data-unit': 'px',
                    min: 48,
                    max: 110,
                    step: 2,
                    value: s.orbSize,
                    onChange: (e) => void store.update({ orbSize: Number(e.target.value) }, { debounceMs: 250 }),
                  }),
                ]),
              ]),
            ]),
          ]),

          snapshot.error && h('div', { key: 'err', className: 'dpg-error' }, snapshot.error),
        ])
      }
    }

    return {
      inject: ['slots'],
      _internals: { extractEventSignals, createEventSignalState, applyEventEntries, finalizeEventSignals, resolveDshOrbMode, createOrbModeSmoother, orbParticleTarget, drawMorphOrb, attachStatusOrb, ORB_SEEDS, ORB_CONN_EDGES, ORB_CONN_PULSE_EDGES },
      apply(ctx) {
        const store = createStore(ctx)
        const disposeStyle = mountStyle(STYLE_ID, buildStylesheet())
        const engine = createRuntimeEngine(ctx, store)

        const disposeSection = ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'dsh-powertools-glow',
          order: 875,
          label: () => dict().settingsTitle,
        }, createSettingsSection(store)))

        void store.syncFromHost()
        const onReset = () => void store.syncFromHost()
        const disposeReset = typeof ctx.on === 'function' ? ctx.on('connection/reset', onReset) : null

        ctx.effect(() => () => {
          disposeReset?.()
          disposeSection()
          engine.dispose()
          disposeStyle()
          store.dispose()
        }, 'dsh-powertools-glow: lifecycle')
      },
    }
  },
})
