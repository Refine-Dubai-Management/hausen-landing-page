import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";

const SMALL_LABEL =
  "font-body text-[10px] uppercase leading-none tracking-[0.18em] text-gold-pale";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-forest text-white"
    >
      <Image src="/images/banner.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/0 to-black/40" />

      <div className="relative mx-auto grid max-w-[1200px] gap-16 px-6 py-24 md:px-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-12 xl:grid-cols-[1fr_620px] xl:gap-0 xl:pl-0 xl:pr-[20px] xl:pb-[160px] xl:pt-[160px]">
        {/* Left: introduction and contact details */}
        <div className="flex flex-col">
          <h2 id="contact-heading" className="flex flex-col">
            <span className="font-body text-[10px] uppercase leading-[1.8] tracking-[0.24em] text-gold-pale xl:mt-[2px] xl:leading-none">
              Register your interest
            </span>{" "}
            <span className="mt-4 font-script text-[34px] font-normal leading-[1.15] min-[375px]:text-[38px] sm:text-[46px] lg:mt-[20px] xl:text-[60px]">
              Speak with our <br />
              <span className="ml-[0.5em]">Property Advisors</span>
            </span>
          </h2>

          <p className="mt-8 max-w-[390px] font-body text-[16px] font-light leading-[27px] text-white/90 xl:mt-[48px]">
            Whether you are exploring Haus 99, a strategic partnership or an investment opportunity,
            our team will guide you personally.
          </p>

          <address className="mt-14 space-y-[26px] not-italic xl:mb-[5px] xl:mt-auto">
            <div>
              <p className={SMALL_LABEL}>Visit</p>
              <p className="mt-[6px] font-body text-[18px] font-light leading-[30px] sm:text-[20px] sm:leading-[32.5px] lg:text-[18px] lg:leading-[30px] xl:text-[20px] xl:leading-[32.5px]">
                Office 604, Bay Square, Building 13
                <br />
                Business Bay, Dubai, UAE
              </p>
            </div>
            <div>
              <p className={SMALL_LABEL}>Call</p>
              <a
                href="tel:+97145646387"
                className="mt-[7px] inline-block font-body text-[18px] font-light leading-[30px] transition-colors hover:text-gold-light sm:text-[20px] sm:leading-[32.5px] lg:text-[18px] lg:leading-[30px] xl:text-[20px] xl:leading-[32.5px]"
              >
                +971 4 564 6387
              </a>
            </div>
            <div>
              <p className={SMALL_LABEL}>Email</p>
              <a
                href="mailto:info@hausen.ae"
                className="mt-[7px] inline-block font-body text-[18px] font-light leading-[30px] transition-colors hover:text-gold-light sm:text-[20px] sm:leading-[32.5px] lg:text-[18px] lg:leading-[30px] xl:text-[20px] xl:leading-[32.5px]"
              >
                info@hausen.ae
              </a>
            </div>
          </address>
        </div>

        {/* Right: enquiry form */}
        <div
          id="register"
          className="scroll-mt-8 border border-gold bg-[#063120] px-6 py-10 sm:px-[56px] sm:pb-[57px] sm:pt-[58px]"
        >
          <h3 className="sr-only">Enquiry form</h3>
          <EnquiryForm idPrefix="contact" />
        </div>
      </div>
    </section>
  );
}
