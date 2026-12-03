import { Linkedin, Mail } from "lucide-react";

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-slate-200 bg-[#0F2942] py-10 text-slate-300 no-print">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-xs sm:flex-row lg:px-8">
        <div>
          <p className="text-sm font-bold text-white">
            {profile.name}, {profile.credentials}
          </p>
          <p className="mt-1 text-slate-400">
            Pharmaceutical Researcher · Healthcare Professional · University of Central Punjab, Lahore
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
          >
            <Linkedin className="h-4 w-4 text-sky-400" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
          >
            <Mail className="h-4 w-4 text-sky-400" />
            {profile.email}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl border-t border-slate-700/70 px-5 pt-5 text-center text-xs text-slate-400 lg:px-8">
        © {new Date().getFullYear()} All rights reserved ® by Mian Sikandar Hayyat &amp; Co.
      </div>
    </footer>
  );
}
