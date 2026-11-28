"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Profile() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section
            id="profile"
            ref={sectionRef}
            className="relative min-h-screen flex items-center py-32 md:py-44 px-6 md:px-16 lg:px-24 overflow-x-clip [word-break:auto-phrase]"
        >
            {/* Section Label */}
            <motion.div
                className="absolute top-16 left-6 md:left-16"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
            >
                <p className="text-[12px] tracking-[0.4em] uppercase text-[#00b3b3]">
                    About
                </p>
                <p className="text-xs tracking-[0.2em] uppercase text-white/55 mt-1">
                    Profile
                </p>
            </motion.div>

            <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 lg:gap-28 items-center">
                {/* Portrait Photo - top cropped to center the subject */}
                <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="relative aspect-[3/4] w-full max-w-md mx-auto md:mx-0 overflow-hidden">
                        <Image
                            src="/profile.jpg"
                            alt="YUTO - 85ers"
                            fill
                            className="object-cover object-[center_25%] grayscale hover:grayscale-0 transition-all duration-1000"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />
                        {/* Teal accent border */}
                        <motion.div
                            className="absolute -bottom-3 -right-3 w-full h-full border border-[#008080]/20"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.5, duration: 1 }}
                        />
                    </div>
                </motion.div>

                {/* Biography */}
                <motion.div
                    className="space-y-8"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                >
                    <div>
                        <motion.h2
                            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[0.15em]"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            <span className="teal-glow-sm text-[#00b3b3]">YUTO</span>
                        </motion.h2>
                        <motion.p
                            className="mt-2 text-[12px] tracking-[0.15em] md:tracking-[0.12em] uppercase text-white/55"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.7, duration: 0.8 }}
                        >
                            Motion Graphics / 3DCG — 85ers
                        </motion.p>
                    </div>

                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.9, duration: 0.8 }}
                    >
                        <p className="text-sm md:text-base leading-[2] text-white/75 tracking-wide">
                            東京都を拠点に活動。
                            <br />
                            After EffectsとBlenderで機構や仕組みの解説映像を作っています。
                            <br />
                            静止画をパーツに分けて動かす漫画PVも制作しています。
                            <br />
                            撮影は行いません。
                        </p>
                        <p className="text-sm md:text-base leading-[2] text-white/75 tracking-wide">
                            制作は、モデリングからアニメーション、解説グラフィックまで、1人で担当します。
                        </p>
                    </motion.div>

                    <motion.div
                        className="pt-4 border-t border-white/10 space-y-3"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 1.1, duration: 0.8 }}
                    >
                        <div className="flex items-center gap-4">
                            <span className="text-[12px] tracking-[0.2em] uppercase text-white/55 w-24 shrink-0">
                                Location
                            </span>
                            <span className="text-xs text-white/75">東京都</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-[12px] tracking-[0.2em] uppercase text-white/55 w-24 shrink-0">
                                Skills
                            </span>
                            <span className="text-xs text-white/75">
                                After Effects / 3DCG / VFX / Motion Graphics
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-[12px] tracking-[0.2em] uppercase text-white/55 w-24 shrink-0">
                                Service
                            </span>
                            <span className="text-xs text-white/75">
                                企画 / 編集 / CG制作
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
