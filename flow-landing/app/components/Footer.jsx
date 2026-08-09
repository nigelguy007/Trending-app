export default function Footer() {
  return (
    <footer className="border-t border-line/70 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-inkSoft sm:flex-row">
        <span className="font-display italic text-ink">Flow</span>
        <span>© {new Date().getFullYear()} Flow. Protect the work that matters.</span>
        <div className="flex gap-5">
          <a href="#" className="transition-colors hover:text-ink">Privacy</a>
          <a href="#" className="transition-colors hover:text-ink">Terms</a>
        </div>
      </div>
    </footer>
  );
}
