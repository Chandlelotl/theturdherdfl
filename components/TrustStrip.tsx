import { stagger } from "@/lib/motion";

// Trust band from the approved design.
const items = [
  "No long-term contracts",
  "Video-verified visits",
  "Eco-friendly products",
  "60-second online booking",
];

export default function TrustStrip() {
  return (
    <div className="border-y border-line bg-surface">
      <ul className="mx-auto flex max-w-[1140px] flex-wrap justify-center gap-x-11 gap-y-3.5 px-6 py-[18px] text-[13.5px] font-semibold tracking-[0.04em] text-ink-soft uppercase">
        {items.map((item, i) => (
          <li key={item} className="reveal" style={stagger(i)}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
