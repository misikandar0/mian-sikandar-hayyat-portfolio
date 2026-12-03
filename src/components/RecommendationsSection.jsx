import { MessageSquareQuote, ExternalLink } from "lucide-react";

export default function RecommendationsSection({ recommendations, linkedinUrl }) {
  return (
    <section
      id="recommendations"
      className="border-b border-slate-200 bg-slate-50/70 py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
              Verified LinkedIn Endorsements
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
              Professional Recommendations
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Direct recommendations from educators, pharmacists, and team collaborators.
            </p>
          </div>
          <a
            href={`${linkedinUrl}details/recommendations/`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A66C2] hover:underline no-print"
          >
            View on LinkedIn
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {recommendations.map((rec) => (
            <blockquote
              key={rec.author}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:border-blue-200 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <MessageSquareQuote className="h-6 w-6 text-[#0A66C2]" />
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold text-[#0A66C2]">
                    {rec.date}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{rec.quote}”
                </p>
              </div>

              <footer className="mt-6 flex items-start justify-between gap-3 border-t border-slate-100 pt-4">
                <div>
                  <a
                    href={rec.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-[#0F2942] hover:text-[#0A66C2] hover:underline"
                  >
                    {rec.author}
                  </a>
                  <p className="mt-0.5 text-xs font-medium text-[#0A66C2]">
                    {rec.designation}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {rec.relationship}
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
