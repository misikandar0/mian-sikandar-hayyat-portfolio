import { useEffect, useState } from "react";
import { Beaker, CheckCircle2, ExternalLink, Info, Sparkles, Users, Eye, X } from "lucide-react";

export default function CanifixSection({ innovation }) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="canifix"
      className="border-b border-slate-200 bg-white py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-[#F0F7FF] via-white to-sky-50/80 shadow-sm">
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
            {/* Left Narrative */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-bold text-[#0A66C2] shadow-2xs">
                <Beaker className="h-3.5 w-3.5" />
                Featured Pharmaceutical Innovation
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2942] sm:text-4xl">
                {innovation.name}
              </h2>
              <p className="mt-2 text-base font-semibold text-[#0A66C2]">
                {innovation.subtitle}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    The Problem Addressed
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {innovation.problem}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Research Motivation
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {innovation.motivation}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Formulation &amp; Innovation Objectives
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {innovation.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A66C2]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-blue-100 bg-white p-4 text-xs leading-relaxed text-slate-700">
                  <p className="flex items-center gap-1.5 font-bold text-[#0F2942]">
                    <Users className="h-4 w-4 text-[#0A66C2]" />
                    Supervision &amp; Research Team
                  </p>
                  <p className="mt-1">
                    <strong>Supervisor:</strong> {innovation.supervisor}
                  </p>
                  <p className="mt-1">
                    <strong>Team &amp; Faculty Support:</strong> {innovation.collaborators}
                  </p>
                  <p className="mt-1.5 text-[#0A66C2]">
                    <strong>Filing Status:</strong> {innovation.filingNote}
                  </p>
                </div>
              </div>

              {/* Scientific & Regulatory Integrity Disclaimer */}
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <span className="font-bold">Scientific &amp; Regulatory Note: </span>
                  {innovation.disclaimer}
                </div>
              </div>
            </div>

            {/* Right R&D Roadmap & Prototype Photos */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-2xs">
                <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#0A66C2]" />
                    <h3 className="text-sm font-bold text-[#0F2942]">
                      Product-Development Journey
                    </h3>
                  </div>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0A66C2]">
                    {innovation.statusBadge}
                  </span>
                </div>

                <div className="space-y-3.5">
                  {innovation.journeySteps.map((step) => (
                    <div
                      key={step.step}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2942] text-xs font-extrabold text-white">
                        {step.step}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {step.title}
                        </h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actual CANIFIX Prototype Photos */}
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-2xs">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                    Prototype Presentation Photos
                  </h4>
                  <a
                    href={innovation.postUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0A66C2] hover:underline no-print"
                  >
                    LinkedIn Post
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {innovation.images.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className="group relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50 cursor-pointer"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="h-24 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-slate-900/0 transition group-hover:bg-slate-900/25">
                        <Eye className="h-4 w-4 text-white opacity-0 transition group-hover:opacity-100" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs no-print"
          onClick={() => setSelectedImage(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold text-[#0F2942]">{selectedImage.alt}</p>
              <button
                type="button"
                aria-label="Close CANIFIX image"
                onClick={() => setSelectedImage(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="mx-auto max-h-[75vh] rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
