"use client";

import { useEffect, useRef, useState } from "react";
import { MAIL } from "./contactInfo";

// 最初の連絡に添えてもらう項目（ボタンのメール本文と、下の案内で共通）
const ITEMS = ["目的・使う場所", "尺と本数", "素材の有無と形式", "ご希望の日程", "参考URL"];

const MAILTO =
    `mailto:${MAIL}?subject=${encodeURIComponent("映像制作のご相談")}` +
    `&body=${encodeURIComponent(`${ITEMS.map((item) => `${item}：`).join("\r\n")}\r\n\r\n（分かる範囲で大丈夫です）`)}`;

const buttonClass =
    "inline-flex min-h-11 items-center border px-3 text-xs transition-colors duration-300 cursor-pointer";

export default function MailActions() {
    const [status, setStatus] = useState("");
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        let message = "コピーしました";
        try {
            await navigator.clipboard.writeText(MAIL);
        } catch {
            message = "コピーできませんでした";
        }
        clearTimeout(timer.current);
        setStatus(message);
        timer.current = setTimeout(() => setStatus(""), 2500);
    };

    return (
        <div className="space-y-4">
            <p className="text-xs text-white/55 leading-relaxed">
                メールでのご相談：
                <a
                    href={`mailto:${MAIL}`}
                    className="ml-1 inline-block py-4 -my-4 text-white/80 underline decoration-[#008080]/60 underline-offset-4 hover:text-white"
                >
                    {MAIL}
                </a>
            </p>
            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    onClick={copy}
                    className={`${buttonClass} border-[#00b3b3]/70 text-white hover:border-[#00b3b3]`}
                >
                    アドレスをコピー
                </button>
                <a href={MAILTO} className={`${buttonClass} border-white/25 text-white/85 hover:border-[#00b3b3] hover:text-white`}>
                    項目入りでメールアプリを開く
                </a>
                <span role="status" className="text-xs text-[#00b3b3]">
                    {status}
                </span>
            </div>
            <p className="text-xs leading-relaxed text-white/75">
                メールに添えていただきたい内容
                <span className="inline-block">（未定の項目は空欄で構いません）</span>
                <span className="mt-1 block">
                    {ITEMS.map((item, i) => (
                        <span key={item} className="inline-block">
                            {item}
                            {i < ITEMS.length - 1 && "／"}
                        </span>
                    ))}
                </span>
            </p>
        </div>
    );
}
