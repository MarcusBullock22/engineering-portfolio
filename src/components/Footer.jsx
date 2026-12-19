import { profile } from "../data/profile";

const Footer = () => (
  <footer className="py-10 text-center text-sm text-slate-600 dark:text-slate-400">
    © {new Date().getFullYear()} {profile.name}. All rights reserved.
  </footer>
);

export default Footer;
