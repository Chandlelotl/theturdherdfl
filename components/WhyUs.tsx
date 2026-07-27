import Image from "next/image";
import { stagger } from "@/lib/motion";
import { whyUsImage } from "@/lib/site";

// docs/02-page-spec.md §3 — copy verbatim; layout from the design.
const items = [
  {
    title: "3-Second Gate-Lock Video",
    body: "Video proof sent after every sweep so your pets stay safe.",
  },
  {
    title: "Canine Stool Health Alerts",
    body: "Immediate texts if our team spots signs of pet digestive issues.",
  },
  {
    title: "Eco-Friendly Sanitation",
    body: "100% plant-based compostable bags and organic, pet-safe yard deodorizer.",
  },
  {
    title: "Block Captain Discounts",
    body: "Save 15% when 2 or more neighbors on your street sign up.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="scroll-mt-[70px] bg-brand-700"
    >
      <div className="mx-auto flex max-w-[1140px] flex-wrap items-center gap-14 px-6 py-[88px]">
        <div className="relative min-h-[380px] min-w-[280px] flex-[1_1_340px] self-stretch overflow-hidden rounded-[18px]">
          <Image
            src={whyUsImage.src}
            alt={whyUsImage.alt}
            fill
            sizes="(max-width: 767px) 100vw, 460px"
            className="object-cover"
          />
        </div>

        <div className="reveal min-w-[300px] flex-[1_1_480px]">
          <p className="mb-3 text-[13px] font-semibold tracking-[0.1em] text-brand-300 uppercase">
            The difference
          </p>
          <h2
            id="why-heading"
            className="mb-2.5 font-display text-[clamp(30px,4vw,42px)] font-extrabold tracking-[-0.025em] text-white"
          >
            Why The Turd Herd?
          </h2>
          <p className="mb-9 text-base text-on-dark">
            Features the other guys don&apos;t offer.
          </p>

          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-[repeat(auto-fit,minmax(230px,1fr))]">
            {items.map((item, i) => (
              <li
                key={item.title}
                className="reveal border-t border-white/20 pt-[18px]"
                style={stagger(i)}
              >
                <h3 className="mb-2 font-display text-[17.5px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-on-dark">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
