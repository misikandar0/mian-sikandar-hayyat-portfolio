import { useEffect, useState } from "react";
import { ShieldCheck, Eye, ExternalLink, X, FileCheck2, Info } from "lucide-react";

export default function CertificationsSection({ certifications }) {
  const categories = ["All", ...new Set(certifications.map((c) => c.category))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);

  const filtered =
    activeCategory === "All"
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="certifications"
      className="border-b border-slate-200 bg-white py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
              Verified Credentials
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
              Certifications &amp; Professional Development
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Original verified certificates across Good Clinical Practice (NIDA CTN &amp; PACRA), clinical hospital training, and scientific writing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#0F2942] text-white shadow-2xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-sky-50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/40 transition hover:border-blue-200 hover:bg-white hover:shadow-md"
            >
              <div>
                {cert.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="group relative block w-full overflow-hidden border-b border-slate-200 bg-white cursor-pointer no-print"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-44 w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-[#0F2942]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Eye className="h-3 w-3" />
                      Preview
                    </span>
                  </button>
                )}

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0A66C2]">
                      <ShieldCheck className="h-3 w-3" />
                      {cert.category}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {cert.issueDate}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold leading-snug text-[#0F2942]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#0A66C2]">
                    {cert.issuer}
                  </p>
                  {cert.signatory && (
                    <p className="mt-1 text-[11px] text-slate-500">
                      {cert.signatory}
                    </p>
                  )}
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {cert.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 px-5 py-3.5 no-print">
                {cert.expiryDate && cert.expiryDate !== "N/A" ? (
                  <span className="text-[11px] text-slate-500">
                    Expiry: <strong className="text-slate-700">{cert.expiryDate}</strong>
                  </span>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0A66C2] transition hover:bg-sky-50 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Full
                  </button>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0A66C2] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#004182]"
                    >
                      Verify
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Registered Pharmacist (RPh) Privacy Note */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs leading-relaxed text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0A66C2]" />
          <div>
            <span className="font-bold text-[#0F2942]">
              Registered Pharmacist (RPh) Credential:{" "}
            </span>
            Professional registration details are held privately per regulatory confidentiality preferences and are available directly to verified academic or healthcare employers upon request.
          </div>
        </div>
      </div>

      {/* Certificate Gallery Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs no-print"
          onClick={() => setSelectedCert(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A66C2]">
                  {selectedCert.category}
                </span>
                <h3
                  id="cert-modal-title"
                  className="mt-1 text-lg font-bold text-[#0F2942]"
                >
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  {selectedCert.issuer}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="mx-auto max-h-[60vh] w-full rounded-xl border border-slate-200 bg-slate-50 object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-blue-200 bg-sky-50/50 px-6 py-10 text-center">
                  <FileCheck2 className="h-10 w-10 text-[#0A66C2]" />
                  <p className="mt-3 text-sm font-bold text-[#0F2942]">
                    Certificate Scan Pending Upload
                  </p>
                </div>
              )}

              <div
                className={`mt-4 grid gap-3 rounded-xl bg-slate-50 p-3.5 text-xs ${
                  selectedCert.expiryDate && selectedCert.expiryDate !== "N/A"
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >
                <div>
                  <span className="block text-slate-400">Issue / Completion</span>
                  <span className="font-semibold text-slate-800">
                    {selectedCert.issueDate}
                  </span>
                </div>
                {selectedCert.expiryDate && selectedCert.expiryDate !== "N/A" && (
                  <div>
                    <span className="block text-slate-400">Expiration</span>
                    <span className="font-semibold text-slate-800">
                      {selectedCert.expiryDate}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A66C2] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
