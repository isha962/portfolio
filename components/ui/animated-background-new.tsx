"use client"

import { Canvas } from "@react-three/fiber"
import { ShaderPlane, EnergyRing } from "./background-paper-shaders"
import { Suspense } from "react"

function BackgroundContent() {
  return (
    <>
      <ShaderPlane position={[0, 0, -1]} color1="#0a0e27" color2="#1a1a3e" />
      <ShaderPlane position={[2, 1, -0.5]} color1="#1a1a3e" color2="#2a2a4e" />
      <ShaderPlane position={[-2, -1, -0.3]} color1="#0a0e27" color2="#1a1a3e" />
      <EnergyRing radius={1.5} position={[0, 0, 0]} />
      <EnergyRing radius={2.5} position={[1, 0.5, -0.2]} />
    </>
  )
}

export default function AnimatedBackgroundNew() {
  return (
    <div className="w-full h-full absolute inset-0 bg-black">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 75 }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <BackgroundContent />
        </Suspense>
      </Canvas>
      
      {/* Overlay gradients for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none" />
    </div>
  )
}
