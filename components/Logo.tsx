export default function Logo({ className = "w-6 h-6" }: { className?: string }) {
  // Simple asterisk/gear-like mark
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6L12 11l-3.2 1.9.6-3.6L6.8 6.3l3.6-.5L12 2.5z" fill="currentColor" fillOpacity=".9"/>
    </svg>
  );
}

