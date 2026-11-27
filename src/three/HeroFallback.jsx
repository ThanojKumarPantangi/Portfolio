export default function HeroFallback() {
  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[320px] select-none">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#3B82F6]/20 via-[#8B5CF6]/15 to-transparent blur-2xl" />
        <div className="absolute inset-4 rounded-full border border-[#3B82F6]/30 rotate-12" />
        <div className="absolute inset-10 rounded-full border border-[#8B5CF6]/35 -rotate-12" />
        <div className="relative w-28 h-28 rounded-2xl bg-white/90 dark:bg-[#151923]/90 border border-zinc-200 dark:border-white/15 backdrop-blur-xl flex items-center justify-center shadow-2xl">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] opacity-90" />
        </div>
      </div>
    </div>
  );
}

