/** marca DRE.dev do English Lab: o mesmo "D>" do Training Fluig, em rosa e amarelo */
export function Logo({ className = 'size-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`brand-mark shrink-0 ${className}`} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#db2777" />
      <path d="M11 10h8c7 0 11 4 11 10s-4 10-11 10h-8z" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M15 16l4 4-4 4" fill="none" stroke="#fde047" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
