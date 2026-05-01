"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { FallbackBlobs } from "@/components/fallback-blobs"

// Lazy-load the heavy 3D scene on the client only.
// IMPORTANT: nothing in this file may statically import three.js / @react-three/fiber,
// otherwise Next.js will pull them into the SSR bundle.
const ThreeBackground = dynamic(
  () => import("@/components/three-background").then((m) => m.ThreeBackground),
  {
    ssr: false,
    loading: () => <FallbackBlobs />,
  },
)

// Error boundary so a WebGL/Three.js crash never takes down the page.
type EBState = { hasError: boolean }
class ThreeErrorBoundary extends React.Component<{ children: React.ReactNode }, EBState> {
  state: EBState = { hasError: false }

  static getDerivedStateFromError(): EBState {
    return { hasError: true }
  }

  componentDidCatch(error: unknown) {
    // eslint-disable-next-line no-console
    console.warn("[v0] 3D background crashed, falling back:", error)
  }

  render() {
    if (this.state.hasError) return <FallbackBlobs />
    return this.props.children
  }
}

export function ThreeBackgroundLoader() {
  // If the browser has no WebGL we skip the canvas entirely.
  const [supported, setSupported] = React.useState<boolean | null>(null)

  React.useEffect(() => {
    try {
      const canvas = document.createElement("canvas")
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
      setSupported(!!gl)
    } catch {
      setSupported(false)
    }
  }, [])

  if (supported === false) return <FallbackBlobs />

  return (
    <ThreeErrorBoundary>
      <ThreeBackground />
    </ThreeErrorBoundary>
  )
}
