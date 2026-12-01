import type { Metadata } from "next";
import Link from "next/link";
import { MAIL } from "@/components/contactInfo";

const title = "個人情報の取り扱い｜85ers";

export const metadata: Metadata = {
    title,
    alternates: { canonical: "/privacy" },
};

const items = [
    ["受け取る情報", "フォームではお名前・メールアドレス・ご相談内容など（会社名・電話番号・SNSアカウントは任意）。メールではお送りいただいた内容。ご希望でSNSのDMやオンライン打ち合わせなどを使う場合は、そのアカウント名・IDとやりとりの内容。"],
    ["使い道", "ご相談への返信と内容の確認、お見積りとご提案、ご依頼後の制作・納品と請求の連絡、お問い合わせの経路の把握に使います。"],
    ["利用するサービス", "受付と管理にGoogle（フォーム・Gmail）とNotionを使います。やりとりには、ご希望に応じてInstagram・X・Zoom・Google Meet・LINEなどを使います。"],
    ["第三者への提供", "法令に基づく場合を除き、ご本人の同意なく第三者に提供しません。"],
    [
        "安全管理",
        "お預かりした情報を扱うのは、事業者本人だけです。取り扱いの手順を定め、使う機器とアカウントを、紛失や不正なアクセスから守る措置をとっています。受付と管理に使うサービスは外国の事業者のもので、その国の個人情報の制度を確かめたうえで扱っています。詳しい内容は、ご請求に応じて遅滞なくお知らせします。",
    ],
    ["アクセス解析", "閲覧状況の把握のため、Cloudflare Web Analyticsを使います。CookieやlocalStorageを使わず、訪問者の個人データを集めない仕組みです。"],
    ["事業者の情報", "85ers（屋号）。氏名・住所は、ご本人からのご請求に応じて遅滞なくお知らせします。"],
    [
        "ご請求・苦情の窓口",
        <>
            利用目的の通知、開示（第三者提供の記録を含みます）、訂正・追加・削除、利用の停止・消去、第三者への提供の停止のご請求と、取り扱いについてのご質問や苦情は{" "}
            <a href={`mailto:${MAIL}`} className="inline-block py-3 -my-3 underline underline-offset-4 hover:text-white">
                {MAIL}
            </a>{" "}
            へメールでお送りください。ご相談の際のメールアドレスからのご連絡などで、ご本人であることを確かめたうえで、法令に従って対応します。手数料はいただきません。
        </>,
    ],
] as const;

// 制定日（公開日）と改定日（改定の公開日）
const ENACTED = "2026年12月1日";
const REVISED = "2026年12月2日";

export default function Privacy() {
    return (
        <main className="min-h-screen bg-[#060606] px-6 py-20 [word-break:auto-phrase]">
            <div className="mx-auto max-w-2xl space-y-8">
                <h1 className="text-2xl font-bold tracking-tight">個人情報の取り扱い</h1>
                <p className="text-sm leading-relaxed text-white/75">
                    85ersにおける、お問い合わせと制作のご依頼に関する個人情報の取り扱いです。
                </p>
                <dl className="space-y-5 text-sm leading-relaxed">
                    {items.map(([term, detail]) => (
                        <div key={term}>
                            <dt className="text-xs font-bold text-white/90">{term}</dt>
                            <dd className="mt-1 text-white/75 [overflow-wrap:anywhere]">{detail}</dd>
                        </div>
                    ))}
                </dl>
                <p className="text-xs text-white/75">
                    {ENACTED} 制定・{REVISED} 改定
                </p>
                <Link
                    href="/#contact"
                    className="inline-flex min-h-11 items-center text-xs text-[#00b3b3] underline underline-offset-4"
                >
                    ご相談の欄へ戻る
                </Link>
            </div>
        </main>
    );
}
