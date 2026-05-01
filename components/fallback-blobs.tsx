// Pure CSS gradient blobs used when the 3D scene is unavailable
// (no three.js imports — safe for SSR).
export function FallbackBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 -left-24 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] animate-float-slow" />
      <div className="absolute top-1/3 -right-24 h-[600px] w-[600px] rounded-full bg-accent/15 blur-[140px] animate-float" />
      <div className="absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-primary/15 blur-[120px] animate-float-slow" />
    </div>
  )
}
