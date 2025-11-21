import React from 'react'
import LightRays from './components/LightRays'
import DecryptedText from './components/DecryptedHeading'
import FallingTangerines from './components/FallingTangerines'
import FloatingStars from "./components/FloatingStars";

export default function App() {
  return (
    <div className="app-root">
      {/* Light rays background (WebGL) */}
      <LightRays raysColor="#ffcc66" followMouse={true} />

      {/* Falling tangerine emoji */}
      <FallingTangerines />
      {/* <FallingStars /> */}

      {/* Center container */}
      <div className="centered">
        <div className="text-box">

          {/* Animated Heading */}
          <DecryptedText
            text={"Happy Birthday Trishika 🎉"}
            speed={180}
            maxIterations={10}
            className="decrypted"
            encryptedClassName="encrypted"
          />

          {/* Sub-line */}
          <p className="subline">
            May your new chapter be filled with soft stars and warm lights.
          </p>

        </div>
      </div>
    </div>
  )
}
