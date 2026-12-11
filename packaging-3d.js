import {
    BOX_MODELS,
    MATERIAL_PRESETS,
    DESIGN_PRESETS,
    createPackagingViewport
} from './box-engine.js';

const state = {
    modelId: 'rsc-box',
    dims: { l: 40, w: 32, h: 27 },
    materialKey: 'karton',
    design: 'coklat',
    viewMode: '3d',
    theme: 'terang',
    fold: 0.72,
    autoFold: false,
    autoDirection: 1,
    showCreaseLines: true,
    showLabels: false,
    layers: { dims: true, crease: true, safe: true }
};

const container = document.getElementById('canvas3dContainer');
const viewportPane = document.querySelector('.viewport-pane');
const dielineCanvas = document.getElementById('dielineCanvas');
const loaderOverlay = document.getElementById('loaderOverlay');
const modelGrid = document.getElementById('modelGrid');
const foldSlider = document.getElementById('foldSlider');
const foldPercentBadge = document.getElementById('foldPercentBadge');
const autoFoldBtn = document.getElementById('autoFoldBtn');

const viewport = createPackagingViewport(container);

function applyConfigFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const m = params.get('model');
    const foundModel = BOX_MODELS.find((item) => item.id === m);
    if (foundModel) {
        state.modelId = foundModel.id;
        state.dims = { ...foundModel.defaultDims };
        state.materialKey = foundModel.defaultMaterial;
    }

    const mat = params.get('mat');
    if (mat && MATERIAL_PRESETS[mat]) {
        state.materialKey = mat;
    }

    const des = params.get('design');
    if (des && DESIGN_PRESETS[des]) {
        state.design = des;
    } else {
        const mp = MATERIAL_PRESETS[state.materialKey];
        state.design = mp ? mp.defaultColor : 'coklat';
    }

    const l = Number(params.get('l'));
    const w = Number(params.get('w'));
    const h = Number(params.get('h'));
    if (l >= 3 && l <= 80) state.dims.l = l;
    if (w >= 3 && w <= 80) state.dims.w = w;
    if (h >= 3 && h <= 50) state.dims.h = h;
}

function syncMaterialAvailability(model) {
    const allowed = model.allowedMaterials || ['karton', 'ivory', 'hardbox', 'paper_kraft'];
    if (!allowed.includes(state.materialKey)) {
        state.materialKey = model.defaultMaterial;
    }

    document.querySelectorAll('.material-option').forEach((btn) => {
        const key = btn.dataset.mat;
        const isAllowed = allowed.includes(key);
        btn.disabled = !isAllowed;
        btn.classList.toggle('active', key === state.materialKey);
        const statusEl = btn.querySelector('.mat-status');
        if (statusEl) {
            if (!isAllowed) statusEl.textContent = 'Kurang cocok';
            else if (key === model.defaultMaterial) statusEl.textContent = 'Direkomendasikan';
            else statusEl.textContent = 'Cocok';
        }
    });

    const matPreset = MATERIAL_PRESETS[state.materialKey];
    const hintEl = document.getElementById('materialFitHint');
    if (hintEl && matPreset) {
        hintEl.textContent = `${matPreset.label}: ${matPreset.desc}`;
    }
    document.getElementById('activeMaterialTag').textContent = matPreset.label;
    document.getElementById('recommendedFlute').textContent = matPreset.specLabel;
}

function rebuildSceneModel() {
    const model = BOX_MODELS.find((m) => m.id === state.modelId);
    if (!model) return;

    syncMaterialAvailability(model);
    applyDesignMode();

    viewport.buildBox(state);
    document.getElementById('activeDimensionsTag').textContent = `${state.dims.l} × ${state.dims.w} × ${state.dims.h} cm`;
    renderDielinePreview();
}

function toHexColor(value) {
    return `#${Number(value).toString(16).padStart(6, '0')}`;
}

function buildDielineLayout(modelId, l, w, h) {
    const parts = [];
    const add = (part) => parts.push(part);

    if (modelId === 'rsc-box' || modelId === 'snap-lock') {
        const glue = Math.max(1.8, Math.min(3, l * 0.1));
        const flapH = w * 0.5;
        const x0 = 0;
        const y0 = 0;
        const widths = [w, l, w, l];
        const labels = ['SISI', 'DEPAN', 'SISI', 'BELAKANG'];

        add({ x: x0, y: y0 + flapH, w: glue, h, kind: 'glue' });
        let x = x0 + glue;
        widths.forEach((pw, idx) => {
            add({ x, y: y0, w: pw, h: flapH, kind: 'flap' });
            add({ x, y: y0 + flapH, w: pw, h, kind: 'panel', label: labels[idx] });
            add({ x, y: y0 + flapH + h, w: pw, h: flapH, kind: 'flap' });
            x += pw;
        });

        return {
            width: x,
            height: flapH * 2 + h,
            parts,
            dimMarkers: {
                p: { x: x0 + glue + w, w: l, y: y0 - 1.2 },
                l: { x: x0 + glue, w: w, y: y0 - 1.2 },
                t: { x: x + 1.4, y: y0 + flapH, h }
            }
        };
    }

    if (modelId === 'mailer-box' || modelId === 'dus-nasi' || modelId === 'window-bread-box') {
        const x0 = 0;
        const y0 = 0;
        const side = h;
        const tuck = h * 0.52;
        const centerX = x0 + side;
        let y = y0;

        add({ x: centerX + l * 0.1, y, w: l * 0.8, h: tuck, kind: 'flap' });
        y += tuck;
        const lidY = y;
        add({ x: centerX, y: lidY, w: l, h: w, kind: 'panel', label: 'TUTUP' });
        y += w;
        const backY = y;
        add({ x: centerX, y: backY, w: l, h, kind: 'panel', label: 'BELAKANG' });
        y += h;
        const baseY = y;
        add({ x: centerX, y: baseY, w: l, h: w, kind: 'panel', label: 'ALAS' });
        y += w;
        const frontY = y;
        add({ x: centerX, y: frontY, w: l, h, kind: 'panel', label: 'DEPAN' });
        y += h;
        add({ x: centerX + l * 0.1, y, w: l * 0.8, h: tuck, kind: 'flap' });

        add({ x: x0, y: backY, w: side, h, kind: 'flap' });
        add({ x: centerX + l, y: backY, w: side, h, kind: 'flap' });
        add({ x: x0, y: baseY, w: side, h: w, kind: 'flap' });
        add({ x: centerX + l, y: baseY, w: side, h: w, kind: 'flap' });

        if (modelId === 'window-bread-box') {
            add({
                x: centerX + l * 0.18,
                y: frontY + h * 0.22,
                w: l * 0.64,
                h: h * 0.56,
                kind: 'window'
            });
        }

        const totalW = side * 2 + l;
        const totalH = tuck * 2 + w * 2 + h * 2;
        return {
            width: totalW,
            height: totalH,
            parts,
            dimMarkers: {
                p: { x: centerX, w: l, y: y0 - 1.2 },
                l: { x: centerX + l + 1.4, y: baseY, h: w, isVertical: true },
                t: { x: x0 - 1.4, y: frontY, h }
            }
        };
    }

    // square-gift-box (Hardbox Tutup-Dasar)
    const baseWall = h * 0.85;
    const lidWall = h * 0.55;
    const gap = Math.max(2, h * 0.35);

    const buildCross = (ox, oy, bw, bh, wall, label) => {
        const cx = ox + wall;
        const cy = oy + wall;
        add({ x: cx, y: cy, w: bw, h: bh, kind: 'panel', label });
        add({ x: cx, y: oy, w: bw, h: wall, kind: 'flap' });
        add({ x: cx, y: cy + bh, w: bw, h: wall, kind: 'flap' });
        add({ x: ox, y: cy, w: wall, h: bh, kind: 'flap' });
        add({ x: cx + bw, y: cy, w: wall, h: bh, kind: 'flap' });
        return { w: bw + wall * 2, h: bh + wall * 2 };
    };

    const baseSize = buildCross(0, 0, l, w, baseWall, 'ALAS');
    const lidSize = buildCross(baseSize.w + gap, 0, l + 0.6, w + 0.6, lidWall, 'TUTUP');
    const totalW = baseSize.w + gap + lidSize.w;
    const totalH = Math.max(baseSize.h, lidSize.h);

    return {
        width: totalW,
        height: totalH,
        parts,
        dimMarkers: {
            p: { x: baseWall, w: l, y: -1.2 },
            l: { x: -1.2, y: baseWall, h: w },
            t: { x: baseSize.w + gap + lidSize.w + 1.2, y: lidWall, h: w + 0.6 }
        }
    };
}

function drawCropMarks(ctx, x, y, w, h) {
    ctx.save();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    const len = 14;
    const gap = 6;
    const corners = [
        [x - gap, y - gap, -1, -1],
        [x + w + gap, y - gap, 1, -1],
        [x - gap, y + h + gap, -1, 1],
        [x + w + gap, y + h + gap, 1, 1]
    ];
    corners.forEach(([cx, cy, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + dx * len, cy);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy + dy * len);
        ctx.stroke();
    });
    ctx.restore();
}

function drawDimLineHorizontal(ctx, x, y, w, text) {
    ctx.save();
    ctx.strokeStyle = '#475569';
    ctx.fillStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.moveTo(x, y - 5);
    ctx.lineTo(x, y + 5);
    ctx.moveTo(x + w, y - 5);
    ctx.lineTo(x + w, y + 5);
    ctx.stroke();

    ctx.font = '600 13px Inter, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(text, x + w / 2, y - 4);
    ctx.restore();
}

function drawDimLineVertical(ctx, x, y, h, text) {
    ctx.save();
    ctx.strokeStyle = '#475569';
    ctx.fillStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + h);
    ctx.moveTo(x - 5, y);
    ctx.lineTo(x + 5, y);
    ctx.moveTo(x - 5, y + h);
    ctx.lineTo(x + 5, y + h);
    ctx.stroke();

    ctx.translate(x + 16, y + h / 2);
    ctx.rotate(Math.PI / 2);
    ctx.font = '600 13px Inter, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(text, 0, 0);
    ctx.restore();
}

function renderDielinePreview() {
    if (!dielineCanvas) return;
    const canvasWidth = 1200;
    const canvasHeight = 900;
    if (dielineCanvas.width !== canvasWidth || dielineCanvas.height !== canvasHeight) {
        dielineCanvas.width = canvasWidth;
        dielineCanvas.height = canvasHeight;
    }

    const ctx = dielineCanvas.getContext('2d');
    const colorPreset = DESIGN_PRESETS[state.design] || DESIGN_PRESETS.coklat;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.fillStyle = '#f8f9f7';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.strokeStyle = '#eceee9';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < canvasWidth; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, canvasHeight);
        ctx.stroke();
    }
    for (let gy = 0; gy < canvasHeight; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(canvasWidth, gy);
        ctx.stroke();
    }

    const sheetPadX = 68;
    const sheetPadY = 58;
    const sheetX = sheetPadX;
    const sheetY = sheetPadY;
    const sheetW = canvasWidth - sheetPadX * 2;
    const sheetH = canvasHeight - sheetPadY * 2;

    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(sheetX, sheetY, sheetW, sheetH);
    ctx.restore();
    drawCropMarks(ctx, sheetX, sheetY, sheetW, sheetH);

    const layout = buildDielineLayout(state.modelId, state.dims.l, state.dims.w, state.dims.h);
    const drawPad = 88;
    const fitScale = Math.min((sheetW - drawPad * 2) / layout.width, (sheetH - drawPad * 2) / layout.height);
    const originX = sheetX + (sheetW - layout.width * fitScale) / 2;
    const originY = sheetY + (sheetH - layout.height * fitScale) / 2;

    layout.parts.forEach((part) => {
        const px = originX + part.x * fitScale;
        const py = originY + part.y * fitScale;
        const pw = part.w * fitScale;
        const ph = part.h * fitScale;
        if (pw <= 0 || ph <= 0) return;

        if (part.kind === 'window') {
            ctx.save();
            ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
            ctx.fillRect(px, py, pw, ph);
            ctx.strokeStyle = '#be123c';
            ctx.lineWidth = 1.8;
            ctx.strokeRect(px, py, pw, ph);
            ctx.fillStyle = '#0369a1';
            ctx.font = '700 12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('JENDELA MIKA', px + pw / 2, py + ph / 2);
            ctx.restore();
            return;
        }

        ctx.fillStyle = toHexColor(part.kind === 'flap' || part.kind === 'glue' ? colorPreset.inner : colorPreset.outer);
        ctx.fillRect(px, py, pw, ph);
        if (part.label && pw > 64 && ph > 36) {
            ctx.save();
            ctx.fillStyle = state.design === 'coklat' ? 'rgba(255, 248, 235, 0.58)' : 'rgba(51, 65, 85, 0.42)';
            ctx.font = `700 ${Math.min(16, pw * 0.12)}px Inter, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(part.label, px + pw / 2, py + ph / 2);
            ctx.restore();
        }

        ctx.save();
        ctx.strokeStyle = '#be123c';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([]);
        ctx.strokeRect(px, py, pw, ph);

        if (state.layers.crease && part.kind === 'panel') {
            ctx.strokeStyle = '#2563eb';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([6, 4]);
            ctx.strokeRect(px + 1, py + 1, Math.max(0, pw - 2), Math.max(0, ph - 2));
        }

        if (state.layers.safe && part.kind === 'panel' && pw > 34 && ph > 34) {
            const safeInset = Math.min(10, Math.min(pw, ph) * 0.08);
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.1;
            ctx.setLineDash([4, 4]);
            ctx.strokeRect(px + safeInset, py + safeInset, pw - safeInset * 2, ph - safeInset * 2);
        }
        ctx.restore();
    });

    if (state.layers.dims && layout.dimMarkers) {
        const m = layout.dimMarkers;
        if (m.p) {
            drawDimLineHorizontal(
                ctx,
                originX + m.p.x * fitScale,
                originY + m.p.y * fitScale - 14,
                m.p.w * fitScale,
                `P: ${state.dims.l} cm`
            );
        }
        if (m.l) {
            if (m.l.w) {
                drawDimLineHorizontal(
                    ctx,
                    originX + m.l.x * fitScale,
                    originY + m.l.y * fitScale - 14,
                    m.l.w * fitScale,
                    `L: ${state.dims.w} cm`
                );
            } else {
                drawDimLineVertical(
                    ctx,
                    originX + m.l.x * fitScale - 14,
                    originY + m.l.y * fitScale,
                    m.l.h * fitScale,
                    `L: ${state.dims.w} cm`
                );
            }
        }
        if (m.t) {
            drawDimLineVertical(
                ctx,
                originX + m.t.x * fitScale + 10,
                originY + m.t.y * fitScale,
                m.t.h * fitScale,
                `T: ${state.dims.h} cm`
            );
        }
    }
}

function applyViewMode() {
    if (!viewportPane) return;
    viewportPane.classList.toggle('only-2d', state.viewMode === '2d');
    document.querySelectorAll('.view-option').forEach((btn) => {
        const active = btn.dataset.view === state.viewMode;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    window.dispatchEvent(new Event('resize'));
    renderDielinePreview();
}

function applyDesignMode() {
    document.querySelectorAll('.design-option').forEach((btn) => {
        const active = btn.dataset.design === state.design;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const hintEl = document.getElementById('designHint');
    if (hintEl) {
        hintEl.textContent = state.design === 'putih'
            ? 'Tampilan warna Putih polos bersih pada simulasi 2D & 3D.'
            : 'Tampilan warna Coklat kraft polos pada simulasi 2D & 3D.';
    }
}

function applySceneTheme(themeKey) {
    state.theme = themeKey;
    container.dataset.theme = themeKey;
    viewport.setSceneTheme(themeKey);
}

function renderModelCards() {
    modelGrid.innerHTML = '';

    BOX_MODELS.forEach((model) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `model-card ${model.id === state.modelId ? 'active' : ''}`;
        btn.dataset.id = model.id;
        btn.innerHTML = `
            <div class="model-dieline-icon">${model.svg}</div>
            <div>
                <div class="model-card-name">${model.name}</div>
                <div class="model-card-sub">${model.tag}</div>
            </div>
        `;
        btn.addEventListener('click', () => selectModel(model.id));
        modelGrid.appendChild(btn);
    });
}

function selectModel(modelId, preserveDims = false) {
    const model = BOX_MODELS.find((m) => m.id === modelId);
    if (!model) return;

    state.modelId = modelId;
    if (!preserveDims) {
        state.dims = { ...model.defaultDims };
        state.materialKey = model.defaultMaterial;
        const mp = MATERIAL_PRESETS[state.materialKey];
        state.design = mp ? mp.defaultColor : 'coklat';
    }

    document.getElementById('inputLength').value = state.dims.l;
    document.getElementById('inputWidth').value = state.dims.w;
    document.getElementById('inputHeight').value = state.dims.h;

    document.querySelectorAll('.model-card').forEach((card) => {
        card.classList.toggle('active', card.dataset.id === modelId);
    });

    document.getElementById('activeModelTitle').textContent = model.name;
    document.getElementById('activeModelDesc').textContent = model.desc;
    document.getElementById('activeModelTag').textContent = model.tag;

    rebuildSceneModel();
    viewport.setCameraPreset('isometric');
}

const downloadDielineBtn = document.getElementById('downloadDielineBtn');
if (downloadDielineBtn && dielineCanvas) {
    downloadDielineBtn.addEventListener('click', () => {
        renderDielinePreview();
        const link = document.createElement('a');
        link.href = dielineCanvas.toDataURL('image/png');
        link.download = `housepack-pola-2d-${state.modelId}-${state.dims.l}x${state.dims.w}x${state.dims.h}cm.png`;
        link.click();
    });
}

document.querySelectorAll('.dieline-layer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        const layer = btn.dataset.layer;
        if (!layer || !(layer in state.layers)) return;
        state.layers[layer] = !state.layers[layer];
        btn.classList.toggle('active', state.layers[layer]);
        renderDielinePreview();
    });
});

document.querySelectorAll('.cam-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cam-preset-btn').forEach((b) => b.classList.toggle('active', b === btn));
        viewport.setCameraPreset(btn.dataset.cam);
    });
});

const sceneThemeSelect = document.getElementById('sceneThemeSelect');
if (sceneThemeSelect) {
    sceneThemeSelect.addEventListener('change', (e) => applySceneTheme(e.target.value));
}

document.getElementById('zoomInBtn')?.addEventListener('click', () => viewport.zoomBy(0.8));
document.getElementById('zoomOutBtn')?.addEventListener('click', () => viewport.zoomBy(1.25));
document.getElementById('resetCamBtn')?.addEventListener('click', () => {
    document.querySelectorAll('.cam-preset-btn').forEach((b) => b.classList.toggle('active', b.dataset.cam === 'isometric'));
    viewport.resetCamera();
});

foldSlider.addEventListener('input', (e) => {
    state.autoFold = false;
    autoFoldBtn.classList.remove('playing');
    const val = Number(e.target.value);
    state.fold = val / 100;
    foldPercentBadge.textContent = `${val}%`;
    viewport.setFold(state.fold);
});

autoFoldBtn.addEventListener('click', () => {
    state.autoFold = !state.autoFold;
    autoFoldBtn.classList.toggle('playing', state.autoFold);
    if (state.autoFold && state.fold >= 0.99) state.autoDirection = -1;
    if (state.autoFold && state.fold <= 0.01) state.autoDirection = 1;
});

const toggleWireBtn = document.getElementById('toggleWireBtn');
toggleWireBtn.classList.add('active-toggle');
toggleWireBtn.addEventListener('click', () => {
    state.showCreaseLines = !state.showCreaseLines;
    toggleWireBtn.classList.toggle('active-toggle', state.showCreaseLines);
    viewport.setCreaseVisible(state.showCreaseLines);
});

const toggleLabelsBtn = document.getElementById('toggleLabelsBtn');
if (toggleLabelsBtn) {
    toggleLabelsBtn.classList.toggle('active-toggle', state.showLabels);
    toggleLabelsBtn.addEventListener('click', () => {
        state.showLabels = !state.showLabels;
        toggleLabelsBtn.classList.toggle('active-toggle', state.showLabels);
        viewport.setLabelsVisible(state.showLabels);
    });
}

['inputLength', 'inputWidth', 'inputHeight'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
        const l = Math.max(3, Math.min(80, Number(document.getElementById('inputLength').value) || 20));
        const w = Math.max(3, Math.min(80, Number(document.getElementById('inputWidth').value) || 15));
        const h = Math.max(3, Math.min(50, Number(document.getElementById('inputHeight').value) || 8));
        state.dims = { l, w, h };
        rebuildSceneModel();
    });
});

document.querySelectorAll('.material-option').forEach((btn) => {
    btn.addEventListener('click', () => {
        if (btn.disabled) return;
        state.materialKey = btn.dataset.mat;
        const mp = MATERIAL_PRESETS[state.materialKey];
        if (mp) state.design = mp.defaultColor;
        rebuildSceneModel();
    });
});

document.querySelectorAll('.design-option').forEach((btn) => {
    btn.addEventListener('click', () => {
        state.design = btn.dataset.design;
        rebuildSceneModel();
    });
});

document.querySelectorAll('.view-option').forEach((btn) => {
    btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.view;
        applyViewMode();
    });
});

const shareConfigBtn = document.getElementById('shareConfigBtn');
if (shareConfigBtn) {
    shareConfigBtn.addEventListener('click', async () => {
        const url = new URL(window.location.href);
        url.searchParams.set('model', state.modelId);
        url.searchParams.set('mat', state.materialKey);
        url.searchParams.set('design', state.design);
        url.searchParams.set('l', String(state.dims.l));
        url.searchParams.set('w', String(state.dims.w));
        url.searchParams.set('h', String(state.dims.h));
        const label = shareConfigBtn.querySelector('span');
        try {
            await navigator.clipboard.writeText(url.toString());
            if (label) label.textContent = 'Link Disalin! Buka di Laptop atau Bagikan';
        } catch {
            window.history.replaceState({}, '', url.toString());
            if (label) label.textContent = 'Link Diperbarui di Address Bar!';
        }
        window.setTimeout(() => {
            if (label) label.textContent = 'Salin Link Desain (Buka di Laptop / Bagikan)';
        }, 2500);
    });
}

// =========================================================
// MODAL ORDER WHATSAPP + SNAPSHOT HASIL 3D
// =========================================================
const orderModal = document.getElementById('orderModal');
const closeOrderModalBtn = document.getElementById('closeOrderModalBtn');
const orderModalBackdrop = document.getElementById('orderModalBackdrop');
const orderQtyInput = document.getElementById('orderQtyInput');
const orderNoteInput = document.getElementById('orderNoteInput');
const sendWaOrderBtn = document.getElementById('sendWaOrderBtn');

function refreshWaOrderHref() {
    const model = BOX_MODELS.find((m) => m.id === state.modelId);
    const mat = MATERIAL_PRESETS[state.materialKey];
    const colorPreset = DESIGN_PRESETS[state.design] || DESIGN_PRESETS.coklat;
    const qty = orderQtyInput.value || '300';
    const note = orderNoteInput.value.trim();

    const lines = [
        'Halo PT. BURNAMA KARYA SEJAHTERA, saya ingin order box custom berdasarkan referensi 3D berikut:',
        `- Model Box: *${model.name}*`,
        `- Material: *${mat.label}* (${mat.specLabel})`,
        `- Warna: *${colorPreset.label}*`,
        `- Ukuran (P × L × T): *${state.dims.l} × ${state.dims.w} × ${state.dims.h} cm*`,
        `- Perkiraan Jumlah: ${qty} pcs`
    ];
    if (note) lines.push(`- Catatan: ${note}`);
    lines.push('', 'Berikut saya lampirkan gambar referensi 3D box dari Studio 3D HousePack.Id.');

    sendWaOrderBtn.href = `https://wa.me/6285196969679?text=${encodeURIComponent(lines.join('\n'))}`;
}

function openOrderModal() {
    const model = BOX_MODELS.find((m) => m.id === state.modelId);
    const mat = MATERIAL_PRESETS[state.materialKey];
    const colorPreset = DESIGN_PRESETS[state.design] || DESIGN_PRESETS.coklat;

    const dataUrl = viewport.captureSnapshot();
    const imgEl = document.getElementById('orderSnapshotImg');
    const dlEl = document.getElementById('downloadSnapshotBtn');
    imgEl.src = dataUrl;
    dlEl.href = dataUrl;
    dlEl.download = `housepack-${state.modelId}-${state.materialKey}-${state.design}-${state.dims.l}x${state.dims.w}x${state.dims.h}cm.png`;

    document.getElementById('orderModelVal').textContent = model.name;
    document.getElementById('orderMaterialVal').textContent = mat.label;
    document.getElementById('orderDesignVal').textContent = colorPreset.label;
    document.getElementById('orderSizeVal').textContent = `${state.dims.l} × ${state.dims.w} × ${state.dims.h} cm`;

    refreshWaOrderHref();
    orderModal.classList.add('open');
    orderModal.setAttribute('aria-hidden', 'false');
}

function closeOrderModal() {
    orderModal.classList.remove('open');
    orderModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-open-order]').forEach((btn) => {
    btn.addEventListener('click', openOrderModal);
});
closeOrderModalBtn.addEventListener('click', closeOrderModal);
orderModalBackdrop.addEventListener('click', closeOrderModal);
orderQtyInput.addEventListener('input', refreshWaOrderHref);
orderNoteInput.addEventListener('input', refreshWaOrderHref);

let lastTime = performance.now();
function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (state.autoFold) {
        state.fold += state.autoDirection * dt * 0.38;
        if (state.fold >= 1) {
            state.fold = 1;
            state.autoDirection = -1;
        } else if (state.fold <= 0) {
            state.fold = 0;
            state.autoDirection = 1;
        }
        const pct = Math.round(state.fold * 100);
        foldSlider.value = pct;
        foldPercentBadge.textContent = `${pct}%`;
        viewport.setFold(state.fold);
    }

    viewport.renderFrame();
}

applyConfigFromUrl();
renderModelCards();
selectModel(state.modelId, window.location.search.includes('l='));
applyViewMode();
applySceneTheme(state.theme);
loaderOverlay.classList.add('hidden');
requestAnimationFrame(animate);
