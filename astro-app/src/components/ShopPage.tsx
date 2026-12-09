import { ADDONS, MENU_CATEGORIES, SITE } from "@/lib/site-data";

const pillClass =
  "rounded-[15px] border border-orange px-6 py-[7px] text-base text-orange transition-colors duration-300 hover:bg-orange hover:text-white";

const orderButtonClass =
  "inline-block rounded-[15px] border border-white px-[50px] py-[10px] text-base text-white transition-colors duration-300 hover:bg-white hover:text-orange";

export default function ShopPage() {
  return (
    <div className="px-6 py-[19px] md:px-10">
      <div className="mx-auto max-w-[1300px] rounded-[35px] bg-cream px-6 py-16 shadow-[0_0_40px_rgba(122,64,20,0.08)] md:px-[50px]">
        <section className="pb-10">
          <div className="grid text-center md:grid-cols-[380px_1fr] md:items-start md:text-left">
            <h1 className="font-script text-[90px] leading-none text-orange sm:text-[105px] md:text-[119px]">
              Menu
            </h1>
            <div>
              <p className="text-base leading-[22px]">
                At Shiok, we take pride in presenting a rich tapestry of
                Singaporean and Fusion dishes. Our menu showcases an
                exquisite array of Rice, Noodles, and Specials that promise
                to tantalize your taste buds. From traditional favorites to
                innovative fusion creations, each dish is crafted with
                passion and authenticity.
              </p>
              <div className="mt-[34px] flex flex-wrap justify-center gap-5 md:justify-start">
                {MENU_CATEGORIES.map((cat) => (
                  <a key={cat.id} href={`#${cat.id}`} className={pillClass}>
                    {cat.title}
                  </a>
                ))}
                <a href="#addons" className={pillClass}>
                  Addons
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-orange/20" />

        {MENU_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-24 py-14"
          >
            <h2 className="mb-8 font-heading text-[22px] font-semibold text-orange">
              {category.title}
            </h2>
            <div className="grid gap-[30px] pl-5 sm:grid-cols-2 lg:grid-cols-[repeat(4,275px)]">
              {category.items.map((item) => (
                <article
                  key={item.name}
                  className="flex flex-col overflow-hidden rounded-3xl bg-orange text-white shadow-lg"
                >
                  <div className="relative h-[213px] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    {item.tag && (
                      <span className="absolute left-0 top-3 rounded-r-full bg-orange px-4 py-1 font-script text-lg text-cream shadow">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="space-y-3">
                      <h3 className="font-heading text-[21px] font-semibold">
                        {item.name}
                      </h3>
                      <p className="text-sm font-light leading-[18px] text-white/95">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex justify-center">
                      <a href={`tel:${SITE.phone}`} className={orderButtonClass}>
                        Call us to order
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section id="addons" className="scroll-mt-24 py-14">
          <h2 className="mb-8 font-heading text-[22px] font-semibold text-orange">
            Addons
          </h2>
          <div className="grid gap-[30px] pl-5 sm:grid-cols-2 lg:grid-cols-[repeat(4,275px)]">
            {ADDONS.map((addon) => (
              <article
                key={addon.name}
                className="flex flex-col overflow-hidden rounded-3xl bg-orange text-white shadow-lg"
              >
                <div className="relative h-[213px] w-full overflow-hidden">
                  <img
                    src={addon.image}
                    alt={addon.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <h3 className="font-heading text-[21px] font-semibold">
                    {addon.name}
                  </h3>
                  <div className="flex justify-center">
                    <a href={`tel:${SITE.phone}`} className={orderButtonClass}>
                      Call us to order
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="border-t border-orange/20" />

        <section className="flex flex-col items-start justify-between gap-10 pt-16 md:flex-row md:items-center md:pl-[135px] md:pr-[229px]">
          <h2 className="font-script text-[50px] leading-[1.25] text-orange sm:text-[56px]">
            Singaporean Flavors
            <br />
            with Sri Lankan Heat
          </h2>
          <a
            href="/shop"
            className="flex h-[61px] w-[280px] items-center justify-center rounded-[15px] bg-orange font-heading text-[20px] font-semibold uppercase text-white transition-opacity duration-300 hover:opacity-90"
          >
            DOWNLOAD
          </a>
        </section>
      </div>
    </div>
  );
}
