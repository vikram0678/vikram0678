import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Compass, RotateCw, Box } from 'lucide-react';

const ThreeNeuralScene = ({
  isTraining = true,
  learningRate = 0.001,
  activeSection = 'architecture',
  themeMode = 'light',
}) => {
  const mountRef = useRef(null);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const sceneRefs = useRef({
    camera: null,
    setPresetView: null,
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 700;

    // Scene setup with light or dark fog
    const scene = new THREE.Scene();
    const isLight = themeMode === 'light';
    scene.fog = new THREE.FogExp2(isLight ? 0xf8fafc : 0x04060d, 0.024);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 16);
    sceneRefs.current.camera = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isLight ? 1.05 : 1.3;
    container.appendChild(renderer.domElement);

    // Root Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 1.4 : 0.6);
    scene.add(ambientLight);

    const mainLight1 = new THREE.PointLight(isLight ? 0x0284c7 : 0x00f5ff, isLight ? 5 : 4, 40);
    mainLight1.position.set(8, 12, 12);
    scene.add(mainLight1);

    const mainLight2 = new THREE.PointLight(isLight ? 0x7c3aed : 0xa855f7, isLight ? 5 : 4, 40);
    mainLight2.position.set(-8, -10, -8);
    scene.add(mainLight2);

    const mainLight3 = new THREE.PointLight(isLight ? 0x059669 : 0x10b981, 3, 30);
    mainLight3.position.set(0, 12, -5);
    scene.add(mainLight3);

    // Node & Synaptic Definitions
    const particles = [];
    const orbitalRings = [];

    const layers = [
      { name: 'Input Layer', count: 4, x: -7.5, color: isLight ? 0x0284c7 : 0x00f5ff, radius: 0.38 },
      { name: 'Attention Heads', count: 6, x: -2.5, color: isLight ? 0x2563eb : 0x38bdf8, radius: 0.44 },
      { name: 'Feed-Forward MLP', count: 6, x: 2.5, color: isLight ? 0x7c3aed : 0xa855f7, radius: 0.44 },
      { name: 'Inference Head', count: 3, x: 7.5, color: isLight ? 0x059669 : 0x10b981, radius: 0.5 },
    ];

    const nodeGeometry = new THREE.SphereGeometry(1, 28, 28);
    const haloGeometry = new THREE.SphereGeometry(1.4, 16, 16);

    const layerNodePositions = [];

    layers.forEach((layer, lIdx) => {
      const positions = [];
      const totalH = (layer.count - 1) * 2.2;
      const startY = totalH / 2;

      for (let i = 0; i < layer.count; i++) {
        const y = startY - i * 2.2;
        const z = Math.sin(i * 1.5 + lIdx) * 1.2;
        const pos = new THREE.Vector3(layer.x, y, z);
        positions.push(pos);

        // Core Node
        const coreMat = new THREE.MeshStandardMaterial({
          color: layer.color,
          emissive: layer.color,
          emissiveIntensity: isLight ? 0.45 : 0.85,
          roughness: 0.2,
          metalness: 0.7,
          wireframe: wireframeMode,
        });
        const nodeMesh = new THREE.Mesh(nodeGeometry, coreMat);
        nodeMesh.scale.setScalar(layer.radius);
        nodeMesh.position.copy(pos);
        rootGroup.add(nodeMesh);

        // Halo
        const haloMat = new THREE.MeshBasicMaterial({
          color: layer.color,
          transparent: true,
          opacity: isLight ? 0.25 : 0.18,
          wireframe: true,
        });
        const haloMesh = new THREE.Mesh(haloGeometry, haloMat);
        haloMesh.scale.setScalar(layer.radius);
        haloMesh.position.copy(pos);
        rootGroup.add(haloMesh);

        // Attention rings
        if (lIdx === 1 && (i === 2 || i === 3)) {
          const ringGeo = new THREE.RingGeometry(0.8, 0.88, 32);
          const ringMat = new THREE.MeshBasicMaterial({
            color: isLight ? 0x2563eb : 0x38bdf8,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: isLight ? 0.45 : 0.35,
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.position.copy(pos);
          rootGroup.add(ringMesh);
          orbitalRings.push(ringMesh);
        }
      }
      layerNodePositions.push(positions);
    });

    // Synapses & Particles
    for (let l = 0; l < layerNodePositions.length - 1; l++) {
      const currentLayer = layerNodePositions[l];
      const nextLayer = layerNodePositions[l + 1];

      currentLayer.forEach((from) => {
        nextLayer.forEach((to) => {
          const curve = new THREE.LineCurve3(from, to);
          const linePoints = curve.getPoints(12);
          const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
          const lineMat = new THREE.LineBasicMaterial({
            color: isLight ? 0x94a3b8 : l === 0 ? 0x00f5ff : 0xa855f7,
            transparent: true,
            opacity: isLight ? 0.25 : 0.12,
          });
          const line = new THREE.Line(lineGeo, lineMat);
          rootGroup.add(line);

          if (Math.random() > 0.45) {
            const pGeo = new THREE.SphereGeometry(0.09, 10, 10);
            const pMat = new THREE.MeshBasicMaterial({
              color: isLight ? 0x0284c7 : 0x00f5ff,
            });
            const pMesh = new THREE.Mesh(pGeo, pMat);
            rootGroup.add(pMesh);

            particles.push({
              mesh: pMesh,
              from,
              to,
              progress: Math.random(),
              speed: 0.009 + Math.random() * 0.015,
            });
          }
        });
      });
    }

    // Ambient Stardust
    const dustCount = 300;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);

    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 35;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      dustColors[i * 3] = isLight ? 0.2 : 0.0;
      dustColors[i * 3 + 1] = isLight ? 0.5 : 0.8;
      dustColors[i * 3 + 2] = 1.0;
    }

    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.35 : 0.45,
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    rootGroup.add(dustParticles);

    // Mouse Interaction
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    const rotationTarget = { x: 0.05, y: 0 };

    const handleMouseDown = (e) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - prevMouse.x;
        const deltaY = e.clientY - prevMouse.y;
        rotationTarget.y += deltaX * 0.005;
        rotationTarget.x += deltaY * 0.005;
        prevMouse = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    sceneRefs.current.setPresetView = (preset) => {
      if (preset === 'front') {
        rotationTarget.x = 0;
        rotationTarget.y = 0;
        camera.position.set(0, 0, 16);
      } else if (preset === 'iso') {
        rotationTarget.x = 0.25;
        rotationTarget.y = 0.55;
        camera.position.set(0, 2, 17);
      } else if (preset === 'top') {
        rotationTarget.x = 1.2;
        rotationTarget.y = 0;
        camera.position.set(0, 16, 4);
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      if (autoRotate && !isDragging) {
        rotationTarget.y += 0.0018;
      }

      rootGroup.rotation.y += (rotationTarget.y - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (rotationTarget.x - rootGroup.rotation.x) * 0.06;

      const speedMult = (isTraining ? 1.6 : 0.4) * (1 + learningRate * 60);
      particles.forEach((p) => {
        p.progress += p.speed * speedMult;
        if (p.progress > 1) p.progress = 0;
        p.mesh.position.lerpVectors(p.from, p.to, p.progress);
      });

      orbitalRings.forEach((ring, idx) => {
        ring.rotation.x = time * (1 + idx * 0.3);
        ring.rotation.y = time * 0.8;
      });

      dustParticles.rotation.y = time * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', handleResize);

      if (container && dom) {
        container.removeChild(dom);
      }
      renderer.dispose();
    };
  }, [learningRate, isTraining, wireframeMode, autoRotate, activeSection, themeMode]);

  const isLight = themeMode === 'light';

  return (
    <div className={`w-full h-full relative overflow-hidden select-none ${
      isLight 
        ? 'bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#ffffff]' 
        : 'bg-gradient-to-b from-[#04060d] via-[#050814] to-[#04060d]'
    }`}>
      {/* 3D WebGL Canvas Mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating 3D HUD Camera & Preset Controls */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 font-mono text-[10px]">
        <div className={`px-3 py-1.5 rounded-xl border backdrop-blur-md flex items-center gap-2 shadow-sm ${
          isLight
            ? 'bg-white/80 border-slate-200 text-slate-800'
            : 'bg-black/70 border-cyan-500/25 text-cyan-300 shadow-lg'
        }`}>
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
              isLight ? 'bg-sky-500' : 'bg-cyan-400'
            }`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${
              isLight ? 'bg-sky-600' : 'bg-cyan-500'
            }`}></span>
          </span>
          <span className="font-semibold uppercase tracking-wider">3D Transformer Lattice</span>
        </div>

        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`px-2.5 py-1.5 rounded-xl border backdrop-blur-md transition-all cursor-pointer flex items-center gap-1 ${
            isLight
              ? autoRotate
                ? 'bg-sky-50 border-sky-300 text-sky-700 font-bold'
                : 'bg-white/80 border-slate-200 text-slate-600 hover:text-slate-900'
              : autoRotate
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                : 'bg-black/60 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
          title="Toggle Auto Rotation"
        >
          <RotateCw size={12} className={autoRotate ? 'animate-spin' : ''} />
          <span>Orbit</span>
        </button>

        <button
          onClick={() => setWireframeMode(!wireframeMode)}
          className={`px-2.5 py-1.5 rounded-xl border backdrop-blur-md transition-all cursor-pointer flex items-center gap-1 ${
            isLight
              ? wireframeMode
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                : 'bg-white/80 border-slate-200 text-slate-600 hover:text-slate-900'
              : wireframeMode
                ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                : 'bg-black/60 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
          title="Toggle Wireframe Mesh"
        >
          <Box size={12} />
          <span>Wire</span>
        </button>
      </div>

      {/* View Presets */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 font-mono text-[10px]">
        <span className="text-slate-400 mr-1 hidden sm:inline">Cam:</span>
        {['front', 'iso', 'top'].map((preset) => (
          <button
            key={preset}
            onClick={() => sceneRefs.current.setPresetView?.(preset)}
            className={`px-2 py-1 rounded-lg border transition-colors cursor-pointer capitalize ${
              isLight
                ? 'bg-white/90 hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-sky-600'
                : 'bg-black/60 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-cyan-300'
            }`}
          >
            {preset === 'front' ? 'Front' : preset === 'iso' ? 'Isometric' : 'Planar'}
          </button>
        ))}
      </div>

      {/* Interactive Orbit Hint */}
      <div className={`absolute bottom-4 right-4 z-20 hidden sm:flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-lg border pointer-events-none ${
        isLight
          ? 'text-slate-500 bg-white/70 border-slate-200'
          : 'text-slate-500 bg-black/40 border-slate-800/80'
      }`}>
        <Compass size={11} className={isLight ? 'text-sky-600' : 'text-cyan-400'} />
        <span>Click & drag to rotate</span>
      </div>
    </div>
  );
};

export default ThreeNeuralScene;
