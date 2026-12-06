import {
  ArrowRight,
  BookOpen,
  Download,
  Linkedin,
  MapPin,
  FlaskConical,
  UserCheck,
  Award,
  Stethoscope,
  Microscope,
} from "lucide-react";

function CaduceusIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="8" r="3.5" fill="currentColor" />
      <path
        d="M32 11.5V58"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M32 16C25 11 14 11 8 15c3 4 9 5.5 15 5.5-4 2.5-9 3-12 3 4 3 11 3.5 17 1.5M32 16c7-5 18-5 24-1-3 4-9 5.5-15 5.5 4 2.5 9 3 12 3-4 3-11 3.5-17 1.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-sky-50/70 to-blue-100/50 pt-4 pb-10 md:pt-6 md:pb-12 lg:pt-6 lg:pb-12"
    >
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* Centered Depth-Cutout HD Pharmacist Banner — Tight & Balanced */}
        <div className="animate-fade-up overflow-hidden rounded-2xl border border-blue-200/80 bg-white p-1.5 shadow-lg sm:p-2">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#083B78] via-[#0D5BB5] to-[#05244E] min-h-[280px] sm:min-h-[320px] lg:min-h-[350px] flex flex-col justify-between">
            {/* Soft sky-blue studio spotlight behind centered subject */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_44%_80%_at_50%_58%,rgba(147,197,253,0.44),transparent_72%)]"
            />

            {/* Architectural scientific molecular lattice & pharmacokinetic curve */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 360"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full text-sky-200 opacity-[0.14]"
            >
              <g stroke="currentColor" strokeWidth="1.2">
                {/* Left benzene/molecular cluster */}
                <polygon points="75,70 112,91 112,133 75,154 38,133 38,91" />
                <polygon points="149,112 186,133 186,175 149,196 112,175 112,133" />
                <polygon points="223,70 260,91 260,133 223,154 186,133 186,91" />
                <circle cx="75" cy="70" r="3" fill="currentColor" />
                <circle cx="260" cy="91" r="3" fill="currentColor" />
                {/* Right molecular cluster */}
                <polygon points="960,55 997,76 997,118 960,139 923,118 923,76" />
                <polygon points="1034,97 1071,118 1071,160 1034,181 997,160 997,118" />
                <polygon points="1108,55 1145,76 1145,118 1108,139 1071,118 1071,76" />
                <circle cx="960" cy="55" r="3" fill="currentColor" />
                <circle cx="1145" cy="118" r="3" fill="currentColor" />
                {/* Subtle pharmacokinetic / bio-signal wave across lower backdrop */}
                <path
                  d="M0,295 C140,295 190,235 280,255 C360,273 410,315 510,295 M690,295 C790,275 840,225 940,255 C1030,282 1100,295 1200,275"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />
              </g>
            </svg>

            {/* Top-left & bottom-right corner accents */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 140"
              className="pointer-events-none absolute -top-2 -left-2 h-20 w-32 sm:h-24 sm:w-40 text-[#60A5FA]/35"
              fill="currentColor"
            >
              <path d="M0,0 L210,0 C140,25 85,70 0,120 Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 240 120"
              className="pointer-events-none absolute -right-2 -bottom-2 h-16 w-36 sm:h-20 sm:w-48 text-[#38BDF8]/25"
              fill="currentColor"
            >
              <path d="M240,120 L30,120 C110,95 175,60 240,10 Z" />
            </svg>

            {/* Top-right Caduceus watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-5 hidden sm:block text-sky-200/15"
            >
              <CaduceusIcon className="h-32 w-32 lg:h-40 lg:w-40" />
            </div>

            {/* BACKGROUND TYPOGRAPHY LAYER (z-10): Giant Wide Name Behind Subject */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-5 sm:top-6 lg:top-7 z-10 flex flex-col items-center justify-center text-center select-none px-4"
            >
              <p className="text-[1.6rem] sm:text-[2.75rem] md:text-[3.5rem] lg:text-[4.35rem] font-extrabold tracking-[0.09em] text-white/95 leading-none drop-shadow-[0_4px_20px_rgba(4,30,66,0.45)] whitespace-nowrap">
                MIAN SIKANDAR
              </p>
              <p className="mt-1 text-[2.2rem] sm:text-[3.6rem] md:text-[4.6rem] lg:text-[5.75rem] font-extrabold tracking-[0.22em] text-[#7CC4FF]/90 leading-none drop-shadow-[0_4px_22px_rgba(4,30,66,0.45)] whitespace-nowrap">
                HAYYAT
              </p>
            </div>

            {/* FOREGROUND 3-COLUMN COMPOSITION (z-20) */}
            <div className="relative z-20 flex flex-1 flex-col md:flex-row items-center md:items-end justify-between gap-4 px-5 sm:px-7 lg:px-9 pt-24 sm:pt-28 md:pt-14">
              {/* LEFT SIDE: Verified Academic & Research Pillars + Pharmacist Script */}
              <div className="hidden md:flex flex-col justify-end gap-3.5 pb-6 lg:pb-7 w-[31%]">
                <div className="grid grid-cols-1 gap-2 max-w-[270px]">
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-xs">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-400/20 text-sky-200">
                      <Microscope className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[11px] font-bold text-white">
                        Peer-Reviewed First Author
                      </p>
                      <p className="text-[10px] text-sky-100/90">
                        JHWCR (2026) · DOI 10.61919/dbn8ds45
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-xs">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-400/20 text-sky-200">
                      <Award className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[11px] font-bold text-white">
                        Pharm.D., RPh · UCP Lahore
                      </p>
                      <p className="text-[10px] text-sky-100/90">
                        PPA Ambassador &amp; VP HPC
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-0.5">
                  <p
                    className="text-2xl lg:text-3xl text-white leading-none drop-shadow-xs"
                    style={{ fontFamily: "'Dancing Script', cursive" }}
                  >
                    Pharmacist
                  </p>
                  <div className="mt-1.5 h-0.5 w-24 rounded-full bg-sky-300" />
                  <p className="mt-1.5 text-[10px] font-bold tracking-[0.2em] text-sky-100 uppercase">
                    Health · Care · Wellness
                  </p>
                </div>
              </div>

              {/* CENTER: Mid-Aligned Transparent Portrait Cutout */}
              <div className="relative mx-auto flex items-end justify-center h-[230px] w-[195px] sm:h-[265px] sm:w-[225px] lg:h-[305px] lg:w-[255px] shrink-0">
                <img
                  src={profile.heroPortraitPath}
                  alt={`${profile.name}, ${profile.credentials}`}
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(4,30,66,0.52)]"
                />
              </div>

              {/* RIGHT SIDE: Clinical & Innovation Pillars + Pharmacist Pill */}
              <div className="flex flex-col items-center md:items-end justify-end gap-3.5 pb-5 md:pb-6 lg:pb-7 w-full md:w-[31%] text-center md:text-right">
                <div className="hidden md:grid grid-cols-1 gap-2 w-full max-w-[270px]">
                  <div className="flex items-center justify-end gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-xs">
                    <div className="leading-tight text-right">
                      <p className="text-[11px] font-bold text-white">
                        Clinical Pharmacy Intern
                      </p>
                      <p className="text-[10px] text-sky-100/90">
                        Surgimed &amp; Children’s Hospital
                      </p>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-400/20 text-sky-200">
                      <Stethoscope className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex items-center justify-end gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-xs">
                    <div className="leading-tight text-right">
                      <p className="text-[11px] font-bold text-white">
                        R&amp;D &amp; GCP Certified
                      </p>
                      <p className="text-[10px] text-sky-100/90">
                        CANIFIX Prototype &amp; NIDA CTN GCP
                      </p>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-400/20 text-sky-200">
                      <FlaskConical className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/75 bg-[#05244E]/45 px-4 py-1.5 backdrop-blur-xs">
                    <CaduceusIcon className="h-4 w-4 text-sky-300" />
                    <span className="h-3.5 w-px bg-white/50" />
                    <span className="text-[11px] font-semibold tracking-[0.28em] text-white">
                      PHARMACIST
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs lg:text-[13px] italic font-medium text-sky-100 leading-snug max-w-[260px]">
                    Promoting{" "}
                    <span className="font-bold text-white">
                      Better Health,
                    </span>{" "}
                    One Patient at a Time
                  </p>
                  <div className="mt-1.5 h-0.5 w-28 rounded-full bg-gradient-to-r md:bg-gradient-to-l from-sky-300 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Identity, Intro & CTAs Below Banner */}
        <div className="mt-5 grid items-center gap-8 lg:grid-cols-12 animate-fade-up-delay">
          <div className="lg:col-span-8">
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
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
