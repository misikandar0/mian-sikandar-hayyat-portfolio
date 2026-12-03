import { useEffect, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  FileDown,
  Presentation,
  Users,
  Calendar,
  Eye,
  X,
} from "lucide-react";

export default function ResearchSection({ publications, posters }) {
  const [activePoster, setActivePoster] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setActivePoster(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="research"
      className="border-b border-slate-200 bg-gradient-to-b from-sky-50/70 via-white to-slate-50/50 py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
            Scientific Contributions
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
            Research &amp; Publications
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Peer-reviewed scientific publications are presented distinctly from academic poster presentations.
          </p>
        </div>

        {/* Peer-Reviewed Publications */}
        <div className="space-y-8">
          {publications.map((pub) => (
            <article
              key={pub.id}
              className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm"
            >
              <div className="border-b border-blue-100 bg-gradient-to-r from-[#0F2942] to-[#0A66C2] px-6 py-4 text-white sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white">
                    <BookOpen className="h-3.5 w-3.5" />
                    {pub.type}
                  </span>
                  <span className="text-xs font-medium text-sky-100">
                    Published {pub.publicationDate} · {pub.volumeIssue}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold leading-snug text-[#0F2942] sm:text-2xl">
                  {pub.title}
                </h3>

                <div className="mt-4 space-y-1.5 text-sm">
                  <p className="text-slate-700">
                    <span className="font-semibold text-slate-900">Authors: </span>
                    {pub.authors}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-semibold text-slate-900">Journal: </span>
                    <span className="font-medium text-[#0A66C2]">{pub.journal}</span>{" "}
                    · ISSN {pub.issn}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-semibold text-slate-900">Affiliation: </span>
                    {pub.affiliation}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-semibold text-slate-900">DOI: </span>
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs font-semibold text-[#0A66C2] underline hover:text-[#004182]"
                    >
                      {pub.doi}
                    </a>
                  </p>
                </div>

                {/* Abstract */}
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Study Abstract &amp; Key Findings
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {pub.abstract}
                  </p>
                </div>

                {/* Verified Metrics Strip */}
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {pub.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-blue-100 bg-sky-50/60 p-4 text-center"
                    >
                      <p className="text-lg font-extrabold text-[#0F2942] sm:text-xl">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-600">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Official Links */}
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 no-print">
                  <a
                    href={pub.publicationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A66C2] px-5 py-2.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#004182]"
                  >
                    View Publication
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0A66C2] transition hover:bg-sky-50"
                  >
                    Official DOI Record
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    Journal PDF
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Distinct Section: Scientific Poster Presentations */}
        <div className="mt-12">
          <h3 className="mb-5 flex items-center gap-2 text-base font-bold text-[#0F2942]">
            <Presentation className="h-5 w-5 text-[#0A66C2]" />
            Scientific Poster Presentations &amp; Conference Research
          </h3>

          <div className="grid gap-6">
            {posters.map((poster) => (
              <div
                key={poster.id}
                className="grid items-center gap-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:grid-cols-12"
              >
                {poster.posterImage && (
                  <div className="lg:col-span-4">
                    <button
                      type="button"
                      onClick={() => setActivePoster(poster)}
                      className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 cursor-pointer"
                    >
                      <img
                        src={poster.posterImage}
                        alt={poster.title}
                        className="h-64 w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942]/90 px-3 py-1.5 text-xs font-semibold text-white shadow">
                        <Eye className="h-3.5 w-3.5" />
                        View Poster Photo
                      </span>
                    </button>
                  </div>
                )}

                <div className={poster.posterImage ? "lg:col-span-8" : "lg:col-span-12"}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-bold text-[#0A66C2]">
                      {poster.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {poster.date}
                    </span>
                  </div>

                  <h4 className="mt-3 text-lg font-bold text-[#0F2942]">
                    {poster.title}
                  </h4>

                  <p className="mt-2 text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">Supervisor: </span>
                    {poster.supervisor} ·{" "}
                    <span className="font-semibold text-slate-900">Authors: </span>
                    {poster.authors}
                  </p>

                  <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#0A66C2]">
                    <Users className="h-3.5 w-3.5" />
                    {poster.event} · {poster.location}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {poster.summary}
                  </p>

                  {poster.posterImage && (
                    <button
                      type="button"
                      onClick={() => setActivePoster(poster)}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-sky-50 px-4 py-2 text-xs font-semibold text-[#0A66C2] hover:bg-sky-100 cursor-pointer no-print"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect Full Poster Image
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activePoster && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs no-print"
          onClick={() => setActivePoster(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold text-[#0F2942]">
                {activePoster.title}
              </h4>
              <button
                type="button"
                aria-label="Close poster modal"
                onClick={() => setActivePoster(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={activePoster.posterImage}
              alt={activePoster.title}
              className="mx-auto max-h-[72vh] rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
