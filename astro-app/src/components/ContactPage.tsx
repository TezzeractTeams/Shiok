import ContactForm from "@/components/ContactForm";
import { CONTACT_LOCATIONS, SITE } from "@/lib/site-data";

export default function ContactPage() {
  return (
    <section
      className="relative overflow-hidden bg-contain bg-center bg-no-repeat px-6 pb-[65px] pt-[64px] md:px-10"
      style={{ backgroundImage: "url(/wp-content/uploads/2023/11/Group-114-_2_.webp)" }}
    >
      <div className="relative mx-auto grid max-w-[1172px] grid-cols-1 gap-[92px] lg:-translate-x-[9px] lg:grid-cols-[658px_1fr]">
        <div className="min-w-0">
          <div className="flex flex-col items-center gap-[22px] text-center md:flex-row md:flex-wrap md:items-center md:gap-[43px] md:text-left">
            <h1 className="font-script text-[56px] leading-none text-orange md:relative md:top-[35px] md:text-[72px]">
              Contact us
            </h1>
            <div className="flex gap-[43px] md:relative md:top-[26px] md:ml-auto md:mr-[56px]">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-orange transition-opacity duration-300 hover:opacity-90"
              >
                <svg width="42" height="42" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" fill="currentColor" />
                  <path
                    d="M13.5 9H15V6h-1.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.1l.4-3H13v-1.1c0-.5.4-.9.9-.9z"
                    fill="#fff4ee"
                  />
                </svg>
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-orange transition-opacity duration-300 hover:opacity-90"
              >
                <svg
                  width="42"
                  height="42"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.3" />
                  <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-[91px]">
            <ContactForm />
          </div>
        </div>

        <div className="-mt-[2px] space-y-[65px] pl-[19px]">
          {CONTACT_LOCATIONS.map((loc) => (
            <div key={loc.title} className="flex pt-[0px]">
              <div className="relative h-[192px] w-[200px] shrink-0">
                <div className="absolute -left-[19px] -top-[19px] h-[210px] w-[218px] -rotate-3 rounded-[22px] bg-[#fbd9c4]" />
                <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                  <img
                    src={loc.image}
                    alt={loc.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="pl-[45px] pt-[41px]">
                <h2 className="font-sans text-[22px] font-semibold leading-[26px] text-orange">
                  {loc.title}
                </h2>
                <p className="font-sans text-base leading-6 text-orange">{loc.subtitle}</p>
                <a
                  href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                  className="mt-[13px] inline-block whitespace-nowrap font-sans text-[20px] font-medium leading-7 text-orange"
                >
                  {loc.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
