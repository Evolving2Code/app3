export function RegistrationMarks({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="50" cy="50" r="8" stroke="currentColor" strokeWidth="0.5" />
      <line x1="50" y1="0" x2="50" y2="35" stroke="currentColor" strokeWidth="0.5" />
      <line x1="50" y1="65" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
      <line x1="0" y1="50" x2="35" y2="50" stroke="currentColor" strokeWidth="0.5" />
      <line x1="65" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  );
}

export function CropMarks({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <div className="absolute top-3 left-3 h-6 w-6 border-t border-l border-current opacity-40" />
      <div className="absolute top-3 right-3 h-6 w-6 border-t border-r border-current opacity-40" />
      <div className="absolute bottom-3 left-3 h-6 w-6 border-b border-l border-current opacity-40" />
      <div className="absolute bottom-3 right-3 h-6 w-6 border-b border-r border-current opacity-40" />
    </div>
  );
}
