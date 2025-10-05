'use client'

import { Canvas } from '@react-three/fiber'
import { Sky, PointerLockControls } from '@react-three/drei'
import { Ground } from './Ground'
import { Player } from './Player'
import { Physics } from '@react-three/cannon'
import { Cube } from './Cube'

export function Scene() {
  return (
    <Canvas style={{ height: '100vh', width: '100vw' }} shadows>
      <Sky sunPosition={[100, 20, 100]} />
      <ambientLight intensity={0.5} />
      <pointLight castShadow position={[10, 10, 10]} />
      <Physics gravity={[0, -30, 0]}>
        <Ground />
        <Player />
        <Cube position={[0, 0.5, -5]} />
        <Cube position={[2, 0.5, -5]} />
        <Cube position={[-2, 0.5, -5]} />
        <Cube position={[0, 1.5, -5]} />
      </Physics>
      <PointerLockControls />
    </Canvas>
  )
}
