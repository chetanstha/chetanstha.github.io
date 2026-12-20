import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./ui/icons";
import CurrentYear from "./ui/CurrentYear";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-white/10">
      <div className="container flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row dark:text-slate-400">
        <p>
          © <CurrentYear initial={new Date().getFullYear()} /> {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-primary-600 dark:hover:text-primary-300">
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-primary-600 dark:hover:text-primary-300">
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a href="#top" className="hover:text-primary-600 dark:hover:text-primary-300">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
