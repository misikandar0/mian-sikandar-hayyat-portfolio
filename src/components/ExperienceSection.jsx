import { Building2, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function ExperienceSection({ experience }) {
  return (
    <section
      id="experience"
      className="border-b border-slate-200 bg-white py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
            Clinical &amp; Healthcare Exposure
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
            Professional Experience
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Verified hospital, clinical, and community pharmacy internships and institutional healthcare roles.
          </p>
        </div>

        <div className="relative space-y-7 before:absolute before:top-3 before:bottom-3 before:left-[19px] before:w-px before:bg-blue-200">
          {experience.map((item) => (
            <article
              key={`${item.organization}-${item.position}`}
              className="relative pl-12 md:pl-14"
            >
              <span className="absolute top-2 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-200 bg-white text-[#0A66C2] shadow-2xs">
                <Building2 className="h-4 w-4" />
              </span>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:border-blue-200 hover:bg-white hover:shadow-sm">
                <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-4 sm:flex-row sm:items-start">
                  <div>
                    <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0A66C2]">
                      {item.sector}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#0F2942]">
                      {item.position}
                    </h3>
                    <p className="text-sm font-semibold text-[#0A66C2]">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-xs text-slate-500 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700">
                      <Calendar className="h-3.5 w-3.5 text-[#0A66C2]" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-2">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A66C2]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-blue-100 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
