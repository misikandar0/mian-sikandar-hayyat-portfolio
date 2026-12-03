import { GraduationCap, Calendar, MapPin, Users } from "lucide-react";

export default function EducationSection({ education, academicActivities }) {
  return (
    <section
      id="education"
      className="border-b border-slate-200 bg-slate-50/70 py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
            Academic Foundation
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
            Education &amp; Academic Societies
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Academic Timeline */}
          <div className="lg:col-span-7 space-y-6">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0A66C2]">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0F2942]">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-[#0A66C2]">
                        {edu.institution}
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        {edu.faculty}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 text-xs text-slate-500 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
                      <Calendar className="h-3.5 w-3.5 text-[#0A66C2]" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {edu.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A66C2]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Academic Activities & Societies */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-2xs sm:p-7">
              <div className="mb-5 flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <Users className="h-5 w-5 text-[#0A66C2]" />
                <h3 className="text-base font-bold text-[#0F2942]">
                  Academic Activities &amp; Societies
                </h3>
              </div>
              <div className="space-y-5">
                {academicActivities.map((act) => (
                  <div
                    key={act.title}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#0A66C2]">
                      {act.role}
                    </span>
                    <h4 className="mt-1.5 text-sm font-bold text-slate-900">
                      {act.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {act.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
