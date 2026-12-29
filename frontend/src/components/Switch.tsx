interface SwitchProps {
  checked: boolean;
  disabled?: boolean;
  labelledBy: string;
  describedBy?: string;
  onChange: (checked: boolean) => void;
}

/** Toggle whose thumb stretches toward the other side while it is pressed. */
export default function Switch({
  checked,
  disabled = false,
  labelledBy,
  describedBy,
  onChange,
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      aria-disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className="group inline-flex h-11 w-14 flex-none items-center justify-center rounded-full"
    >
      <span
        aria-hidden="true"
        className={`relative h-8 w-14 rounded-full border transition-colors duration-300 ${
          checked ? 'border-button bg-button' : 'border-field bg-segment'
        }`}
      >
        <span
          className={`absolute left-[3px] top-[3px] h-6 w-6 rounded-full transition-all duration-300 ease-out group-active:w-8 ${
            checked
              ? 'translate-x-6 bg-button-text group-active:translate-x-4'
              : 'translate-x-0 bg-ink'
          }`}
        />
      </span>
    </button>
  );
}
