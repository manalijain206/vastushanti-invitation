import React, { Component, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useTexture } from '@react-three/drei';
import * as THREE from 'three';

/**
 * WebGL त्रुटी आल्यास सुरक्षित फॉलबॅक दर्शवणारी ErrorBoundary
 */
class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function createRadialGlowTexture(innerColor, midColor, outerColor) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.04,
    size / 2,
    size / 2,
    size * 0.5
  );
  gradient.addColorStop(0, innerColor);
  gradient.addColorStop(0.4, midColor);
  gradient.addColorStop(1, outerColor);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * ३डी कोरीव कमळाचे सिंहासन (3D Lotus Sinhasan — फुलांच्या आसनावर अचूक बसण्यासाठी)
 */
function LotusSinhasan3D() {
  const petals = useMemo(() => Array.from({ length: 18 }, (_, i) => (i * Math.PI * 2) / 18), []);

  return (
    <group position={[0, -1.24, 0.04]} scale={[1.08, 1, 0.56]}>
      {/* वरची सुवर्ण किनार असलेली गोलाकार गादी */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[1.05, 1.12, 0.08, 48]} />
        <meshPhysicalMaterial
          color="#d9b058"
          metalness={0.82}
          roughness={0.26}
          clearcoat={0.45}
        />
      </mesh>

      {/* मधला आयव्हरी संगमरवरी कमळ थर */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[1.16, 1.06, 0.14, 48]} />
        <meshPhysicalMaterial
          color="#f7efe0"
          roughness={0.35}
          metalness={0.05}
          clearcoat={0.28}
        />
      </mesh>

      {/* कमळाच्या पाकळ्यांचा ३डी गोलाकार ताटवा */}
      {petals.map((ang, idx) => {
        const px = Math.cos(ang) * 1.13;
        const pz = Math.sin(ang) * 1.13;
        return (
          <group key={idx} position={[px, -0.01, pz]} rotation={[0, -ang + Math.PI / 2, 0]}>
            <mesh rotation={[0.42, 0, 0]} scale={[1.1, 1.35, 0.48]}>
              <sphereGeometry args={[0.13, 12, 12]} />
              <meshPhysicalMaterial
                color={idx % 2 === 0 ? '#fbf5e8' : '#edd59c'}
                roughness={0.34}
                metalness={idx % 2 === 0 ? 0.06 : 0.42}
                clearcoat={0.3}
              />
            </mesh>
          </group>
        );
      })}

      {/* खालचा पायथ्याचा सुवर्ण व संगमरवरी चौथरा */}
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[1.22, 1.28, 0.09, 48]} />
        <meshPhysicalMaterial
          color="#efe3cd"
          roughness={0.38}
          metalness={0.08}
        />
      </mesh>
      <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.21, 0.022, 12, 48]} />
        <meshPhysicalMaterial color="#dfb65e" metalness={0.86} roughness={0.22} />
      </mesh>
    </group>
  );
}

/**
 * मूर्तीमागील ३डी सुवर्ण प्रभामंडळ, कमानदार परिकर व डोक्यावरील ३-स्तरीय छत्र
 */
function AnimatedSacredBackdrop() {
  const chhatraRef = useRef(null);
  const haloOuterRef = useRef(null);
  const haloInnerRef = useRef(null);

  const tiers = useMemo(
    () => [
      { y: 1.54, radius: 0.42, height: 0.13, beads: 22 },
      { y: 1.7, radius: 0.34, height: 0.12, beads: 18 },
      { y: 1.85, radius: 0.25, height: 0.11, beads: 14 }
    ],
    []
  );

  const outerPetals = useMemo(
    () => Array.from({ length: 24 }, (_, i) => (i * Math.PI * 2) / 24),
    []
  );
  const innerRays = useMemo(
    () => Array.from({ length: 16 }, (_, i) => (i * Math.PI * 2) / 16),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (chhatraRef.current) {
      chhatraRef.current.rotation.y = t * 0.34;
      chhatraRef.current.position.y = Math.sin(t * 1.15) * 0.014;
    }
    if (haloOuterRef.current) {
      haloOuterRef.current.rotation.z = t * 0.11;
    }
    if (haloInnerRef.current) {
      haloInnerRef.current.rotation.z = -t * 0.16;
    }
  });

  return (
    <group>
      {/* मूर्तीच्या दोन्ही बाजूंनी सिंहासनावरून उठणारी नाजूक ३डी सुवर्ण तोरण-कमान */}
      <group position={[0, -0.1, -0.22]}>
        {/* डावा व उजवा सुवर्ण स्तंभ */}
        <mesh position={[-1.02, -0.18, 0]}>
          <cylinderGeometry args={[0.024, 0.032, 1.72, 16]} />
          <meshPhysicalMaterial color="#d8ae56" metalness={0.86} roughness={0.24} clearcoat={0.4} />
        </mesh>
        <mesh position={[1.02, -0.18, 0]}>
          <cylinderGeometry args={[0.024, 0.032, 1.72, 16]} />
          <meshPhysicalMaterial color="#d8ae56" metalness={0.86} roughness={0.24} clearcoat={0.4} />
        </mesh>
        {/* स्तंभांवरील गोलाकार सुवर्ण कळस */}
        <mesh position={[-1.02, 0.72, 0]}>
          <sphereGeometry args={[0.052, 16, 16]} />
          <meshPhysicalMaterial color="#edd082" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh position={[1.02, 0.72, 0]}>
          <sphereGeometry args={[0.052, 16, 16]} />
          <meshPhysicalMaterial color="#edd082" metalness={0.88} roughness={0.2} />
        </mesh>
        {/* खांद्यांमागील नाजूक सुवर्ण कमान */}
        <mesh position={[0, 0.68, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[1.02, 0.022, 12, 48, Math.PI]} />
          <meshPhysicalMaterial color="#ddb55d" metalness={0.85} roughness={0.24} />
        </mesh>
      </group>

      {/* मूर्तीच्या डोक्यामागील अ‍ॅनिमेटेड दुहेरी सुवर्ण प्रभामंडळ */}
      <group position={[0, 0.9, -0.24]}>
        <mesh position={[0, 0, -0.02]}>
          <circleGeometry args={[0.56, 48]} />
          <meshStandardMaterial
            color="#f6e3b3"
            emissive="#e2b45a"
            emissiveIntensity={0.25}
            roughness={0.5}
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* बाहेरील फिरणारे सुवर्ण कमल-पाकळी वलय */}
        <group ref={haloOuterRef}>
          <mesh>
            <ringGeometry args={[0.55, 0.595, 56]} />
            <meshStandardMaterial
              color="#e3ba63"
              emissive="#c99538"
              emissiveIntensity={0.42}
              metalness={0.84}
              roughness={0.24}
            />
          </mesh>
          {outerPetals.map((angle, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 0.618, Math.sin(angle) * 0.618, 0]}
              rotation={[0, 0, angle - Math.PI / 2]}
            >
              <coneGeometry args={[0.04, 0.082, 4]} />
              <meshStandardMaterial
                color="#e8c471"
                emissive="#c6963a"
                emissiveIntensity={0.36}
                metalness={0.8}
                roughness={0.26}
              />
            </mesh>
          ))}
        </group>

        {/* आतील विरुद्ध दिशेने फिरणारे सुवर्ण किरण चक्र */}
        <group ref={haloInnerRef} position={[0, 0, 0.01]}>
          <mesh>
            <ringGeometry args={[0.44, 0.464, 48]} />
            <meshStandardMaterial
              color="#f2d68d"
              emissive="#d6a74a"
              emissiveIntensity={0.35}
              transparent
              opacity={0.88}
            />
          </mesh>
          {innerRays.map((angle, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 0.498, Math.sin(angle) * 0.498, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.082, 0.014, 0.005]} />
              <meshStandardMaterial
                color="#edd086"
                emissive="#c9983c"
                emissiveIntensity={0.38}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* मूर्तीच्या डोक्यावरील ३-स्तरीय सुवर्ण छत्र (Chhatra Traya) */}
      <group ref={chhatraRef} position={[0, 0, -0.06]}>
        <mesh position={[0, 1.76, 0]}>
          <cylinderGeometry args={[0.016, 0.022, 0.52, 16]} />
          <meshPhysicalMaterial
            color="#dbb054"
            metalness={0.88}
            roughness={0.22}
            clearcoat={0.55}
          />
        </mesh>

        <mesh position={[0, 2.03, 0]}>
          <sphereGeometry args={[0.04, 18, 18]} />
          <meshPhysicalMaterial
            color="#f2cf78"
            metalness={0.9}
            roughness={0.18}
            clearcoat={0.6}
          />
        </mesh>
        <mesh position={[0, 2.09, 0]}>
          <coneGeometry args={[0.02, 0.075, 16]} />
          <meshPhysicalMaterial color="#f5d585" metalness={0.9} roughness={0.18} />
        </mesh>

        {tiers.map((tier, tIdx) => {
          const beadAngles = Array.from(
            { length: tier.beads },
            (_, bIdx) => (bIdx * Math.PI * 2) / tier.beads
          );
          return (
            <group key={tIdx} position={[0, tier.y, 0]}>
              <mesh>
                <coneGeometry args={[tier.radius, tier.height, 40, 1, true]} />
                <meshPhysicalMaterial
                  color="#dcb155"
                  metalness={0.86}
                  roughness={0.24}
                  clearcoat={0.55}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <mesh position={[0, -tier.height / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[tier.radius, 0.015, 10, 40]} />
                <meshPhysicalMaterial color="#f2cf78" metalness={0.9} roughness={0.18} />
              </mesh>
              {beadAngles.map((ang, bIdx) => {
                const bx = Math.cos(ang) * (tier.radius - 0.01);
                const bz = Math.sin(ang) * (tier.radius - 0.01);
                return (
                  <group key={bIdx} position={[bx, -tier.height / 2 - 0.036, bz]}>
                    <mesh position={[0, 0.014, 0]}>
                      <cylinderGeometry args={[0.005, 0.005, 0.042, 8]} />
                      <meshStandardMaterial color="#e8c16b" metalness={0.85} roughness={0.25} />
                    </mesh>
                    <mesh position={[0, -0.015, 0]}>
                      <sphereGeometry args={[0.015, 10, 10]} />
                      <meshStandardMaterial
                        color="#f8e9c6"
                        emissive="#c99b42"
                        emissiveIntensity={0.24}
                        metalness={0.55}
                        roughness={0.2}
                      />
                    </mesh>
                  </group>
                );
              })}
            </group>
          );
        })}
      </group>
    </group>
  );
}

/**
 * भरीव ३डी श्री मल्लिनाथ भगवान मूर्ती (समोरील शिल्प + मागील बाजूचे गोलाकार शिल्प ज्यामुळे कटआउट दिसत नाही)
 */
function TirthankarMurti({ pointerRef }) {
  const groupRef = useRef(null);
  const haloRef = useRef(null);

  const [albedo, depth, normal] = useTexture([
    '/assets/tirthankar_albedo.png',
    '/assets/tirthankar_depth.png',
    '/assets/tirthankar_normal.png'
  ]);

  const { gl } = useThree();

  useEffect(() => {
    const maxAnisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
    albedo.colorSpace = THREE.SRGBColorSpace;
    albedo.anisotropy = maxAnisotropy;
    albedo.needsUpdate = true;

    depth.colorSpace = THREE.NoColorSpace;
    depth.anisotropy = maxAnisotropy;
    depth.needsUpdate = true;

    normal.colorSpace = THREE.NoColorSpace;
    normal.anisotropy = maxAnisotropy;
    normal.needsUpdate = true;
  }, [albedo, depth, normal, gl]);

  const haloTexture = useMemo(
    () =>
      createRadialGlowTexture(
        'rgba(255, 246, 218, 0.85)',
        'rgba(223, 184, 102, 0.34)',
        'rgba(223, 184, 102, 0)'
      ),
    []
  );

  const shadowTexture = useMemo(
    () =>
      createRadialGlowTexture(
        'rgba(48, 36, 20, 0.5)',
        'rgba(78, 58, 34, 0.16)',
        'rgba(78, 58, 34, 0)'
      ),
    []
  );

  useEffect(() => {
    return () => {
      haloTexture.dispose();
      shadowTexture.dispose();
    };
  }, [haloTexture, shadowTexture]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const pointerX = pointerRef.current.x;
    const pointerY = pointerRef.current.y;

    if (groupRef.current) {
      const targetRotY = Math.sin(t * 0.42) * 0.065 + pointerX * 0.09;
      const targetRotX = Math.cos(t * 0.32) * 0.018 - pointerY * 0.035;

      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotY,
        3.4,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        3.4,
        delta
      );
    }

    if (haloRef.current) {
      const pulse = 1 + Math.sin(t * 0.85) * 0.03;
      haloRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* डोक्यामागील मऊ सुवर्ण तेज */}
      <mesh ref={haloRef} position={[0, 0.9, -0.38]}>
        <planeGeometry args={[2.55, 2.55]} />
        <meshBasicMaterial
          map={haloTexture}
          transparent
          depthWrite={false}
          opacity={0.82}
        />
      </mesh>

      {/* ३डी कमळ सिंहासन */}
      <LotusSinhasan3D />

      {/* मूर्तीमागील अ‍ॅनिमेटेड सुवर्ण तोरण, प्रभामंडळ व डोक्यावरील ३-स्तरीय छत्र */}
      <AnimatedSacredBackdrop />

      {/* ३डी मूर्ती: समोरील भरीव शिल्प */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[3.04, 3.04, 220, 220]} />
        <meshPhysicalMaterial
          map={albedo}
          normalMap={normal}
          normalScale={[0.28, 0.28]}
          displacementMap={depth}
          displacementScale={0.28}
          displacementBias={-0.06}
          alphaTest={0.48}
          roughness={0.34}
          metalness={0.08}
          clearcoat={0.36}
          clearcoatRoughness={0.26}
          reflectivity={0.62}
          envMapIntensity={0.68}
        />
      </mesh>

      {/* ३डी मूर्तीची मागील गोलाकार पाषाण बाजू (ज्यामुळे बाजूने पाहिले असता कटआउट दिसणार नाही) */}
      <mesh position={[0, 0, -0.01]} rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]}>
        <planeGeometry args={[3.04, 3.04, 140, 140]} />
        <meshPhysicalMaterial
          map={albedo}
          color="#1d1b18"
          displacementMap={depth}
          displacementScale={0.2}
          displacementBias={-0.05}
          alphaTest={0.5}
          roughness={0.4}
          metalness={0.08}
          clearcoat={0.28}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* सिंहासनावरील पायांखालील सौम्य सावली */}
      <mesh position={[0, -1.16, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 0.88]} />
        <meshBasicMaterial
          map={shadowTexture}
          transparent
          depthWrite={false}
          opacity={0.52}
        />
      </mesh>
    </group>
  );
}

/**
 * मध्यभागी स्थिर आणि शांत कॅमेरा
 */
function SereneCameraRig({ pointerRef }) {
  const { camera } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = Math.sin(t * 0.28) * 0.045 + pointerRef.current.x * 0.08;
    const targetY = 0.25 + Math.cos(t * 0.24) * 0.02 + pointerRef.current.y * 0.04;
    const targetZ = 5.42 + Math.sin(t * 0.2) * 0.04;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2.8, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.8, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 2.8, delta);
    camera.lookAt(0, 0.22, 0);
  });

  return null;
}

/**
 * WebGL नसताना फॉलबॅक
 */
function IdolStaticFallback() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center'
      }}
    >
      <img
        src="/assets/tirthankar_albedo.png"
        alt="श्री मल्लिनाथ भगवान मूर्ती"
        style={{
          width: '100%',
          height: '82%',
          objectFit: 'contain',
          filter: 'drop-shadow(0 12px 18px rgba(58, 44, 24, 0.32))'
        }}
      />
    </div>
  );
}

export default function TirthankarScene() {
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <div
      className="hero-canvas-box"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="३डी श्री मल्लिनाथ भगवान मूर्ती, सिंहासन, प्रभामंडळ व सुवर्ण छत्र"
    >
      <SceneErrorBoundary fallback={<IdolStaticFallback />}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.25, 5.42], fov: 38, near: 0.1, far: 30 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06
          }}
        >
          <ambientLight intensity={1.06} color="#fff9ee" />
          <directionalLight position={[-2.0, 2.8, 3.5]} intensity={1.15} color="#fff5e0" />
          <directionalLight position={[2.4, 1.4, 2.6]} intensity={0.72} color="#eef3ec" />
          <spotLight
            position={[0, 3.4, -1.6]}
            angle={0.85}
            penumbra={0.95}
            intensity={1.55}
            color="#f5ca72"
          />

          <Environment frames={1} resolution={256}>
            <Lightformer
              form="circle"
              intensity={1.75}
              color="#fff6e0"
              position={[-3, 3, 4]}
              scale={4}
            />
            <Lightformer
              form="ring"
              intensity={1.45}
              color="#f2c977"
              position={[0, 4, -2]}
              scale={5}
            />
            <Lightformer
              form="rect"
              intensity={1.0}
              color="#fff9ea"
              position={[3, 2, 3]}
              scale={[3, 4, 1]}
            />
          </Environment>

          <Suspense fallback={null}>
            <TirthankarMurti pointerRef={pointerRef} />
          </Suspense>
          <SereneCameraRig pointerRef={pointerRef} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
