export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white relative overflow-hidden px-4 font-sans">
      {/* Premium ambient light shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Glassmorphic main container */}
      <main className="relative z-10 flex flex-col items-center max-w-2xl text-center backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-10 md:p-16 shadow-2xl transition-all duration-500 hover:border-white/20">
        {/* Animated availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-amber-400 text-xs font-medium tracking-wide mb-8 shadow-inner">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          Currently in Development
        </div>

        {/* Heading using Cormorant Garamond */}
        <h1 className="text-5xl md:text-7xl font-heading font-normal tracking-tight bg-gradient-to-r from-amber-200 via-white to-amber-100 bg-clip-text text-transparent mb-6">
          mysunrose.com
        </h1>

        {/* Tagline / Subtitle using DM Sans */}
        <p className="text-xl md:text-2xl font-light text-zinc-300 max-w-lg leading-relaxed mb-8">
          A new premium digital experience is unfolding. We are preparing something truly radiant.
        </p>

        {/* Elegant divider */}
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent mb-8" />

        {/* Footer label / Coming soon banner */}
        <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400/80">
          Coming Soon • Stay Tuned
        </div>
      </main>
    </div>
  );
}
