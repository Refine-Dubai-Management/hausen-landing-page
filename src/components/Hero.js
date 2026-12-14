import Image from "next/image";
import Link from "next/link";
import logo from "../../public/images/hausen-logo.png";

const FACTS = ["Est. 2015", "7 Private Enterprises"];
const LOCATIONS = ["Romania", "Georgia", "UAE"];

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-forest text-white">
      {/* Background */}
      <Image
        src="/images/banner.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-12 pt-32 text-center lg:pt-28">
        <Image
          src={logo}
          alt="Hausen Developments"
          preload
          sizes="(min-width: 1024px) 277px, (min-width: 640px) 252px, 202px"
          className="my-3 h-auto w-[202px] sm:my-4 sm:w-[252px] lg:w-[277px]"
        />

        <h1 className="mt-14 flex flex-col items-center sm:mt-16 lg:mt-[76px]">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold-pale">
            The Benchmark In
          </span>
          <span className="mt-3 whitespace-nowrap font-script text-[42px] font-normal leading-[1.2] min-[375px]:text-[48px] sm:text-[72px] lg:text-[84px]">
            Boutique Living
          </span>
        </h1>
        <p className="mt-4 max-w-[560px] text-[11px] uppercase leading-relaxed tracking-[0.2em] text-white lg:max-w-none">
          Design-led homes built with integrity, discipline and a promise to deliver more than
          expected.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row lg:mt-16">
          <Link
            href="#haus-99"
            className="min-w-[166px] bg-gold px-7 py-[15px] text-[11px] uppercase tracking-[0.22em] text-forest transition-colors hover:bg-gold-light"
          >
            Discover Haus 99
          </Link>
          <Link
            href="#about"
            className="min-w-[120px] border border-white/80 px-7 py-[14px] text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:border-gold hover:text-gold-light"
          >
            Our Story
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/30">
        <div className="container-site flex flex-col gap-4 py-7 text-[11px] uppercase tracking-[0.22em] text-white/70 lg:flex-row lg:items-center lg:justify-between lg:py-[30px]">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 md:gap-x-14">
            {FACTS.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
            <li>
              {LOCATIONS.map((loc, i) => (
                <span key={loc}>
                  {i > 0 && <span className="mx-3 text-white/40" aria-hidden="true">·</span>}
                  {loc}
                </span>
              ))}
            </li>
          </ul>
          <a href="#about" className="hidden transition-colors hover:text-gold-light lg:block">
            Scroll to Explore
          </a>
        </div>
      </div>
    </section>
  );
}
