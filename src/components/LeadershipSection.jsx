import { Award, Calendar, MapPin } from "lucide-react";

export default function LeadershipSection({ leadership }) {
  return (
    <section
      id="leadership"
      className="border-b border-slate-200 bg-slate-50/70 py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
            Service, Governance &amp; Recognition
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
            Leadership &amp; Achievements
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Verified leadership appointments, institutional coordination, and national pharmacy advocacy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {leadership.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:border-blue-200 hover:shadow-md"
            >
              <div>
                {item.imageUrl && (
                  <div className="border-b border-slate-100 bg-slate-50">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-44 w-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#0A66C2]">
                      {item.category}
                    </span>
                    <Award className="h-4 w-4 text-[#0A66C2]" />
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#0F2942]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-[#0A66C2]" />
                  {item.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {item.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
