const ITEMS = [
  'Computer Science Engineering',
  'Artificial Intelligence & Machine Learning',
  'REVA University',
  'Selected Projects',
  'Problem Solving Through Code',
  'C · C++ · Java · Python · HTML · CSS',
];

export function SectionMarquee() {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-b border-white/[0.06] bg-[#070C1B]/60 py-3.5 select-none"
    >
      <div className="animate-marquee flex items-center text-xs tracking-wide text-[#7C8EA8]">
        {[0, 1].map((loop) => (
          <div key={loop} className="flex shrink-0 items-center">
            {ITEMS.map((text) => (
              <span key={`${loop}-${text}`} className="flex items-center whitespace-nowrap">
                <span className="px-6">{text}</span>
                <span className="text-[#4F46E5]/80">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
