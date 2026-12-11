import {
    BOX_MODELS,
    MATERIAL_PRESETS,
    DESIGN_PRESETS,
    createPackagingViewport
} from './box-engine.js';

const container = document.getElementById('landing3dCanvas');
if (container) {
    const loader = document.getElementById('landing3dLoader');
    const slider = document.getElementById('landingFoldSlider');
    const pctText = document.getElementById('landingFoldPercent');
    const autoBtn = document.getElementById('landingAutoFoldBtn');
    const matBadge = document.getElementById('landingMaterialBadge');
    const modelButtons = document.querySelectorAll('.preview-model-chip');
    const designButtons = document.querySelectorAll('.preview-design-chip');

    const state = {
        modelId: 'rsc-box',
        dims: { l: 40, w: 32, h: 27 },
        materialKey: 'karton',
        design: 'coklat',
        fold: 0.72,
        showCreaseLines: true,
        autoFold: true,
        autoDirection: 1
    };

    const viewport = createPackagingViewport(container, { cameraPos: [6.2, 5.2, 7.6] });

    function loadPreviewModel(modelId, keepColor = false) {
        const model = BOX_MODELS.find((m) => m.id === modelId);
        if (!model) return;
        state.modelId = modelId;
        state.dims = { ...model.defaultDims };
        state.materialKey = model.defaultMaterial;
        const mat = MATERIAL_PRESETS[state.materialKey];
        if (!keepColor && mat) {
            state.design = mat.defaultColor;
        }

        viewport.buildBox(state);
        viewport.setCameraPreset('isometric');

        const colorPreset = DESIGN_PRESETS[state.design] || DESIGN_PRESETS.coklat;
        if (matBadge && mat) {
            matBadge.textContent = `${mat.label} · ${colorPreset.label}`;
        }

        modelButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.model === modelId);
        });
        designButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.design === state.design);
        });
    }

    modelButtons.forEach((btn) => {
        btn.addEventListener('click', () => loadPreviewModel(btn.dataset.model, false));
    });

    designButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            state.design = btn.dataset.design;
            loadPreviewModel(state.modelId, true);
        });
    });

    document.getElementById('landingZoomInBtn')?.addEventListener('click', () => viewport.zoomBy(0.8));
    document.getElementById('landingZoomOutBtn')?.addEventListener('click', () => viewport.zoomBy(1.25));
    document.getElementById('landingResetCamBtn')?.addEventListener('click', () => viewport.resetCamera());

    slider?.addEventListener('input', (e) => {
        state.autoFold = false;
        autoBtn?.classList.remove('playing');
        const val = Number(e.target.value);
        state.fold = val / 100;
        if (pctText) pctText.textContent = `${val}%`;
        viewport.setFold(state.fold);
    });

    autoBtn?.addEventListener('click', () => {
        state.autoFold = !state.autoFold;
        autoBtn.classList.toggle('playing', state.autoFold);
        if (state.autoFold && state.fold >= 0.99) state.autoDirection = -1;
        if (state.autoFold && state.fold <= 0.01) state.autoDirection = 1;
    });

    loadPreviewModel('rsc-box');
    loader?.classList.add('hidden');

    let lastTime = performance.now();
    function animate(now) {
        requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (state.autoFold) {
            state.fold += state.autoDirection * dt * 0.24;
            if (state.fold >= 1) {
                state.fold = 1;
                state.autoDirection = -1;
            } else if (state.fold <= 0.15) {
                state.fold = 0.15;
                state.autoDirection = 1;
            }
            const pct = Math.round(state.fold * 100);
            if (slider) slider.value = pct;
            if (pctText) pctText.textContent = `${pct}%`;
            viewport.setFold(state.fold);
        }

        viewport.renderFrame();
    }

    requestAnimationFrame(animate);
}
