import Image from "next/image";
import archImage from "../../public/images/jvt_arch.jpg";

const HIGHLIGHTS = [
  "More than 30 parks and expansive green corridors",
  "Positioned between Al Khail Road and Sheikh Mohammed Bin Zayed Road",
  "Effortless access to Dubai Marina, Palm Jumeirah and Downtown Dubai",
];

export default function Destination() {
  return (
    <section id="destination" aria-labelledby="destination-heading" className="bg-ivory text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-20 md:px-12 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-12 lg:px-20 xl:grid-cols-[minmax(0,580px)_minmax(0,540px)] xl:justify-between xl:pb-[160px] xl:pl-[120px] xl:pr-[100px] xl:pt-[120px]">
        {/* Left: heading, copy and highlights */}
        <div>
          <p className="font-body text-[10px] uppercase leading-[1.8] tracking-[0.235em] text-gold-deep xl:mt-[6px] xl:leading-none">
            The destination
            <span aria-hidden="true" className="ml-[11px] mr-[10px]">·</span>
            <span className="sr-only">, </span>
            Jumeirah Village Triangle
          </p>

          <h2
            id="destination-heading"
            className="mt-4 font-script text-[27px] font-normal leading-[1.15] text-forest min-[375px]:text-[32px] sm:max-lg:text-[45.5px] lg:mt-[20px] lg:max-xl:text-[38px] xl:max-[1399px]:text-[54px] min-[1400px]:text-[60px] xl:whitespace-nowrap"
          >
            A Global Benchmark <br />
            <span className="ml-[0.6em]">for Modern Living</span>
          </h2>

          <div className="mt-8 max-w-[560px] space-y-[20px] font-body text-[16px] font-light leading-[27px] text-[#5b544a] xl:mt-[34px]">
            <p>
              Dubai stands as a global centre of world-class infrastructure and forward-thinking
              urban planning. JVT is one of its most intelligently master-planned residential
              districts: an established, low-density community with a serene neighbourhood
              atmosphere.
            </p>
            <p>
              For Haus 99, JVT delivers the ideal balance: a mature, green environment engineered
              for enduring value and daily privacy.
            </p>
          </div>

          <ul className="mt-12 font-body text-[16px] font-light leading-[22px] xl:mt-[48px]">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex gap-[18px] border-b border-gold pb-[16px] pt-[17px] first:pt-0"
              >
                <span
                  aria-hidden="true"
                  className="ml-[1px] mt-[8px] block size-[5.7px] shrink-0 rotate-45 bg-gold"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: image */}
        <div className="relative aspect-[540/576] w-full self-start">
          <Image
            src={archImage}
            alt="Dubai skyline at sunset framed by a sculptural arch on a waterfront promenade"
            fill
            sizes="(min-width: 1280px) 540px, (min-width: 1024px) 40vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
