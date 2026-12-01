export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap flex flex-wrap items-baseline justify-between gap-3 border-t border-paper/20 py-6 text-xs text-paper/60">
        <p>© 2026 Oguzhan Durace</p>
        <p>
          Set in Newsreader and IBM Plex.{' '}
          <a
            href="https://github.com/dureys/dureys.github.io"
            className="inline-block py-2.5 underline decoration-paper/40 underline-offset-4 hover:text-paper"
          >
            Source on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
