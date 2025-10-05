'use client'

import { useBox } from '@react-three/cannon'

interface CubeProps {
  position: [number, number, number]
}

export function Cube({ position }: CubeProps) {
  const [ref] = useBox(() => ({
    type: 'Static',
    position,
  }))

  return (
    <mesh ref={ref} castShadow>
      <boxGeometry />
      <meshStandardMaterial color="white" />
    </mesh>
  )
}
