import { ExternalLink, Sparkles } from "lucide-react";

export default function BeyondClassroomSection({ posts }) {
  return (
    <section
      id="activities"
      className="border-b border-slate-200 bg-white py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0A66C2]">
              Professional Milestones &amp; Engagement
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
              Beyond the Classroom
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Highlights across scientific publishing, clinical pharmacy rotations, HealthTech innovation, conferences, and student leadership.
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/mian-sikandar-hayyat/recent-activity/all/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A66C2] hover:underline no-print"
          >
            View All Activity on LinkedIn
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition hover:border-blue-200 hover:bg-white hover:shadow-md"
            >
              <div>
                {post.imageUrl ? (
                  <div className="relative">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="h-48 w-full object-cover object-top"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0F2942]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      {post.tag}
                    </span>
                  </div>
                ) : (
                  <div className="flex h-28 items-center justify-between bg-gradient-to-r from-[#0F2942] via-[#0A66C2] to-sky-500 px-6 text-white">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold">
                      {post.tag}
                    </span>
                    <Sparkles className="h-5 w-5 text-sky-200" />
                  </div>
                )}

                <div className="p-6">
                  <h3 className="text-base font-bold leading-snug text-[#0F2942]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-slate-200/70 px-6 py-4 no-print">
                <a
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A66C2] hover:text-[#004182]"
                >
                  {post.linkLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {post.secondaryLink && (
                  <a
                    href={post.secondaryLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0A66C2]"
                  >
                    {post.secondaryLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
