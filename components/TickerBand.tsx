const items = ["Digital Marketing", "Social Media", "CRM", "Consulting", "Growth System"];

export default function TickerBand() {
  return (
    <div className="border-y border-brand-wash3 bg-brand-wash">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
        {items.map((item, i) => (
          <span key={item} className="flex items-center gap-6 text-[15px] text-ink-muted sm:text-lg">
            {item}
            {i < items.length - 1 && (
              <span className="hidden h-2 w-2 rounded-full bg-brand sm:block" aria-hidden />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
