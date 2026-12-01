"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRef, useState, useCallback } from "react";
import MailActions from "./MailActions";

export default function Contact() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
    const [isTransitioning, setIsTransitioning] = useState(false);

    const handleContactClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setIsTransitioning(true);
        setTimeout(() => {
            window.open("https://forms.gle/mxucbJBfzUWBCBbb8", "_blank", "noopener,noreferrer");
            setTimeout(() => setIsTransitioning(false), 600);
        }, 700);
    }, []);

    return (
        <>
            <section
                id="contact"
                ref={sectionRef}
                className="relative py-32 md:py-44 px-6 md:px-16 lg:px-24 min-h-[70vh] flex items-center overflow-x-clip [word-break:auto-phrase]"
            >
                <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left: Giant Typography */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <h2 className="text-6xl md:text-7xl lg:text-[8rem] font-black tracking-tighter leading-none text-white/[0.07]">
                            CON
                            <br />
                            TACT
                        </h2>
                    </motion.div>

                    {/* Right: CTA */}
                    <motion.div
                        className="space-y-8 max-w-2xl lg:max-w-none"
                        initial={{ opacity: 0, x: 60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    >
                        <div className="space-y-4">
                            <motion.h3
                                className="text-2xl md:text-3xl font-bold tracking-tight"
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: 0.5, duration: 0.8 }}
                            >
                                映像制作の
                                <span className="text-[#00b3b3] teal-glow-sm">ご相談</span>
                                はこちら
                            </motion.h3>
                            <motion.p
                                className="text-sm text-white/55 leading-relaxed"
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: 0.7, duration: 0.8 }}
                            >
                                映像制作のご相談はメールかフォームから受け付けています。
                                <br />
                                企画段階からのご相談も承っております。
                            </motion.p>
                        </div>

                        {/* Response time notice */}
                        <motion.div
                            className="flex items-center gap-3"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.9, duration: 0.8 }}
                        >
                            <div className="w-2 h-2 rounded-full bg-[#008080] animate-pulse" />
                            <p className="text-xs tracking-wide text-white/55">
                                ご返信の目安は2営業日ほどです
                            </p>
                        </motion.div>

                        {/* CTA Button */}
                        <motion.a
                            href="https://forms.gle/mxucbJBfzUWBCBbb8"
                            onClick={handleContactClick}
                            className="group flex w-full items-center justify-center gap-3 px-6 md:px-10 py-5 bg-[#008080] hover:bg-[#006d6d] text-white font-semibold tracking-wide transition-all duration-500 teal-box-glow hover:shadow-[0_0_40px_rgba(0,128,128,0.5)] cursor-pointer"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 1.1, duration: 0.8 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="text-sm md:text-base">
                                <span className="inline-block">制作のご相談を送る</span>
                                <span className="inline-block">（Googleフォーム）</span>
                            </span>
                            <svg
                                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                            </svg>
                        </motion.a>

                        {/* Email */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 1.3, duration: 0.8 }}
                        >
                            <MailActions />
                        </motion.div>

                        {/* For production companies / corporate clients */}
                        <motion.div
                            className="border border-white/10 p-5"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 1.4, duration: 0.8 }}
                        >
                            <p className="text-[12px] tracking-[0.15em] uppercase text-[#00b3b3]">
                                制作会社・企業のご担当者様へ
                            </p>
                            <dl className="mt-4 space-y-3 text-xs leading-relaxed">
                                <div className="flex gap-4">
                                    <dt className="w-16 shrink-0 text-white/55">対応範囲</dt>
                                    <dd className="text-white/75">
                                        <ul className="space-y-1">
                                            <li>機構・製品の解説CG（Blender）</li>
                                            <li>実写へのCG合成（トラッキング・影・反射・色合わせ）</li>
                                            <li>After Effectsでの解説グラフィック</li>
                                            <li>SNS向けショート</li>
                                            <li>
                                                支給イラスト・漫画原稿のパーツ分解とモーション制作（漫画PVなど）
                                                <p className="mt-2 border-l border-white/20 pl-3">
                                                    <span className="block">漫画PVは、統合画像・レイヤー分けPSDのどちらもご相談ください。</span>
                                                    <span className="block">.aepでの納品・修正もご相談ください（条件は個別に）。</span>
                                                </p>
                                            </li>
                                        </ul>
                                        <p className="mt-2">撮影は行いません。</p>
                                    </dd>
                                </div>
                                <div className="flex gap-4">
                                    <dt className="w-16 shrink-0 text-white/55">ご相談</dt>
                                    <dd className="text-white/75">リモートでの対応を基本とします。</dd>
                                </div>
                                <div className="flex gap-4">
                                    <dt className="w-16 shrink-0 text-white/55">条件</dt>
                                    <dd className="text-white/75">
                                        修正回数・納期・お支払い条件は、事前に書面またはメールで確認します。
                                    </dd>
                                </div>
                            </dl>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 1.5, duration: 0.8 }}
                        >
                            <Link
                                href="/privacy"
                                className="inline-flex min-h-11 items-center text-xs text-white/55 underline underline-offset-4 hover:text-white"
                            >
                                個人情報の取り扱い
                            </Link>
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Page transition overlay */}
            <AnimatePresence>
                {isTransitioning && (
                    <motion.div
                        className="fixed inset-0 z-[9999] bg-[#060606]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, ease: "easeInOut" }}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
