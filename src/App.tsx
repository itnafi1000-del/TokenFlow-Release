import React, { useEffect, useState } from 'react';
import {
  Zap,
  Download,
  Printer,
  Wifi,
  QrCode,
  TrendingUp,
  Share2,
  MessageSquareText,
  Check,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  ArrowRight,
  Play,
} from 'lucide-react';

interface PlanItem {
  plan_code: string;
  title: string;
  duration_days: number;
  regular_price: number;
  offer_price: number;
  badge_text: string;
  is_active: boolean;
  max_devices?: number;
}

const SUPABASE_URL = 'https://quwctzicojrwadjihylo.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF1d2N0emljb2pyd2FkamloeWxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc2MzMzMjcsImV4cCI6MjEwMzIwOTMyN30.tZh-s7QdY7X9j5cCF6o3qsMEAqSzIRJ_RZVdXDAQzLU';

const DEFAULT_APK_URL =
  'https://github.com/itnafi1000-del/TokenFlow-Release/releases/download/V2.9/BidyutToken_v2.9.apk';
const WHATSAPP_NUMBER = '8801345274471';
const WHATSAPP_DISPLAY = '01345274471';

const FALLBACK_PLANS: PlanItem[] = [
  {
    plan_code: 'MONTHLY_1D',
    title: '30-Day (1 Device)',
    duration_days: 30,
    regular_price: 80,
    offer_price: 50,
    badge_text: '1 Device',
    is_active: true,
    max_devices: 1,
  },
  {
    plan_code: 'MONTHLY_2D',
    title: '30-Day (2 Devices)',
    duration_days: 30,
    regular_price: 120,
    offer_price: 80,
    badge_text: '2 Devices • Popular',
    is_active: true,
    max_devices: 2,
  },
  {
    plan_code: 'LIFETIME_1D',
    title: 'Lifetime Pro (1 Device)',
    duration_days: -1,
    regular_price: 800,
    offer_price: 500,
    badge_text: '1 Device',
    is_active: true,
    max_devices: 1,
  },
  {
    plan_code: 'LIFETIME_2D',
    title: 'Lifetime Pro (2 Devices)',
    duration_days: -1,
    regular_price: 1200,
    offer_price: 800,
    badge_text: '2 Devices • Best Value',
    is_active: true,
    max_devices: 2,
  },
];

export default function App() {
  const [apkUrl, setApkUrl] = useState(DEFAULT_APK_URL);
  const [versionName, setVersionName] = useState('2.8');
  const [trialDays, setTrialDays] = useState(7);
  const [plans, setPlans] = useState<PlanItem[]>(FALLBACK_PLANS);

  useEffect(() => {
    let active = true;
    fetch(`${SUPABASE_URL}/rest/v1/app_global_config?id=eq.1&select=latest_version_name,default_trial_days,apk_download_url,subscription_plans`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        const cfg = rows[0];
        if (cfg.apk_download_url && !cfg.apk_download_url.includes('github.com')) {
          setApkUrl(cfg.apk_download_url);
        }
        if (cfg.latest_version_name) setVersionName(cfg.latest_version_name);
        if (typeof cfg.default_trial_days === 'number') setTrialDays(cfg.default_trial_days);
        if (Array.isArray(cfg.subscription_plans) && cfg.subscription_plans.length > 0) {
          const activePlans = cfg.subscription_plans.filter((p: PlanItem) => p.is_active !== false);
          if (activePlans.length > 0) setPlans(activePlans);
        }
      })
      .catch(() => {
        // Keep clean defaults if network unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const makeWaLink = (text: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  const features = [
    {
      icon: MessageSquareText,
      title: 'অটোমেটিক SMS পার্সিং',
      desc: 'BPDB ও BREB-এর ২০-ডিজিট বা মাল্টি-লাইন (২২০ ডিজিট পর্যন্ত) রিচার্জ SMS পেস্ট করলেই মিটার নম্বর, ইউনিট, ভ্যাট ও চার্জ আলাদা হয়ে যায়।',
    },
    {
      icon: Printer,
      title: '৫৮মিমি ও ৮০মিমি থার্মাল প্রিন্ট',
      desc: 'যেকোনো ব্লুটুথ থার্মাল প্রিন্টারে শপের লোগো, সিরিয়াল নম্বর, QR কোড এবং স্পষ্ট ১২/৮ স্প্লিট টোকেনসহ প্রফেশনাল রিসিট প্রিন্ট।',
    },
    {
      icon: Wifi,
      title: 'PC Print Bridge (Wi-Fi)',
      desc: 'কোনো ক্যাবল ছাড়াই লোকাল Wi-Fi দিয়ে কম্পিউটারের ব্রাউজারে সরাসরি প্রিন্ট জব পাঠান এবং A4, A5 বা A6 পেজে প্রিন্ট করুন।',
    },
    {
      icon: QrCode,
      title: 'কাস্টমার অ্যাকাউন্ট ও QR স্ক্যানার',
      desc: 'নিয়মিত কাস্টমারদের মিটার নম্বর, নাম, মোবাইল ও সিরিয়াল সেভ রাখুন—ক্যামেরা দিয়ে QR/বারকোড স্ক্যান করেই দ্রুত খুঁজে পান।',
    },
    {
      icon: TrendingUp,
      title: 'কমিশন ও সেলস ড্যাশবোর্ড',
      desc: 'প্রতি রিচার্জে সার্ভিস চার্জ বা কমিশন যোগ করুন এবং দৈনিক/মাসিক মোট বিক্রি ও লাভের হিসাব এক নজরে দেখুন।',
    },
    {
      icon: Share2,
      title: '১-ট্যাপ WhatsApp ও A4 PDF',
      desc: 'কাস্টমারের মোবাইলে সরাসরি WhatsApp টেক্সট, রিসিট ইমেজ বা প্রফেশনাল A4 PDF ভাউচার শেয়ার করুন।',
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#09090b]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
              <Zap className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-zinc-100">Bidyut Token</span>
              <span className="px-1.5 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-emerald-400 border border-white/[0.08]">
                v{versionName}
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            <a href="#demo" className="hover:text-zinc-100 transition-colors">ভিডিও ডেমো</a>
            <a href="#features" className="hover:text-zinc-100 transition-colors">ফিচারসমূহ</a>
            <a href="#pricing" className="hover:text-zinc-100 transition-colors">প্যাকেজ ও মূল্য</a>
            <a href="#download" className="hover:text-zinc-100 transition-colors">ডাউনলোড</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={makeWaLink('আসসালামু আলাইকুম, আমি Bidyut Token (বিদ্যুৎ টোকেন) অ্যাপ সম্পর্কে জানতে চাই।')}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/[0.08] text-xs font-medium text-zinc-200 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
            <a
              href={apkUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>ডাউনলোড APK</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 0%, rgba(16,185,129,0.14), transparent 55%)',
            }}
          />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/[0.09] text-xs text-zinc-300 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>BPDB &amp; BREB প্রিপেইড মিটার রিচার্জ সলিউশন • {trialDays} দিনের ফ্রি ট্রায়াল</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-50 max-w-4xl mx-auto leading-[1.15]">
              প্রিপেইড বিদ্যুৎ টোকেন প্রিন্ট করুন{' '}
              <span className="text-emerald-400">দ্রুত, নির্ভুল ও প্রফেশনালি</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              রিচার্জ SMS পেস্ট করলেই স্বয়ংক্রিয়ভাবে রিসিট তৈরি হয়। ব্লুটুথ থার্মাল প্রিন্টার, পিসি প্রিন্ট ব্রিজ, A4 PDF এবং WhatsApp-এ সরাসরি কাস্টমারকে টোকেন পাঠান—সবকিছু একটিমাত্র Android অ্যাপে।
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={apkUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Bidyut Token v{versionName} APK ডাউনলোড করুন</span>
              </a>

              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111114] hover:bg-zinc-900 border border-white/[0.10] text-zinc-200 font-medium text-sm transition-colors"
              >
                <Play className="w-4 h-4 text-emerald-400" />
                <span>ভিডিও ডেমো দেখুন</span>
              </a>
            </div>

            {/* Trust Strip */}
            <div className="mt-12 pt-8 border-t border-white/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-xs text-zinc-400">
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>১০০% অফলাইন ডেটা সুরক্ষা</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Printer className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>৫৮মিমি ও ৮০মিমি সাপোর্ট</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Wifi className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Wi-Fi PC প্রিন্ট ব্রিজ</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Android 7.0+ সাপোর্টেড</span>
              </div>
            </div>
          </div>
        </section>

        {/* Promo Video Showcase */}
        <section id="demo" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="text-center mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              Product Demo
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
              এক নজরে দেখুন Bidyut Token কীভাবে কাজ করে
            </h2>
          </div>

          <div className="rounded-2xl overflow-hidden bg-[#111114] border border-white/[0.09] p-2 sm:p-3">
            <video
              className="w-full aspect-video rounded-xl bg-black"
              controls
              playsInline
              preload="metadata"
              src="./tokenflow-promo.mp4"
            />
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="border-t border-white/[0.06] bg-[#0c0c0f]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                Features
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
                আপনার রিচার্জ ও টোকেন ব্যবসার সম্পূর্ণ টুলকিট
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                দোকানদার ও এজেন্টদের প্রতিদিনের কাজ সহজ, দ্রুত এবং হিসাব-নিকাশ নিখুঁত করতে তৈরি।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-xl bg-[#111114] border border-white/[0.07] hover:border-white/[0.14] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-100 mb-2">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3-Step Workflow */}
        <section className="border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="text-center mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                How It Works
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
                মাত্র ৩টি সহজ ধাপে শুরু করুন
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  step: '01',
                  title: 'APK ডাউনলোড ও ইনস্টল',
                  desc: 'ফোনে Bidyut Token (বিদ্যুৎ টোকেন) APK ইনস্টল করুন এবং দোকানের নাম, ঠিকানা ও মোবাইল নম্বর সেট করুন।',
                },
                {
                  step: '02',
                  title: 'প্রিন্টার বা PC Bridge যুক্ত করুন',
                  desc: 'ব্লুটুথ থার্মাল প্রিন্টার পেয়ার করুন অথবা Wi-Fi দিয়ে পিসি প্রিন্ট ব্রিজ চালু করুন।',
                },
                {
                  step: '03',
                  title: 'SMS পেস্ট করুন ও প্রিন্ট দিন',
                  desc: 'BPDB/BREB-এর SMS পেস্ট করলেই রিসিট রেডি—প্রিন্ট, PDF বা WhatsApp-এ শেয়ার করুন।',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-6 rounded-xl bg-[#111114] border border-white/[0.07]"
                >
                  <span className="font-mono text-xs font-semibold text-emerald-400">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-zinc-100">{s.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="border-t border-white/[0.06] bg-[#0c0c0f]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                Pricing Plans
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
                সহজ ও সাশ্রয়ী সাবস্ক্রিপশন প্যাকেজ
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                প্রথমে {trialDays} দিন সম্পূর্ণ ফ্রি ব্যবহার করে দেখুন। তারপর প্রয়োজন অনুযায়ী প্যাকেজ বেছে নিন।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {plans.map((plan) => {
                const isBest =
                  plan.plan_code === 'LIFETIME' ||
                  plan.badge_text.toLowerCase().includes('best');
                const durationLabel =
                  plan.duration_days < 0
                    ? 'এককালীন (আজীবন মেয়াদ)'
                    : `${plan.duration_days} দিনের মেয়াদ`;

                return (
                  <div
                    key={plan.plan_code}
                    className={`p-6 rounded-xl flex flex-col justify-between border ${
                      isBest
                        ? 'bg-[#131815] border-emerald-500/40'
                        : 'bg-[#111114] border-white/[0.08]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <h3 className="text-base font-semibold text-zinc-100">{plan.title}</h3>
                        {plan.badge_text && (
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                              isBest
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                : 'bg-zinc-900 text-zinc-400 border border-white/[0.08]'
                            }`}
                          >
                            {plan.badge_text}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2.5 mb-1">
                        <span className="text-3xl font-bold text-zinc-50 font-mono tabular-nums">
                          ৳{plan.offer_price}
                        </span>
                        {plan.regular_price > plan.offer_price && (
                          <span className="text-sm text-zinc-500 line-through font-mono tabular-nums">
                            ৳{plan.regular_price}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 mb-6">{durationLabel}</p>

                      <ul className="space-y-2.5 text-sm text-zinc-300 mb-6">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>আনলিমিটেড টোকেন পার্সিং ও প্রিন্ট</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>৫৮মিমি/৮০মিমি থার্মাল ও PC Bridge</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>A4 PDF, QR ও WhatsApp শেয়ার</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>রিমোট আপডেট ও WhatsApp সাপোর্ট</span>
                        </li>
                      </ul>
                    </div>

                    <a
                      href={makeWaLink(
                        `আসসালামু আলাইকুম, আমি Bidyut Token-এর "${plan.title}" (৳${plan.offer_price}) প্যাকেজটি নিতে চাই।`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                        isBest
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
                          : 'bg-zinc-900 hover:bg-zinc-800 border border-white/[0.10] text-zinc-100'
                      }`}
                    >
                      <span>WhatsApp-এ অর্ডার করুন</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Download CTA Section */}
        <section id="download" className="border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#111114] border border-white/[0.08] text-center space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100">
                আজই আপনার দোকানে Bidyut Token ব্যবহার শুরু করুন
              </h2>
              <p className="text-sm text-zinc-400 max-w-xl mx-auto">
                সর্বশেষ ভার্সন <span className="font-mono text-zinc-200">v{versionName}</span> ডাউনলোড করুন এবং {trialDays} দিনের ফ্রি ট্রায়ালে সব ফিচার পরীক্ষা করে দেখুন। যেকোনো সহায়তায় সরাসরি WhatsApp-এ যোগাযোগ করুন।
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={apkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>অফিসিয়াল APK ডাউনলোড করুন</span>
                </a>
                <a
                  href={makeWaLink('আসসালামু আলাইকুম, Bidyut Token অ্যাপ সেটআপ বা লাইসেন্স নিয়ে কথা বলতে চাই।')}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/[0.10] text-zinc-100 font-medium text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>সাপোর্ট: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Bidyut Token (বিদ্যুৎ টোকেন) Android v{versionName} • BPDB &amp; BREB Prepaid Token Printer</span>
          </div>
          <div>Support WhatsApp: {WHATSAPP_DISPLAY}</div>
        </div>
      </footer>
    </div>
  );
}
