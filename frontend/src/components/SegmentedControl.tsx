interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

export default function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) {
  const index = options.findIndex((option) => option.value === value);

  return (
    <div
      role="group"
      aria-label={label}
      className="relative grid rounded-lg bg-segment p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 rounded-md bg-button transition-transform duration-300 ease-out"
        style={{
          width: `calc((100% - 8px) / ${options.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`relative min-h-[44px] rounded-md px-3 text-sm font-semibold ${
            option.value === value ? 'text-button-text' : 'text-accent'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
