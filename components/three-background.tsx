"use client"

import * as React from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import { useTheme } from "next-themes"
import * as THREE from "three"
import { FallbackBlobs } from "@/components/fallback-blobs"

// ----------------- Floating glass orb -----------------
type OrbProps = {
  position: [number, number, number]
  color: string
  size: number
  rotationSpeed?: number
}

function Orb({ position, color, size, rotationSpeed = 0.2 }: OrbProps) {
  const meshRef = React.useRef<THREE.Mesh>(null!)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * rotationSpeed * 0.5
      meshRef.current.rotation.y += delta * rotationSpeed
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.6}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[size, 4]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.2}
          metalness={0.05}
          transmission={0.7}
          thickness={1.2}
          ior={1.3}
          clearcoat={1}
          clearcoatRoughness={0.15}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  )
}

// ----------------- Floating particles (bokeh) -----------------
function Particles({ count = 400, color }: { count?: number; color: string }) {
  const ref = React.useRef<THREE.Points>(null!)
  const colorObj = React.useMemo(() => new THREE.Color(color), [color])

  // Build the geometry imperatively so we don't depend on the JSX bufferAttribute API,
  // which has changed across R3F + React 19 versions.
  const { geometry, velocities } = React.useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 24
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2
      velocities[i * 3 + 0] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 1] = Math.random() * 0.04 + 0.01
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01
    }
    const geom = new THREE.BufferGeometry()
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    return { geometry: geom, velocities }
  }, [count])

  useFrame(() => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute
    const arr = pos.array as Float32Array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] += velocities[i * 3 + 0]
      arr[i * 3 + 1] += velocities[i * 3 + 1]
      arr[i * 3 + 2] += velocities[i * 3 + 2]
      if (arr[i * 3 + 1] > 9) arr[i * 3 + 1] = -9
      if (arr[i * 3 + 0] > 12) arr[i * 3 + 0] = -12
      if (arr[i * 3 + 0] < -12) arr[i * 3 + 0] = 12
    }
    pos.needsUpdate = true
  })

  // Dispose geometry when component unmounts
  React.useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color={colorObj}
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ----------------- Camera mouse parallax -----------------
function CameraRig() {
  const { camera } = useThree()
  const target = React.useRef({ x: 0, y: 0 })

  React.useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 0.8
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 0.6
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, target.current.x, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -target.current.y, 0.04)
    camera.lookAt(0, 0, 0)
  })

  return null
}

// ----------------- Scene -----------------
function Scene({ isDark }: { isDark: boolean }) {
  const tealColor = isDark ? "#5fc7c0" : "#3a9d97"
  const coralColor = isDark ? "#e89671" : "#d97757"
  const particleColor = isDark ? "#9ee6e0" : "#3a9d97"

  return (
    <>
      <ambientLight intensity={isDark ? 0.4 : 0.7} />
      <directionalLight position={[6, 6, 4]} intensity={isDark ? 0.8 : 1.2} />
      <pointLight position={[-6, -2, 2]} intensity={0.6} color={coralColor} />
      <pointLight position={[6, 4, -2]} intensity={0.5} color={tealColor} />

      <CameraRig />

      <Orb position={[-4.2, 2.4, -1]} color={tealColor} size={1.3} rotationSpeed={0.15} />
      <Orb position={[4.5, -1.8, -3]} color={coralColor} size={1.6} rotationSpeed={0.18} />
      <Orb position={[-2.5, -3, -2]} color={tealColor} size={0.9} rotationSpeed={0.25} />
      <Orb position={[3, 3.2, -4]} color={tealColor} size={0.7} rotationSpeed={0.2} />
      <Orb position={[0.5, 0.2, -5]} color={coralColor} size={1.1} rotationSpeed={0.12} />
      <Orb position={[-5.5, -0.5, -3]} color={coralColor} size={0.6} rotationSpeed={0.3} />

      <Particles count={400} color={particleColor} />

      <fog attach="fog" args={[isDark ? "#0f1a1f" : "#f9f5ee", 6, 18]} />
    </>
  )
}

// ----------------- Public component -----------------
export function ThreeBackground() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const [reduce, setReduce] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduce(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReduce(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  if (!mounted || reduce) {
    return <FallbackBlobs />
  }

  const isDark = resolvedTheme === "dark"

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ contain: "strict" }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 55 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene isDark={isDark} />
      </Canvas>
    </div>
  )
}

// FallbackBlobs lives in `@/components/fallback-blobs` so the loader can import it
// without pulling three.js into the SSR bundle.
