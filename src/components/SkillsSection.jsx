import { CheckCircle2 } from "lucide-react";

export default function SkillsSection({ skills }) {
  return (
    <section
      id="skills"
      className="border-b border-slate-200 bg-gradient-to-b from-slate-50/80 to-white py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
            Core Competencies
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
            Skills &amp; Expertise
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Competencies grounded in Pharm.D. coursework, hospital clinical rotations, peer-reviewed research, and institutional leadership.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((category) => (
            <div
              key={category.group}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
            >
              <h3 className="border-b border-slate-100 pb-3 text-sm font-bold uppercase tracking-wider text-[#0F2942]">
                {category.group}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A66C2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
