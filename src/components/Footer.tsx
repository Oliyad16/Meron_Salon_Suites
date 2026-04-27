export default function Footer() {
  return (
    <footer className="py-12 bg-editorial-bg border-t border-editorial-border">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 flex flex-col md:flex-row justify-between items-center gap-8">
        <span className="text-xl font-serif font-bold tracking-tight uppercase text-editorial-ink">
          Favour <span className="text-editorial-accent">Suites</span>
        </span>
        <div className="flex gap-8">
          {[
            { name: "Instagram", url: "https://instagram.com" },
            { name: "Facebook", url: "https://facebook.com" },
            { name: "LinkedIn", url: "https://linkedin.com" },
          ].map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold uppercase tracking-[1px] text-editorial-ink-light hover:text-editorial-accent transition-colors"
            >
              {social.name}
            </a>
          ))}
        </div>
        <span className="text-[11px] text-editorial-ink-light">
          © {new Date().getFullYear()} Favour Suites. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
