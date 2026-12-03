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
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-sky-50/70 to-blue-100/50 pt-5 pb-10 md:pt-7 md:pb-12 lg:pt-8 lg:pb-14"
    >
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* Full-Width Custom Hero Banner */}
        <div className="animate-fade-up overflow-hidden rounded-2xl border border-blue-200/80 bg-white p-1.5 shadow-md sm:p-2">
          <img
            src={profile.bannerPath}
            alt={`${profile.name}, ${profile.credentials} — Pharmacist Banner`}
            className="w-full h-auto rounded-xl object-contain"
          />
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
