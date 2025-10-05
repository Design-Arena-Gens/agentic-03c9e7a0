'use client'

import { Scene } from '@/components/game/Scene'

export default function Home() {
  return (
    <main className="relative w-screen h-screen">
      <div className="absolute top-0 left-0 z-10 p-4 text-white bg-black bg-opacity-50 rounded-br-lg">
        <h1 className="text-2xl font-bold">Block World</h1>
        <p>Use the arrow keys to move and the mouse to look around.</p>
        <p>Click to lock the cursor.</p>
      </div>
      <Scene />
    </main>
  )
}