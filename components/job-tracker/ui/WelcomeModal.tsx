type WelcomeModalProps = {
  isOpen: boolean;
  onDismiss: () => void;
};

export function WelcomeModal({ isOpen, onDismiss }: WelcomeModalProps): JSX.Element | null {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[140] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <div className="absolute inset-0 bg-[rgba(3,10,27,0.72)] backdrop-blur-[2px]" />
      <section className="relative grid w-[min(680px,calc(100vw-24px))] gap-2 rounded-[20px] border border-[rgba(138,157,189,0.4)] bg-[radial-gradient(circle_at_88%_8%,rgba(56,189,248,0.16)_0%,transparent_34%),radial-gradient(circle_at_8%_92%,rgba(168,85,247,0.14)_0%,transparent_32%),linear-gradient(160deg,#081330,#0a1d46)] px-[1.15rem] py-[1.1rem] text-[#eaf2ff] shadow-[0_24px_50px_rgba(2,8,22,0.5)]">
        <h3 id="onboarding-title" className="m-0 text-[1.35rem] leading-[1.15] tracking-[-0.01em]">
          Welcome to ArtemisFlow
        </h3>
        <p className="m-0 text-[0.95rem] leading-[1.45] text-[#bdd0ee]">
          All your jobs and updates are saved only in this browser using local storage. Nothing is stored on our
          backend.
        </p>
        <p className="m-0 text-[0.95rem] leading-[1.45] text-[#bdd0ee]">
          If you clear browser cache/site data, you will lose your full history. We plan to build an optional backend
          with login and sync in a future release.
        </p>
        <footer className="mt-1 flex justify-end">
          <button
            type="button"
            className="rounded-[10px] border border-[var(--phase-accent)] bg-[var(--phase-accent)] px-4 py-2 text-sm font-semibold text-[#f8fcf5] transition-colors hover:bg-[var(--phase-accent-strong)]"
            onClick={onDismiss}
          >
            I understand
          </button>
        </footer>
      </section>
    </div>
  );
}
