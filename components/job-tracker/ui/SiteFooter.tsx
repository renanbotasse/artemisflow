export function SiteFooter(): JSX.Element {
  return (
    <footer className="m-0 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-t border-[rgba(126,145,178,0.18)] bg-[rgba(2,10,38,0.62)] px-3 py-2 text-[0.68rem] leading-[1.2] tracking-[0.01em] text-[#8ea1c0]">
      <span>Built by Renan Botasse</span>
      <a
        className="text-[#9ec7ff] no-underline transition-colors hover:text-[#c0ddff] hover:underline"
        href="https://github.com/renanbotasse"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>
      <a
        className="text-[#9ec7ff] no-underline transition-colors hover:text-[#c0ddff] hover:underline"
        href="https://www.linkedin.com/in/renanbotasse/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <a
        className="text-[#9ec7ff] no-underline transition-colors hover:text-[#c0ddff] hover:underline"
        href="https://hackernoon.com/u/renanb"
        target="_blank"
        rel="noopener noreferrer"
      >
        HackerNoon
      </a>
    </footer>
  );
}
