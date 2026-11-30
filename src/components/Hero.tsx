/* eslint-disable @next/next/no-img-element */
// 最初の画面。開いた時点で読めるように、出る順の演出は付けず、静的な HTML のまま表示する。

const navItems = [
    { label: "Profile", href: "#profile" },
    { label: "Works", href: "#works" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
];

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-svh w-full flex flex-col bg-gradient-to-br from-[#0a0a0a] via-[#0d1a1a] to-[#060606] [word-break:auto-phrase]"
        >
            <header className="w-full max-w-2xl lg:max-w-7xl short-land:max-w-4xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between short-land:flex-row short-land:items-center short-land:justify-between px-6 md:px-10 pt-2 md:pt-4 short-land:pt-1">
                <a href="#hero" className="self-start inline-flex items-center min-h-11">
                    <img
                        src="/logo-lockup.svg"
                        alt="85ers（EIGHTYFIVERS）"
                        width={312}
                        height={40}
                        className="w-[186px] md:w-[210px] h-auto"
                    />
                </a>
                <nav className="flex justify-between min-[420px]:justify-start min-[420px]:gap-8 md:gap-6 lg:gap-10">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="inline-flex items-center min-h-11 text-[12px] tracking-[0.1em] min-[360px]:tracking-[0.15em] uppercase text-white/60 hover:text-[#00b3b3] transition-colors duration-300"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            </header>

            <div className="flex-1 w-full max-w-2xl lg:max-w-7xl mx-auto grid lg:grid-cols-12 short-land:max-w-4xl short-land:grid-cols-2 items-center content-center gap-4 min-[360px]:gap-6 lg:gap-10 px-6 md:px-10 py-4 md:py-8 short-land:py-2">
                {/* 狭い画面は画を先に、広い画面は右に置く */}
                <a href="#packaging-machine" className="group block lg:col-span-7 lg:order-2">
                    <img
                        src="/hero/machine-1600.webp"
                        srcSet="/hero/machine-800.webp 800w, /hero/machine-1600.webp 1600w"
                        sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, (min-width: 672px) 592px, calc(100vw - 48px)"
                        width={1600}
                        height={900}
                        fetchPriority="high"
                        alt="横型ピロー包装機の3DCG"
                        className="w-full h-auto border border-white/15 group-hover:border-[#008080] transition-colors duration-300"
                    />
                    <span className="mt-2 block text-[12px] text-white/75 group-hover:text-[#00b3b3] transition-colors duration-300">
                        BtoB 機構解説CG（38秒）を見る →
                    </span>
                </a>
                <div className="lg:col-span-5">
                    <h1 className="text-[22px] min-[360px]:text-[26px] md:text-4xl xl:text-[44px] font-bold leading-[1.45] tracking-[0.04em] text-white">
                        見えない仕組みを
                        <br />
                        可視化する映像制作
                    </h1>
                    <p className="mt-4 text-sm md:text-base leading-relaxed text-white/75">
                        <span className="inline-block">機構・製品の解説モーション／</span>
                        <span className="inline-block">静止画から動かす漫画PV</span>
                    </p>
                    <div className="mt-6 md:mt-8 flex gap-3">
                        <a
                            href="#works"
                            className="flex-1 sm:flex-none sm:min-w-[9rem] md:min-w-[11rem] text-center border border-[#006d6d] bg-[#006d6d] hover:border-[#008080] hover:bg-[#008080] transition-colors duration-300 px-6 py-3.5 text-xs tracking-[0.2em] text-white"
                        >
                            作品を見る
                        </a>
                        <a
                            href="#contact"
                            className="flex-1 sm:flex-none sm:min-w-[9rem] md:min-w-[11rem] text-center border border-white/35 hover:border-[#00b3b3] hover:text-white transition-colors duration-300 px-6 py-3.5 text-xs tracking-[0.2em] text-white/85"
                        >
                            相談する
                        </a>
                    </div>
                    <p className="mt-4 md:mt-6 text-[12px] leading-relaxed text-white/55">
                        <span className="inline-block">東京都｜</span>
                        <span className="inline-block">After Effects／Blender｜</span>
                        <span className="inline-block">撮影は行いません</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
