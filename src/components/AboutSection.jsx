import { FlaskConical, Stethoscope, FileText, Award } from "lucide-react";

const pillarIcons = [FlaskConical, Stethoscope, FileText, Award];

export default function AboutSection({ about }) {
  return (
    <section id="about" className="border-b border-slate-200 bg-white py-16 md:py-22">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
              About Me
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
              {about.heading}
            </h2>
            <div className="mt-6 rounded-xl border border-blue-100 bg-gradient-to-br from-sky-50 to-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0A66C2]">
                Focus Areas
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0A66C2]" />
                  Pharmaceutical Formulation &amp; Manufacturing
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0A66C2]" />
                  Clinical Pharmacy &amp; Patient Outcomes
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0A66C2]" />
                  Epidemiological &amp; Translational Research
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0A66C2]" />
                  Healthcare Leadership &amp; Advocacy
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {about.paragraphs.map((para, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-600">
                {para}
              </p>
            ))}

            <div className="grid gap-4 pt-6 sm:grid-cols-2">
              {about.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index % pillarIcons.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 transition hover:border-blue-200 hover:bg-sky-50/40"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0A66C2]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-bold text-[#0F2942]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
