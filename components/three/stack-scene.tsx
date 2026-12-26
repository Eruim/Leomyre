'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  PresentationControls,
  RoundedBox,
} from '@react-three/drei'
import type { Group } from 'three'

type StackSceneProps = {
  active?: boolean
  reduced?: boolean
  draggable?: boolean
}

const STACK_ROTATION: [number, number, number] = [0.15, -0.6, 0.04]
const CALM_FLOAT = { floatIntensity: 0, rotationIntensity: 0, speed: 0 }

function Slab({
  position,
  size,
  rotation = 0,
  radius = 0.15,
  children,
}: {
  position: [number, number, number]
  size: [number, number, number]
  rotation?: number
  radius?: number
  children: React.ReactNode
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RoundedBox args={size} radius={radius} smoothness={4}>
        {children}
      </RoundedBox>
    </group>
  )
}

function StackModel({ reduced }: { reduced: boolean }) {
  const sway = useRef<Group>(null)

  useFrame((state) => {
    if (!sway.current || reduced) return
    const t = state.clock.getElapsedTime()
    sway.current.rotation.y = Math.sin(t * 0.34) * 0.09
    sway.current.rotation.x = Math.sin(t * 0.26) * 0.025
  })

  const float = reduced ? CALM_FLOAT : { floatIntensity: 0.5, rotationIntensity: 0.16, speed: 1.25 }

  return (
    <group ref={sway}>
      <Float {...float}>
        {/* Socle : l'infrastructure */}
        <Slab position={[0, -1.16, 0]} rotation={0.06} radius={0.18} size={[3.3, 0.46, 2.35]}>
          <meshPhysicalMaterial
            color="#14161c"
            roughness={0.42}
            metalness={0.18}
            clearcoat={0.35}
            clearcoatRoughness={0.35}
          />
        </Slab>

        {/* Données */}
        <Slab position={[-0.12, -0.63, 0.08]} rotation={-0.12} radius={0.15} size={[2.85, 0.36, 2.0]}>
          <meshPhysicalMaterial color="#e7e3d9" roughness={0.62} metalness={0} clearcoat={0.12} />
        </Slab>

        {/* API */}
        <Slab position={[0.15, -0.15, -0.04]} rotation={0.16} radius={0.15} size={[2.35, 0.36, 1.6]}>
          <meshPhysicalMaterial
            color="#272b36"
            roughness={0.4}
            metalness={0.12}
            clearcoat={0.4}
            clearcoatRoughness={0.3}
          />
        </Slab>

        {/* Interface */}
        <group position={[-0.05, 0.38, 0.06]} rotation={[0, -0.08, 0]}>
          <RoundedBox args={[1.8, 0.44, 1.22]} radius={0.15} smoothness={4}>
            <meshPhysicalMaterial
              color="#2743e3"
              roughness={0.28}
              metalness={0.05}
              clearcoat={0.9}
              clearcoatRoughness={0.18}
            />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.07, 0.16]} radius={0.035} smoothness={3} position={[-0.32, 0.24, 0.34]}>
            <meshStandardMaterial color="#fbfaf7" roughness={0.5} />
          </RoundedBox>
          <mesh position={[0.3, 0.262, 0.36]}>
            <sphereGeometry args={[0.06, 24, 24]} />
            <meshStandardMaterial color="#fbfaf7" roughness={0.5} />
          </mesh>
          <mesh position={[0.5, 0.262, 0.36]}>
            <sphereGeometry args={[0.06, 24, 24]} />
            <meshStandardMaterial color="#fbfaf7" roughness={0.5} />
          </mesh>
        </group>
      </Float>

      <Float {...(reduced ? CALM_FLOAT : { floatIntensity: 1.2, rotationIntensity: 0.6, speed: 1.7 })}>
        <mesh position={[2.0, 0.92, 0.35]}>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshPhysicalMaterial color="#2743e3" roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
      </Float>

      <Float {...(reduced ? CALM_FLOAT : { floatIntensity: 0.9, rotationIntensity: 1.2, speed: 1.35 })}>
        <RoundedBox
          args={[0.34, 0.34, 0.34]}
          radius={0.07}
          smoothness={3}
          position={[-1.9, 0.35, -0.45]}
          rotation={[0.5, 0.6, 0.25]}
        >
          <meshPhysicalMaterial color="#14161c" roughness={0.35} metalness={0.15} clearcoat={0.5} />
        </RoundedBox>
      </Float>
    </group>
  )
}

export function StackScene({ active = true, reduced = false, draggable = true }: StackSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.65, 8.6], fov: 33 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      fallback={
        <div className="grid h-full w-full place-items-center px-6 text-center text-sm text-muted-foreground">
          Votre navigateur n’affiche pas la 3D. Les compétences et le parcours restent lisibles ci-dessous.
        </div>
      }
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 7, 5]} intensity={2.1} />
      <directionalLight position={[-6, 2, -4]} intensity={1.2} color="#9aa9ff" />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[4, 4, 4]} scale={[6, 6, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, -4]} scale={[6, 8, 1]} color="#b7c3ff" />
        <Lightformer form="rect" intensity={0.8} position={[0, -4, 3]} scale={[8, 4, 1]} />
      </Environment>

      {draggable ? (
        <PresentationControls
          rotation={STACK_ROTATION}
          polar={[-0.35, 0.3]}
          azimuth={[-0.9, 0.9]}
          speed={1.3}
          cursor
        >
          <StackModel reduced={reduced} />
        </PresentationControls>
      ) : (
        <group rotation={STACK_ROTATION}>
          <StackModel reduced={reduced} />
        </group>
      )}

      <ContactShadows position={[0, -2.05, 0]} opacity={0.3} scale={9} blur={2.6} far={4.5} color="#101114" />
    </Canvas>
  )
}
