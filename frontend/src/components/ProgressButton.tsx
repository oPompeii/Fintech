interface ProgressButtonProps {
  busy: boolean;
  label: string;
  busyLabel: string;
}

/** Submit button that fills a progress bar while the request is running. */
export default function ProgressButton({ busy, label, busyLabel }: ProgressButtonProps) {
  return (
    <button
      type="submit"
      aria-disabled={busy}
      onClick={(e) => busy && e.preventDefault()}
      className="btn-primary relative min-h-[52px] w-full overflow-hidden"
    >
      <span aria-live="polite">{busy ? busyLabel : label}</span>
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-1.5 origin-left bg-progress ${
          busy ? 'scale-x-100 transition-transform duration-[1200ms] ease-in-out' : 'scale-x-0'
        }`}
      />
    </button>
  );
}
