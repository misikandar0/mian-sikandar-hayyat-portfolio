import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Download,
  Linkedin,
  MapPin,
  FlaskConical,
  UserCheck,
} from "lucide-react";

export default function Hero({ profile, onDownloadCV }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-sky-50/70 to-blue-100/60 pt-6 pb-12 md:pt-8 md:pb-14 lg:pt-8 lg:pb-16"
    >
      {/* Subtle scientific molecular hexagon lattice background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-full opacity-[0.07] text-[#0A66C2]"
        viewBox="0 0 1200 600"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1.2">
          <polygon points="920,70 970,98 970,154 920,182 870,154 870,98" />
          <polygon points="1020,126 1070,154 1070,210 1020,238 970,210 970,154" />
          <polygon points="920,182 970,210 970,266 920,294 870,266 870,210" />
          <polygon points="1020,238 1070,266 1070,322 1020,350 970,322 970,266" />
          <polygon points="820,126 870,154 870,210 820,238 770,210 770,154" />
          <circle cx="920" cy="70" r="4" fill="currentColor" />
          <circle cx="1020" cy="126" r="4" fill="currentColor" />
          <circle cx="970" cy="210" r="4" fill="currentColor" />
          <circle cx="870" cy="266" r="4" fill="currentColor" />
          <line x1="1070" y1="154" x2="1140" y2="115" />
          <circle cx="1140" cy="115" r="5" fill="currentColor" />
        </g>
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7 animate-fade-up">
            <div className="mb-3 inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-[#0A66C2] shadow-2xs">
                <FlaskConical className="h-3.5 w-3.5" />
                Doctor of Pharmacy ({profile.credentials})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-[#0A66C2]" />
                {profile.location}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F2942] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {profile.name}
            </h1>

            <p className="mt-2.5 text-base font-semibold tracking-tight text-[#0A66C2] sm:text-lg">
              {profile.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[16.5px]">
              “{profile.intro}”
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A66C2]"
              >
                Explore My Journey
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-[#0A66C2] shadow-2xs transition hover:border-[#0A66C2] hover:bg-sky-50"
              >
                <BookOpen className="h-4 w-4" />
                View Research
              </a>

              <button
                type="button"
                onClick={onDownloadCV}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download CV
              </button>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A66C2] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#004182]"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
              </a>
            </div>
          </div>

          {/* Right Editorial Portrait Banner */}
          <div className="lg:col-span-5 animate-fade-up-delay">
            <div className="relative mx-auto max-w-md rounded-2xl border border-blue-100 bg-gradient-to-b from-white via-sky-50/80 to-blue-100/70 p-4 shadow-lg">
              <div className="relative overflow-hidden rounded-xl border border-white bg-gradient-to-br from-sky-100 via-white to-blue-50 aspect-[4/4.2] flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={profile.photoPath}
                    alt={`${profile.name}, Pharm.D. — Portrait`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#0A66C2] to-[#0F2942] text-2xl font-extrabold tracking-wider text-white shadow-md">
                      {profile.initials}
                    </div>
                    <p className="mt-4 text-sm font-bold text-[#0F2942]">
                      {profile.name}, {profile.credentials}
                    </p>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
                      Ready for your actual LinkedIn portrait. Place your photo at{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#0A66C2]">
                        public/profile-photo.jpg
                      </code>
                    </p>
                  </div>
                )}
              </div>

              {/* Verified Publication & Affiliation Strip */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-white px-4 py-3 shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0A66C2]">
                    <UserCheck className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-slate-900">
                      Peer-Reviewed Lead Author
                    </p>
                    <p className="text-[11px] text-slate-500">
                      JHWCR Vol. 4 No. 6 (2026) · UCP Lahore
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
