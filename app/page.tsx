export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1020] text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">
        <div className="grid w-full gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
              Odd<span className="text-emerald-400">nex</span>
            </h1>

            <p className="mb-6 text-xl text-slate-300">
              Premium betting signals for serious players.
            </p>

            <div className="flex gap-4">
              <button className="rounded-xl bg-emerald-400 px-6 py-3 text-black font-semibold">
                Join Telegram
              </button>

              <button className="rounded-xl border border-white/20 px-6 py-3">
                See Results
              </button>
            </div>

            <div className="mt-10 flex gap-10">
              <div>
                <p className="text-2xl font-bold">68%</p>
                <p className="text-gray-400">Win rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold">1.81</p>
                <p className="text-gray-400">Avg odds</p>
              </div>
              <div>
                <p className="text-2xl font-bold">24/7</p>
                <p className="text-gray-400">Signals</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <p className="text-sm text-emerald-400 mb-2">LIVE SIGNAL</p>

            <h2 className="text-2xl font-bold mb-4">
              Arsenal vs Chelsea
            </h2>

            <div className="flex justify-between mb-4">
              <div>
                <p className="text-gray-400 text-sm">Pick</p>
                <p className="font-semibold">Over 2.5</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Odds</p>
                <p className="font-semibold">1.82</p>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Confidence</p>
              <div className="w-full h-3 bg-gray-700 rounded-full">
                <div className="w-[78%] h-3 bg-emerald-400 rounded-full"></div>
              </div>
              <p className="text-emerald-400 mt-1 text-sm">78%</p>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}