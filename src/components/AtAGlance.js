import Image from "next/image";
import mapImage from "../../public/images/map.jpg";

const STATS = [
  { value: "2015", label: "Year established" },
  { value: "07", label: "Private enterprises" },
  { value: "03", label: "Operating countries: Romania, Georgia and the UAE" },
];

export default function AtAGlance() {
  return (
    <section id="at-a-glance" className="bg-sand text-forest">
      <div className="mx-auto grid max-w-[1200px] gap-14 px-6 py-24 md:px-12 lg:grid-cols-2 lg:gap-16 xl:grid-cols-[1fr_620px] xl:gap-0 xl:px-0 xl:pb-[128px] xl:pt-[117px]">
        {/* Left: heading and key figures */}
        <div>
          <h2 className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-deep xl:mt-[2px]">
              At a glance
            </span>{" "}
            <span className="mt-4 whitespace-nowrap font-script text-[36px] font-normal leading-[1.2] min-[375px]:text-[42px] sm:text-[64px] lg:text-[54px] xl:mt-[37px] xl:text-[69px]">
              Operational Reach
            </span>
          </h2>

          <dl className="mt-10 flex flex-col gap-[36px] xl:mt-[55px]">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="relative flex flex-col-reverse justify-end pl-[25px] before:absolute before:left-0 before:top-0 before:h-[96px] before:w-px before:bg-gold"
              >
                <dt className="mt-[9px] max-w-[215px] font-body text-[14px] font-light leading-[23px] text-stone">
                  {stat.label}
                </dt>
                <dd className="font-body text-[73px] font-extralight leading-none text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: map and supporting copy */}
        <div className="flex flex-col">
          <div className="relative aspect-[1242/942] w-full overflow-hidden">
            <Image
              src={mapImage}
              alt="Map marking Hausen's operating locations in Romania, Georgia and Dubai"
              fill
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <p className="mt-10 max-w-[460px] font-body text-[16.5px] font-light leading-[27px] text-stone xl:mt-[70px]">
            Through the companies and partners behind us, we draw on extensive residential and
            commercial property experience, including complex international joint ventures.
          </p>
        </div>
      </div>
    </section>
  );
}
