import { useEffect } from "react";
import { Printer, X } from "lucide-react";

export default function CVModal({ isOpen, onClose, data }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, education, experience, publications, leadership, certifications } = data;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum Vitae Preview"
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 no-print">
          <div>
            <h3 className="text-base font-bold text-[#0F2942]">
              Pharmaceutical &amp; Research CV Preview
            </h3>
            <p className="text-xs text-slate-500">
              Click Print / Save PDF to save a clean copy directly.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A66C2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#004182] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              aria-label="Close CV modal"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-7 text-slate-800">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-extrabold text-[#0F2942]">
              {profile.name}, {profile.credentials}
            </h2>
            <p className="text-sm font-semibold text-[#0A66C2]">{profile.tagline}</p>
            <p className="mt-1 text-xs text-slate-600">
              {profile.location} · {profile.email} · {profile.linkedin}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A66C2]">
              Education
            </h4>
            <ul className="mt-2 space-y-2 text-xs">
              {education.map((edu) => (
                <li key={edu.degree} className="flex justify-between gap-4">
                  <span>
                    <strong className="text-slate-900">{edu.degree}</strong> — {edu.institution}
                  </span>
                  <span className="shrink-0 text-slate-500">{edu.period}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A66C2]">
              Clinical &amp; Healthcare Experience
            </h4>
            <div className="mt-2 space-y-3 text-xs">
              {experience.map((exp) => (
                <div key={exp.organization}>
                  <div className="flex justify-between gap-4">
                    <strong className="text-slate-900">
                      {exp.position} · {exp.organization}
                    </strong>
                    <span className="shrink-0 text-slate-500">{exp.period}</span>
                  </div>
                  <p className="mt-0.5 text-slate-600">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A66C2]">
              Peer-Reviewed Publication
            </h4>
            {publications.map((pub) => (
              <p key={pub.id} className="mt-1.5 text-xs leading-relaxed text-slate-700">
                <strong>{pub.authors}</strong>. {pub.title}. <em>{pub.journal}</em>. {pub.publicationDate}; {pub.volumeIssue}. DOI: {pub.doi}
              </p>
            ))}
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A66C2]">
              Leadership &amp; Certifications
            </h4>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
              {leadership.map((l) => (
                <li key={l.title}>
                  <strong>{l.title}</strong> ({l.period})
                </li>
              ))}
              {certifications.map((c) => (
                <li key={c.id}>{c.title}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
