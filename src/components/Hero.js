import Image from "next/image";
import Link from "next/link";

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
        quality={85}
        className="object-cover"
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-12 pt-32 text-center lg:pt-28">
        <h1 className="sr-only">Hausen Developments</h1>
        <Image
          src="/images/banner-logo.svg"
          alt="Hausen Developments"
          width={374}
          height={219}
          preload
          unoptimized
          className="h-auto w-[240px] sm:w-[300px] lg:w-[330px]"
        />

        <p className="mt-16 text-[10px] uppercase tracking-[0.3em] text-white/85 sm:mt-20 lg:mt-[90px]">
          The Benchmark In
        </p>
        <p className="mt-3 font-script text-[52px] leading-[1.2] sm:text-[72px] lg:text-[84px]">
          Boutique Living
        </p>
        <p className="mt-4 max-w-[560px] text-[10px] uppercase leading-relaxed tracking-[0.2em] text-white sm:text-[11px] lg:max-w-none">
          Design-led homes built with integrity, discipline and a promise to deliver more than
          expected.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row lg:mt-16">
          <Link
            href="#haus-99"
            className="min-w-[166px] bg-gold px-7 py-[15px] text-[10px] uppercase tracking-[0.22em] text-forest transition-colors hover:bg-gold-light sm:text-[11px]"
          >
            Discover Haus 99
          </Link>
          <Link
            href="#about"
            className="min-w-[120px] border border-white/80 px-7 py-[14px] text-[10px] uppercase tracking-[0.22em] text-white transition-colors hover:border-gold hover:text-gold-light sm:text-[11px]"
          >
            Our Story
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/30">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-7 text-[10px] uppercase tracking-[0.22em] text-white/70 sm:flex-row sm:items-center sm:justify-between md:px-12 lg:px-20 lg:py-[30px]">
          <ul className="flex flex-wrap items-center gap-x-14 gap-y-3">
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
          <a href="#about" className="hidden transition-colors hover:text-gold-light sm:block">
            Scroll to Explore
          </a>
        </div>
      </div>
    </section>
  );
}
