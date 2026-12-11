import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const MATERIAL_PRESETS = {
    karton: {
        key: 'karton',
        label: 'Karton Coklat',
        sub: 'Kraft / Corrugated',
        defaultColor: 'coklat',
        outer: 0xc49a6c,
        inner: 0xb48c61,
        edge: 0x6f4e2e,
        roughness: 0.88,
        thickness: 0.032,
        specLabel: 'Corrugated E-Flute / Kraft',
        desc: 'Karton bergelombang kokoh untuk pengiriman & beban sedang-berat.'
    },
    ivory: {
        key: 'ivory',
        label: 'Ivory',
        sub: 'Karton Putih Halus',
        defaultColor: 'putih',
        outer: 0xfafaf8,
        inner: 0xe6e3da,
        edge: 0x94a3b8,
        roughness: 0.56,
        thickness: 0.020,
        specLabel: 'Karton Ivory 200–300 gsm',
        desc: 'Putih bersih higienis, cocok untuk box nasi, parfum, & kue.'
    },
    hardbox: {
        key: 'hardbox',
        label: 'Hardbox Putih',
        sub: 'Rigid Board Tebal',
        defaultColor: 'putih',
        outer: 0xffffff,
        inner: 0xe6ebf2,
        edge: 0x64748b,
        roughness: 0.45,
        thickness: 0.052,
        specLabel: 'Rigid Greyboard 2 mm Lapis Putih',
        desc: 'Kotak keras & tebal seperti kotak piala, penghargaan, dan hampers mewah.'
    },
    paper_kraft: {
        key: 'paper_kraft',
        label: 'Paper Kraft',
        sub: 'Kertas Kraft (Coklat/Putih)',
        defaultColor: 'coklat',
        outer: 0xd4b08c,
        inner: 0xc49a6c,
        edge: 0x8b5a2b,
        roughness: 0.75,
        thickness: 0.015,
        specLabel: 'Kraft Paper 120–150 gsm',
        desc: 'Kertas kraft fleksibel dengan pilihan warna coklat natural atau putih.'
    }
};

export const DESIGN_PRESETS = {
    putih: {
        key: 'putih',
        label: 'Putih',
        sub: 'Polos Putih Bersih',
        outer: 0xfafaf8,
        inner: 0xe7e4db,
        edge: 0x94a3b8,
        roughness: 0.52
    },
    coklat: {
        key: 'coklat',
        label: 'Coklat',
        sub: 'Kraft Coklat Polos',
        outer: 0xc49a6c,
        inner: 0xb1885c,
        edge: 0x6f4e2e,
        roughness: 0.86
    }
};

export const BOX_MODELS = [
    {
        id: 'rsc-box',
        name: 'Master Box (Kraft)',
        tag: 'Master Box / Ekspedisi',
        desc: 'Kotak kardus bergelombang (Corrugated carton) berukuran besar yang berfungsi sebagai kemasan luar. Penggunaan Master Box umum dipakai dalam distribusi logistik, penyimpanan gudang, dan pengiriman ekspor - impor.',
        defaultDims: { l: 40, w: 32, h: 27 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="18" y="22" width="28" height="20" fill="#e2e8f0"/><rect x="18" y="10" width="14" height="12" fill="#f8fafc"/><rect x="32" y="10" width="14" height="12" fill="#f8fafc"/><rect x="18" y="42" width="14" height="12" fill="#f8fafc"/><rect x="32" y="42" width="14" height="12" fill="#f8fafc"/><rect x="10" y="22" width="8" height="20" fill="#f8fafc"/><rect x="46" y="22" width="8" height="20" fill="#f8fafc"/></svg>`
    },
    {
        id: 'mailer-box',
        name: 'Box Sepatu (Kraft)',
        tag: 'Kraft / Sepatu',
        desc: 'Box sepatu dengan tutup atas dan pengunci yang kokoh, standar digunakan untuk sepatu, sendal & apparel.',
        defaultDims: { l: 33, w: 25, h: 12 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="24" width="24" height="16" fill="#e2e8f0"/><rect x="20" y="8" width="24" height="16" fill="#f8fafc"/><path d="M22 4h20l-2 4H24l-2-4z" fill="#cbd5e1"/><rect x="10" y="24" width="10" height="16" fill="#f8fafc"/><rect x="44" y="24" width="10" height="16" fill="#f8fafc"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="20" y="50" width="24" height="8" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'snap-lock',
        name: 'Box Parfum (Ivory & Kraft)',
        tag: 'Parfum / Tuck End Snap Lock',
        desc: 'Box parfum dengan pengunci di bagian bawah dan tutup di bagian atas yang mudah dirakit sendiri. Cocok untuk brand parfum, kosmetik dan lainnya.',
        defaultDims: { l: 9, w: 6.5, h: 14 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton', 'paper_kraft'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="10" height="22" fill="#f8fafc"/><rect x="20" y="18" width="14" height="22" fill="#e2e8f0"/><rect x="34" y="18" width="10" height="22" fill="#f8fafc"/><rect x="44" y="18" width="14" height="22" fill="#f1f5f9"/><rect x="20" y="8" width="14" height="10" fill="#f8fafc"/><path d="M10 40h10l2 9h-10zM20 40h14l-2 12H22zM34 40h10l-2 9h-6zM44 40h14l-3 11H47z" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'dus-nasi',
        name: 'Box Nasi (Ivory)',
        tag: 'Food / Box Nasi',
        desc: 'Kotak nasi lipat dengan pengunci di kanan dan kiri. Ideal untuk kemasan makanan, catering & takeaway.',
        defaultDims: { l: 20, w: 20, h: 7 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="22" width="24" height="18" fill="#e2e8f0"/><rect x="20" y="10" width="24" height="12" fill="#f8fafc"/><rect x="22" y="4" width="20" height="6" rx="1.5" fill="#cbd5e1"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="10" y="22" width="10" height="18" fill="#f8fafc"/><rect x="44" y="22" width="10" height="18" fill="#f8fafc"/><rect x="12" y="16" width="8" height="6" stroke-dasharray="2 1.5"/><rect x="44" y="16" width="8" height="6" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'window-bread-box',
        name: 'Box Kue dengan Jendela',
        tag: 'Bakery / Kue Jendela',
        desc: 'Box kue dengan penguncian di bagian kanan dan kiri serta memiliki jendela mika di bagian depan. Cocok untuk kue, pastry & bakery.',
        defaultDims: { l: 25, w: 15, h: 10 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton', 'paper_kraft'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="44" height="28" fill="#e2e8f0"/><rect x="10" y="10" width="44" height="8" fill="#f8fafc"/><rect x="18" y="22" width="28" height="16" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'square-gift-box',
        name: 'Hardbox Penghargaan (Hardbox)',
        tag: 'Hardbox / Penghargaan',
        desc: 'Box rigid dengan tutup terpisah, kokoh dan mewah, dapat divariasikan dengan kain bludru atau kertas biasa. Cocok untuk piagam, piala, dan hampers.',
        defaultDims: { l: 25, w: 20, h: 8 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="26" fill="#e2e8f0"/><rect x="14" y="14" width="36" height="8" fill="#cbd5e1"/><path d="M24 22v-8h16v8" fill="#cbd5e1"/><rect x="20" y="26" width="24" height="18" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    }
];

function smoothRange(t, start, end) {
    if (t <= start) return 0;
    if (t >= end) return 1;
    const x = (t - start) / (end - start);
    return x * x * (3 - 2 * x);
}

function makePanelLabel(text, { width = 256, height = 96, fontSize = 36, color = '#4a3422', outline = 'rgba(255,255,255,0.88)' } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);
    ctx.font = `700 ${fontSize}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 6;
    ctx.strokeText(text, width / 2, height / 2 + 1);
    ctx.fillStyle = color;
    ctx.fillText(text, width / 2, height / 2 + 1);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
    return { texture, material };
}

export function createPackagingViewport(container, opts = {}) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        40,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        240
    );
    const defaultCam = opts.cameraPos || [6.2, 5.2, 7.6];
    camera.position.set(defaultCam[0], defaultCam[1], defaultCam[2]);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.6;
    controls.maxDistance = 36;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.2, 0);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2e4de, 1.15);
    scene.add(hemiLight);

    const mainLight = new THREE.DirectionalLight(0xfffdf8, 1.2);
    mainLight.position.set(8, 14, 10);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(1024, 1024);
    mainLight.shadow.camera.near = 1;
    mainLight.shadow.camera.far = 45;
    mainLight.shadow.camera.left = -12;
    mainLight.shadow.camera.right = 12;
    mainLight.shadow.camera.top = 12;
    mainLight.shadow.camera.bottom = -12;
    mainLight.shadow.bias = -0.0005;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xeef5ff, 0.5);
    fillLight.position.set(-8, 5, -7);
    scene.add(fillLight);

    // Alas studio luas 44 x 44 agar jaring-jaring besar tetap berada di tengah alas
    let gridHelper = new THREE.GridHelper(44, 44, 0xd4d6cf, 0xe7e8e2);
    gridHelper.position.y = -0.004;
    scene.add(gridHelper);

    const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(90, 90),
        new THREE.ShadowMaterial({ opacity: 0.11 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.006;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    let activeAssembly = null;
    const disposableResources = [];
    const trackResource = (res) => {
        disposableResources.push(res);
        return res;
    };

    function clearAssembly() {
        if (activeAssembly) {
            activeAssembly.root.traverse((obj) => {
                if (obj.name === 'panel-label') {
                    if (obj.material && obj.material.map) obj.material.map.dispose();
                    if (obj.material) obj.material.dispose();
                    if (obj.geometry) obj.geometry.dispose();
                }
            });
            scene.remove(activeAssembly.root);
            activeAssembly = null;
        }
        while (disposableResources.length > 0) {
            const res = disposableResources.pop();
            if (res && typeof res.dispose === 'function') res.dispose();
        }
    }

    function createBaseMaterials(materialKey, designKey) {
        const matPreset = MATERIAL_PRESETS[materialKey] || MATERIAL_PRESETS.karton;
        const colorPreset = DESIGN_PRESETS[designKey] || DESIGN_PRESETS[matPreset.defaultColor] || DESIGN_PRESETS.coklat;

        const outerMat = trackResource(new THREE.MeshStandardMaterial({
            color: colorPreset.outer,
            roughness: colorPreset.roughness,
            metalness: 0.02
        }));
        const innerMat = trackResource(new THREE.MeshStandardMaterial({
            color: colorPreset.inner,
            roughness: Math.min(colorPreset.roughness + 0.08, 1),
            metalness: 0.02
        }));
        const edgeMat = trackResource(new THREE.LineBasicMaterial({
            color: colorPreset.edge,
            transparent: true,
            opacity: 0.62
        }));
        return { outerMat, innerMat, edgeMat, preset: matPreset };
    }

    function makeCardboardPanel(width, depth, thickness, mats, showCreaseLines) {
        const geo = trackResource(new THREE.BoxGeometry(width, thickness, depth));
        // BoxGeometry face order: 0:+X, 1:-X, 2:+Y (INNER), 3:-Y (EXTERIOR), 4:+Z, 5:-Z
        const mesh = new THREE.Mesh(geo, [
            mats.innerMat,
            mats.innerMat,
            mats.innerMat,
            mats.outerMat,
            mats.innerMat,
            mats.innerMat
        ]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const edgesGeo = trackResource(new THREE.EdgesGeometry(geo));
        const lines = new THREE.LineSegments(edgesGeo, mats.edgeMat);
        lines.name = 'panel-edge';
        lines.visible = showCreaseLines;
        mesh.add(lines);
        return mesh;
    }

    function addLabelToPanel(panelMesh, text, opts = {}) {
        if (!panelMesh || !text) return null;
        const { material } = makePanelLabel(text, opts);
        material.polygonOffset = true;
        material.polygonOffsetFactor = -2;
        const scale = opts.scale || [0.8, 0.3, 1];
        const geo = new THREE.PlaneGeometry(scale[0] * 0.75, scale[1] * 0.75);
        const mesh = new THREE.Mesh(geo, material);
        mesh.name = 'panel-label';
        mesh.visible = Boolean(opts.visible);
        const thickness = panelMesh.geometry?.parameters?.height || 0.03;
        mesh.position.set(0, thickness / 2 + 0.002, 0);
        mesh.rotation.x = -Math.PI / 2;
        mesh.renderOrder = 10;
        panelMesh.add(mesh);
        return mesh;
    }

    function labelScaleForPanel(w, d) {
        const base = Math.max(0.55, Math.min(1.5, Math.min(w, d) * 0.85));
        return [base, base * 0.38, 1];
    }

    function attachFlap(parentNode, parentW, parentD, childW, childD, edge, thickness, mats, showCreaseLines) {
        const pivot = new THREE.Group();
        const mesh = makeCardboardPanel(childW, childD, thickness, mats, showCreaseLines);

        if (edge === 'front') {
            pivot.position.set(0, 0, parentD / 2);
            mesh.position.set(0, 0, childD / 2);
        } else if (edge === 'back') {
            pivot.position.set(0, 0, -parentD / 2);
            mesh.position.set(0, 0, -childD / 2);
        } else if (edge === 'right') {
            pivot.position.set(parentW / 2, 0, 0);
            mesh.position.set(childW / 2, 0, 0);
        } else if (edge === 'left') {
            pivot.position.set(-parentW / 2, 0, 0);
            mesh.position.set(-childW / 2, 0, 0);
        }

        pivot.add(mesh);
        parentNode.add(pivot);

        return {
            pivot,
            mesh,
            setFoldAngle(rad) {
                if (edge === 'front') pivot.rotation.x = -rad;
                else if (edge === 'back') pivot.rotation.x = rad;
                else if (edge === 'right') pivot.rotation.z = rad;
                else if (edge === 'left') pivot.rotation.z = -rad;
            }
        };
    }

    function recenterHorizontal() {
        if (!activeAssembly) return;
        const root = activeAssembly.root;
        root.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(root);
        if (!box.isEmpty()) {
            const cx = (box.min.x + box.max.x) / 2;
            const cz = (box.min.z + box.max.z) / 2;
            root.position.x -= cx;
            root.position.z -= cz;
        }
    }

    function buildBox({ modelId, dims, materialKey = 'karton', designKey, design, showCreaseLines = true, showLabels = false, fold = 0.35 }) {
        clearAssembly();

        const scale = 0.1;
        const L = dims.l * scale;
        const W = dims.w * scale;
        const H = dims.h * scale;

        const resolvedDesignKey = designKey || design || 'coklat';
        const mats = createBaseMaterials(materialKey, resolvedDesignKey);
        const t = mats.preset.thickness;
        const root = new THREE.Group();
        let updateFn = () => {};

        const addF = (p, pw, pd, cw, cd, edge) =>
            attachFlap(p, pw, pd, cw, cd, edge, t, mats, showCreaseLines);

        if (modelId === 'rsc-box') {
            const panelFront = makeCardboardPanel(L, H, t, mats, showCreaseLines);
            root.add(panelFront);
            addLabelToPanel(panelFront, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const panelRight = addF(root, L, H, W, H, 'right');
            const panelBack = addF(panelRight.mesh, W, H, L, H, 'right');
            const panelLeft = addF(root, L, H, W, H, 'left');
            const glueFlap = addF(panelLeft.mesh, W, H, Math.min(0.32, L * 0.18), H * 0.94, 'left');
            addLabelToPanel(panelBack.mesh, 'Belakang', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const flapD = W * 0.49;
            const topFront = addF(root, L, H, L * 0.99, flapD, 'front');
            const topRight = addF(panelRight.mesh, W, H, W * 0.96, flapD, 'front');
            const topBack = addF(panelBack.mesh, L, H, L * 0.99, flapD, 'front');
            const topLeft = addF(panelLeft.mesh, W, H, W * 0.96, flapD, 'front');
            addLabelToPanel(topFront.mesh, 'Tutup', { scale: labelScaleForPanel(L, flapD), visible: showLabels });

            const botFront = addF(root, L, H, L * 0.99, flapD, 'back');
            const botRight = addF(panelRight.mesh, W, H, W * 0.96, flapD, 'back');
            const botBack = addF(panelBack.mesh, L, H, L * 0.99, flapD, 'back');
            const botLeft = addF(panelLeft.mesh, W, H, W * 0.96, flapD, 'back');
            addLabelToPanel(botFront.mesh, 'Alas', { scale: labelScaleForPanel(L, flapD), visible: showLabels });

            updateFn = (p) => {
                const pTube = smoothRange(p, 0.0, 0.50);
                const pGlue = smoothRange(p, 0.15, 0.52);
                const pInner = smoothRange(p, 0.42, 0.78);
                const pOuter = smoothRange(p, 0.62, 0.98);

                panelRight.setFoldAngle(pTube * (Math.PI / 2));
                panelBack.setFoldAngle(pTube * (Math.PI / 2));
                panelLeft.setFoldAngle(pTube * (Math.PI / 2));
                glueFlap.setFoldAngle(pGlue * (Math.PI / 2));

                topLeft.setFoldAngle(pInner * (Math.PI / 2));
                topRight.setFoldAngle(pInner * (Math.PI / 2));
                botLeft.setFoldAngle(pInner * (Math.PI / 2));
                botRight.setFoldAngle(pInner * (Math.PI / 2));

                topFront.setFoldAngle(pOuter * (Math.PI / 2));
                topBack.setFoldAngle(pOuter * (Math.PI / 2));
                botFront.setFoldAngle(pOuter * (Math.PI / 2));
                botBack.setFoldAngle(pOuter * (Math.PI / 2));

                const pStand = smoothRange(p, 0.25, 0.85);
                root.rotation.x = -pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2) + (1 - pStand) * (t / 2);
            };
        } else if (modelId === 'mailer-box') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W), visible: showLabels });
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const earDepth = Math.min(H * 0.85, W * 0.35);
            const leftEarF = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const leftEarB = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const rightEarF = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const rightEarB = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const frontOuter = addF(root, L, W, L, H, 'front');
            const frontTopStrip = addF(frontOuter.mesh, L, H, L, t * 2.1, 'front');
            const frontInner = addF(frontTopStrip.mesh, L, t * 2.1, L * 0.98, H * 0.94, 'front');
            addLabelToPanel(frontOuter.mesh, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const backWall = addF(root, L, W, L, H, 'back');
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const tuckFlap = addF(topLid.mesh, L, W, L * 0.95, H * 0.72, 'back');
            const lidWingL = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'left');
            const lidWingR = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'right');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W), visible: showLabels });

            updateFn = (p) => {
                const pSide = smoothRange(p, 0.0, 0.45);
                const pEar = smoothRange(p, 0.15, 0.55);
                const pFront = smoothRange(p, 0.25, 0.65);
                const pFrontRoll = smoothRange(p, 0.45, 0.80);
                const pBack = smoothRange(p, 0.08, 0.48);
                const pLid = smoothRange(p, 0.52, 0.90);
                const pTuck = smoothRange(p, 0.72, 1.0);
                leftWall.setFoldAngle(pSide * (Math.PI / 2));
                rightWall.setFoldAngle(pSide * (Math.PI / 2));
                leftEarF.setFoldAngle(pEar * (Math.PI / 2));
                leftEarB.setFoldAngle(pEar * (Math.PI / 2));
                rightEarF.setFoldAngle(pEar * (Math.PI / 2));
                rightEarB.setFoldAngle(pEar * (Math.PI / 2));
                frontOuter.setFoldAngle(pFront * (Math.PI / 2));
                frontTopStrip.setFoldAngle(pFrontRoll * (Math.PI / 2));
                frontInner.setFoldAngle(pFrontRoll * (Math.PI / 2));
                backWall.setFoldAngle(pBack * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                tuckFlap.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingL.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingR.setFoldAngle(pTuck * (Math.PI / 2));
                root.position.y = t / 2;
            };
        } else if (modelId === 'snap-lock') {
            const panelFront = makeCardboardPanel(L, H, t, mats, showCreaseLines);
            root.add(panelFront);
            addLabelToPanel(panelFront, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const panelRight = addF(root, L, H, W, H, 'right');
            const panelBack = addF(panelRight.mesh, W, H, L, H, 'right');
            const panelLeft = addF(root, L, H, W, H, 'left');
            const glueFlap = addF(panelLeft.mesh, W, H, Math.min(0.25, L * 0.2), H * 0.94, 'left');

            const dustH = Math.min(W * 0.6, H * 0.35);
            const topDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'front');
            const topDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'front');
            const topLid = addF(panelBack.mesh, L, H, L, W, 'front');
            const topTuck = addF(topLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'front');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W), visible: showLabels });

            const bFront = addF(root, L, H, L * 0.94, W * 0.68, 'back');
            const bLeft = addF(panelLeft.mesh, W, H, W * 0.92, W * 0.52, 'back');
            const bRight = addF(panelRight.mesh, W, H, W * 0.92, W * 0.52, 'back');
            const bBack = addF(panelBack.mesh, L, H, L * 0.94, W * 0.68, 'back');
            addLabelToPanel(bFront.mesh, 'Alas', { scale: labelScaleForPanel(L * 0.94, W * 0.68), visible: showLabels });

            updateFn = (p) => {
                const pTube = smoothRange(p, 0.0, 0.5);
                const pGlue = smoothRange(p, 0.15, 0.55);
                const pDust = smoothRange(p, 0.45, 0.78);
                const pTop = smoothRange(p, 0.62, 0.92);
                const pTuck = smoothRange(p, 0.80, 1.0);
                panelRight.setFoldAngle(pTube * (Math.PI / 2));
                panelBack.setFoldAngle(pTube * (Math.PI / 2));
                panelLeft.setFoldAngle(pTube * (Math.PI / 2));
                glueFlap.setFoldAngle(pGlue * (Math.PI / 2));
                topDustL.setFoldAngle(pDust * (Math.PI / 2));
                topDustR.setFoldAngle(pDust * (Math.PI / 2));
                topLid.setFoldAngle(pTop * (Math.PI / 2));
                topTuck.setFoldAngle(pTuck * (Math.PI / 2));
                bBack.setFoldAngle(smoothRange(p, 0.42, 0.70) * (Math.PI / 2));
                bLeft.setFoldAngle(smoothRange(p, 0.52, 0.80) * (Math.PI / 2));
                bRight.setFoldAngle(smoothRange(p, 0.56, 0.84) * (Math.PI / 2));
                bFront.setFoldAngle(smoothRange(p, 0.68, 0.96) * (Math.PI / 2));

                const pStand = smoothRange(p, 0.28, 0.90);
                root.rotation.x = -pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2) + (1 - pStand) * (t / 2);
            };
        } else if (modelId === 'window-bread-box' || modelId === 'dus-nasi') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W), visible: showLabels });
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');

            let frontWall;
            if (modelId === 'window-bread-box') {
                const winW = Math.max(0.2, Math.min(L * 0.64, L - 0.35));
                const winH = Math.max(0.15, Math.min(H * 0.56, H - 0.25));
                const outerShape = new THREE.Shape();
                outerShape.moveTo(-L / 2, -H / 2);
                outerShape.lineTo(L / 2, -H / 2);
                outerShape.lineTo(L / 2, H / 2);
                outerShape.lineTo(-L / 2, H / 2);
                outerShape.closePath();

                const hole = new THREE.Path();
                hole.moveTo(-winW / 2, -winH / 2);
                hole.lineTo(-winW / 2, winH / 2);
                hole.lineTo(winW / 2, winH / 2);
                hole.lineTo(winW / 2, -winH / 2);
                hole.closePath();
                outerShape.holes.push(hole);

                const wallGeo = trackResource(new THREE.ExtrudeGeometry(outerShape, {
                    depth: t,
                    bevelEnabled: false
                }));
                wallGeo.translate(0, 0, -t / 2);
                wallGeo.rotateX(-Math.PI / 2);

                const pivot = new THREE.Group();
                pivot.position.set(0, 0, W / 2);
                const wallMesh = new THREE.Mesh(wallGeo, mats.outerMat);
                wallMesh.position.set(0, 0, H / 2);
                wallMesh.castShadow = true;
                wallMesh.receiveShadow = true;

                const edgesGeo = trackResource(new THREE.EdgesGeometry(wallGeo));
                const lines = new THREE.LineSegments(edgesGeo, mats.edgeMat);
                lines.name = 'panel-edge';
                lines.visible = showCreaseLines;
                wallMesh.add(lines);

                const glassGeo = trackResource(new THREE.PlaneGeometry(winW, winH));
                const glassMat = trackResource(new THREE.MeshPhysicalMaterial({
                    color: 0xdff4ff,
                    transparent: true,
                    opacity: 0.36,
                    roughness: 0.08,
                    metalness: 0,
                    side: THREE.DoubleSide
                }));
                const glassMesh = new THREE.Mesh(glassGeo, glassMat);
                glassMesh.rotation.x = -Math.PI / 2;
                wallMesh.add(glassMesh);

                pivot.add(wallMesh);
                root.add(pivot);
                frontWall = {
                    pivot,
                    mesh: wallMesh,
                    setFoldAngle(rad) { pivot.rotation.x = -rad; }
                };
            } else {
                frontWall = addF(root, L, W, L, H, 'front');
                addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });
                const cornerW = Math.min(H * 0.78, L * 0.22);
                const tabLF = addF(leftWall.mesh, H, W, H * 0.88, cornerW, 'front');
                const tabRF = addF(rightWall.mesh, H, W, H * 0.88, cornerW, 'front');
                const tabLB = addF(leftWall.mesh, H, W, H * 0.88, cornerW, 'back');
                const tabRB = addF(rightWall.mesh, H, W, H * 0.88, cornerW, 'back');
                frontWall._cornerTabs = [tabLF, tabRF, tabLB, tabRB];
            }

            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const frontFlap = addF(topLid.mesh, L, W, L * 0.82, H * 0.48, 'back');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W), visible: showLabels });

            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.50);
                const pTabs = smoothRange(p, 0.22, 0.65);
                const pLid = smoothRange(p, 0.45, 0.88);
                const pLock = smoothRange(p, 0.72, 1.0);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                if (frontWall._cornerTabs) {
                    frontWall._cornerTabs.forEach((tab) => tab.setFoldAngle(pTabs * (Math.PI / 2)));
                }
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                frontFlap.setFoldAngle(pLock * (Math.PI / 2));
                root.position.y = t / 2;
            };
        } else if (modelId === 'square-gift-box') {
            const baseGroup = new THREE.Group();
            const lidGroup = new THREE.Group();
            root.add(baseGroup, lidGroup);
            const baseH = H * 0.85;
            const lidH = H * 0.55;
            const lidL = L + t * 2.6;
            const lidW = W + t * 2.6;

            const basePanel = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            baseGroup.add(basePanel);
            addLabelToPanel(basePanel, 'Alas', { scale: labelScaleForPanel(L, W), visible: showLabels });
            const bF = addF(baseGroup, L, W, L, baseH, 'front');
            const bB = addF(baseGroup, L, W, L, baseH, 'back');
            const bL = addF(baseGroup, L, W, baseH, W, 'left');
            const bR = addF(baseGroup, L, W, baseH, W, 'right');
            addLabelToPanel(bF.mesh, 'Depan', { scale: labelScaleForPanel(L, baseH), visible: showLabels });

            const lidPanel = makeCardboardPanel(lidL, lidW, t, mats, showCreaseLines);
            lidGroup.add(lidPanel);
            addLabelToPanel(lidPanel, 'Tutup', { scale: labelScaleForPanel(lidL, lidW), visible: showLabels });
            const lF = addF(lidGroup, lidL, lidW, lidL, lidH, 'front');
            const lB = addF(lidGroup, lidL, lidW, lidL, lidH, 'back');
            const lL = addF(lidGroup, lidL, lidW, lidH, lidW, 'left');
            const lR = addF(lidGroup, lidL, lidW, lidH, lidW, 'right');

            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.55);
                const pFlip = smoothRange(p, 0.5, 0.8);
                const pClose = smoothRange(p, 0.75, 1.0);
                bF.setFoldAngle(pFold * (Math.PI / 2));
                bB.setFoldAngle(pFold * (Math.PI / 2));
                bL.setFoldAngle(pFold * (Math.PI / 2));
                bR.setFoldAngle(pFold * (Math.PI / 2));
                lF.setFoldAngle(pFold * (Math.PI / 2));
                lB.setFoldAngle(pFold * (Math.PI / 2));
                lL.setFoldAngle(pFold * (Math.PI / 2));
                lR.setFoldAngle(pFold * (Math.PI / 2));

                const spreadX = (L * 0.74) * (1 - pClose);
                baseGroup.position.x = -spreadX;
                lidGroup.position.x = spreadX;
                lidGroup.rotation.x = pFlip * Math.PI;
                const clearHeight = baseH + lidH * 0.45 + 0.15;
                const closedY = baseH + t * 1.3;
                lidGroup.position.y = pFlip * clearHeight + pClose * (closedY - clearHeight);
                root.position.y = t / 2;
            };
        }

        activeAssembly = {
            root,
            updateFold: (p) => {
                root.position.set(0, 0, 0);
                updateFn(p);
                recenterHorizontal();
            },
            dims: { l: L, w: W, h: H }
        };
        scene.add(root);
        activeAssembly.updateFold(fold);

        const targetY = H / 2;
        const deltaY = targetY - controls.target.y;
        controls.target.set(0, targetY, 0);
        camera.position.y += deltaY;
        controls.update();

        return activeAssembly;
    }

    function setFold(fold) {
        if (activeAssembly) activeAssembly.updateFold(fold);
    }

    function setCreaseVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-edge') obj.visible = visible;
        });
    }

    function setLabelsVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-label') obj.visible = visible;
        });
    }

    function setCameraPreset(preset) {
        const centerY = activeAssembly ? activeAssembly.dims.h / 2 : 0.4;
        const span = activeAssembly ? Math.max(activeAssembly.dims.l, activeAssembly.dims.w, activeAssembly.dims.h) : 3.5;
        const dist = Math.max(5.5, span * 2.25);
        controls.target.set(0, centerY, 0);

        if (preset === 'front') {
            camera.position.set(0, centerY + dist * 0.14, dist);
        } else if (preset === 'top') {
            camera.position.set(0, centerY + dist * 1.3, 0.2);
        } else if (preset === 'side') {
            camera.position.set(dist, centerY + dist * 0.14, 0);
        } else {
            camera.position.set(dist * 0.78, centerY + dist * 0.62, dist * 0.92);
        }
        controls.update();
    }

    function zoomBy(factor) {
        const dir = camera.position.clone().sub(controls.target);
        const nextLen = Math.max(controls.minDistance, Math.min(controls.maxDistance, dir.length() * factor));
        dir.setLength(nextLen);
        camera.position.copy(controls.target).add(dir);
        controls.update();
    }

    function setSceneTheme(themeKey) {
        scene.remove(gridHelper);
        gridHelper.dispose();
        const colors = themeKey === 'gelap'
            ? [0x3b443e, 0x262c28]
            : themeKey === 'hangat'
                ? [0xd6c7b0, 0xe8dfd0]
                : [0xd4d6cf, 0xe7e8e2];
        gridHelper = new THREE.GridHelper(44, 44, colors[0], colors[1]);
        gridHelper.position.y = -0.004;
        scene.add(gridHelper);
    }

    function resetCamera() {
        setCameraPreset('isometric');
    }

    function captureSnapshot() {
        controls.update();
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL('image/png');
    }

    function handleResize() {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    window.addEventListener('resize', handleResize);

    return {
        buildBox,
        setFold,
        setCreaseVisible,
        setLabelsVisible,
        setCameraPreset,
        zoomBy,
        setSceneTheme,
        resetCamera,
        captureSnapshot,
        renderFrame() {
            controls.update();
            renderer.render(scene, camera);
        }
    };
}
