import {
  ArrowRight,
  BookOpen,
  Download,
  Linkedin,
  MapPin,
  FlaskConical,
  UserCheck,
} from "lucide-react";

function CaduceusIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Staff & top orb */}
      <circle cx="32" cy="8" r="3.5" fill="currentColor" />
      <path
        d="M32 11.5V58"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Wings */}
      <path
        d="M32 16C25 11 14 11 8 15c3 4 9 5.5 15 5.5-4 2.5-9 3-12 3 4 3 11 3.5 17 1.5M32 16c7-5 18-5 24-1-3 4-9 5.5-15 5.5 4 2.5 9 3 12 3-4 3-11 3.5-17 1.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Intertwined serpents */}
      <path
        d="M23 27c0 5 18 5 18 10s-18 5-18 10c0 3 4 5 9 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M41 27c0 5-18 5-18 10s18 5 18 10c0 3-4 5-9 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero({ profile, onDownloadCV }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-sky-50/70 to-blue-100/50 pt-5 pb-10 md:pt-7 md:pb-12 lg:pt-8 lg:pb-14"
    >
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* True-HD Vector + High-Res Portrait Custom Pharmacist Banner */}
        <div className="animate-fade-up overflow-hidden rounded-2xl border border-blue-200/80 bg-white p-1.5 shadow-lg sm:p-2">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#EBF4FF] via-[#0B3B75] to-[#041E42] min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] flex flex-col md:flex-row items-stretch">
            {/* Soft pharmacy background texture on left */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[54%] bg-cover bg-center opacity-35 blur-[1.5px]"
              style={{ backgroundImage: `url(${profile.photoPath})` }}
            />

            {/* Soft capsule bokeh texture on far right from original banner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[60%] bg-cover bg-right opacity-30 mix-blend-screen"
              style={{ backgroundImage: `url(${profile.bannerPath})` }}
            />

            {/* Smooth editorial gradient blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-sky-50/85 via-[#0B3A75]/80 to-[#041E42]/95"
            />

            {/* Top-left decorative corner wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 160"
              className="pointer-events-none absolute -top-2 -left-2 h-24 w-36 sm:h-32 sm:w-48 text-[#0A53A8]"
              fill="currentColor"
            >
              <path d="M0,0 L210,0 C140,25 85,75 0,130 Z" opacity="0.9" />
              <path d="M0,0 L165,0 C110,20 65,60 0,98 Z" fill="#062E63" />
            </svg>

            {/* Bottom-right decorative corner wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 120"
              className="pointer-events-none absolute -right-2 -bottom-2 h-16 w-40 sm:h-24 sm:w-56 text-[#0E63C4]"
              fill="currentColor"
            >
              <path d="M260,120 L40,120 C120,95 190,60 260,10 Z" opacity="0.9" />
            </svg>

            {/* Top-right subtle vector Caduceus watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-8 hidden sm:block text-sky-300/20"
            >
              <CaduceusIcon className="h-44 w-44 lg:h-52 lg:w-52" />
            </div>

            {/* Left Column: Pharmacist Mark + High-Res Portrait */}
            <div className="relative z-10 flex w-full md:w-[46%] items-end justify-between px-5 pt-8 md:pt-4 md:pl-8">
              <div className="self-center pb-6 pr-2 hidden sm:block">
                <p
                  className="text-3xl lg:text-4xl text-[#082B59] leading-none"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Pharmacist
                </p>
                <div className="mt-1.5 h-0.5 w-32 rounded-full bg-[#0A53A8]" />
                <p className="mt-2 text-[10px] lg:text-[11px] font-bold tracking-[0.22em] text-[#0F2942] uppercase whitespace-nowrap">
                  Health · Care · Wellness
                </p>
              </div>

              {/* Crisp Portrait Frame using original 682x1024 photo */}
              <div className="relative mx-auto md:mx-0 h-60 w-48 sm:h-72 sm:w-56 lg:h-[360px] lg:w-[270px] shrink-0 overflow-hidden rounded-t-2xl shadow-2xl ring-1 ring-white/40 bg-sky-100">
                <img
                  src={profile.photoPath}
                  alt={`${profile.name}, ${profile.credentials}`}
                  className="h-full w-full object-cover object-[50%_62%] origin-[50%_68%] scale-[1.32]"
                />
              </div>
            </div>

            {/* Right Column: Crisp Vector Typography */}
            <div className="relative z-10 flex w-full md:w-[54%] flex-col justify-center px-6 py-7 sm:px-8 md:py-10 lg:px-10">
              <div className="border-l-[3px] border-white/85 pl-5">
                <p className="text-2xl font-extrabold tracking-wide text-white sm:text-3xl lg:text-[2.35rem] leading-tight">
                  MIAN SIKANDAR
                </p>
                <p className="text-3xl font-extrabold tracking-wide text-[#4DA3FF] sm:text-4xl lg:text-[2.85rem] leading-none mt-1">
                  HAYYAT
                </p>
              </div>

              <div className="mt-5 inline-flex w-fit items-center gap-3 rounded-full border border-white/75 bg-white/5 px-5 py-2 backdrop-blur-2xs">
                <CaduceusIcon className="h-5 w-5 text-white" />
                <span className="h-4 w-px bg-white/60" />
                <span className="text-xs font-semibold tracking-[0.34em] text-white sm:text-sm">
                  PHARMACIST
                </span>
              </div>

              <div className="mt-5">
                <p className="text-sm italic font-medium text-sky-100 sm:text-base">
                  Promoting{" "}
                  <span className="font-bold text-white">
                    Better Health, One Patient
                  </span>{" "}
                  at a Time
                </p>
                <div className="mt-2 h-0.5 w-36 rounded-full bg-gradient-to-r from-[#4DA3FF] to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Identity, Intro & CTAs Below Banner */}
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 animate-fade-up-delay">
          <div className="lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-[#0A66C2] shadow-2xs">
                <FlaskConical className="h-3.5 w-3.5" />
                Doctor of Pharmacy ({profile.credentials})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-[#0A66C2]" />
                {profile.location}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#0F2942] sm:text-3xl">
              {profile.name}
            </h1>

            <p className="mt-1.5 text-sm font-semibold tracking-tight text-[#0A66C2] sm:text-base">
              {profile.tagline}
            </p>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              “{profile.intro}”
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 no-print">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-4.5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A66C2]"
              >
                Explore My Journey
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-4.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A66C2] shadow-2xs transition hover:border-[#0A66C2] hover:bg-sky-50"
              >
                <BookOpen className="h-4 w-4" />
                View Research
              </a>

              <button
                type="button"
                onClick={onDownloadCV}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download CV
              </button>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A66C2] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#004182]"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
              </a>
            </div>
          </div>

          {/* Right Verified Snapshot Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <img
                  src={profile.photoPath}
                  alt={profile.name}
                  className="h-14 w-14 shrink-0 rounded-full border-2 border-blue-100 object-cover object-[50%_20%]"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F2942] truncate">
                    {profile.name}, {profile.credentials}
                  </p>
                  <p className="text-xs text-slate-500">
                    University of Central Punjab, Lahore
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-sky-50/70 px-3.5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0A66C2] shadow-2xs">
                    <UserCheck className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-slate-900">
                      Peer-Reviewed Lead Author
                    </p>
                    <p className="text-[11px] text-slate-600">
                      JHWCR Vol. 4 No. 6 (2026)
                    </p>
                  </div>
                </div>
                <a
                  href="#research"
                  className="shrink-0 text-xs font-bold text-[#0A66C2] hover:underline"
                >
                  DOI ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
