import AppIcon from "@/components/Icon";
import AboutHeroVideo from "@/components/about/AboutHeroVideo";
import Navbar, { type NavbarProps } from "@/components/Navbar";
import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";

export type HeroSectionProps = {
  variant?: "home" | "about";
  navbarVariant?: NavbarProps["variant"];
};

export default function HeroSection({
  variant = "home",
  navbarVariant,
}: HeroSectionProps) {
  if (variant === "about") {
    return (
      <section
        id="hero"
        className="relative min-h-[420px] w-full overflow-hidden sm:min-h-[560px] lg:min-h-[810px]"
      >
        <AboutHeroVideo />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/30" />

        <PageContainer className="relative flex min-h-[inherit] flex-col pt-6 sm:pt-[41px]">
          <div className="w-full">
            <Navbar variant={navbarVariant ?? "dark"} logoHref="/" />
          </div>

          <div className="flex flex-1 items-end justify-center pb-16 text-center text-white sm:pb-24 lg:pb-[200px]">
            <h1 className="font-heading text-[36px] leading-none sm:text-[48px] lg:text-[62px]">
              About Us
            </h1>
          </div>
        </PageContainer>
      </section>
    );
  }

  return (
    <section id="hero" className="relative overflow-hidden bg-[#00176A] pb-16 sm:pb-24 lg:pb-[130px]">
      <div className="pointer-events-none absolute left-[-189px] top-[269px] h-[743px] w-[743px] rounded-full bg-black opacity-30" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[318px] bg-gradient-to-b from-black/60 via-[rgba(0,23,106,0.3)] to-transparent" />

      <div className="pointer-events-none absolute left-[100px] top-[123px] hidden h-[63px] w-[63px] rounded-full bg-white/10 xl:block" />
      <div className="pointer-events-none absolute left-[797px] top-[231px] hidden h-[471px] w-[471px] rounded-full border-[44px] border-white/10 xl:block" />
      <div className="pointer-events-none absolute left-[1196px] top-[155px] hidden h-[161px] w-[161px] rounded-full bg-white/10 xl:block" />

      <PageContainer className="relative pt-6 sm:pt-[41px]">
        <div className="w-full">
          <Navbar />
        </div>

        <div className="mt-10 text-white sm:mt-16 lg:mt-[182px]">
          <p className="text-2xl font-normal leading-none sm:text-4xl lg:text-[52px]">
            Join the
          </p>

          <h1 className="font-heading mt-3 max-w-[838px] text-[36px] leading-[1.15] sm:mt-[14px] sm:text-[48px] lg:text-[62px]">
            Kalkisena Clinic for free checkup
          </h1>

          <p className="mt-5 text-base font-medium sm:mt-[29px] sm:text-lg">
            Find clinic center near you
          </p>

          <div className="mt-4 flex w-full max-w-[910px] flex-col gap-2 rounded-[14px] bg-white p-2 sm:mt-[18px] sm:h-[63px] sm:flex-row sm:items-center sm:gap-0 sm:p-0 sm:pl-6 sm:pr-1.5">
            <input
              type="text"
              placeholder="City and State or Zip Code"
              className="min-h-11 min-w-0 flex-1 rounded-lg bg-transparent px-3 text-base text-black outline-none placeholder:text-black/40 sm:min-h-0 sm:rounded-none sm:px-0"
            />

            <div className="flex items-center gap-2 sm:contents">
              <div className="flex h-11 flex-1 items-center justify-center gap-1 rounded-md border border-black/30 sm:mx-3 sm:h-[51px] sm:w-[69px] sm:flex-none">
                <span className="text-base text-black/40">10</span>
                <AppIcon
                  icon="mdi:chevron-down"
                  width={20}
                  height={20}
                  aria-hidden
                  className="text-black/40"
                />
              </div>

              <span className="hidden shrink-0 text-base text-black/40 sm:mr-3 sm:inline">
                Km radius
              </span>

              <Button className="h-11 flex-1 px-4 text-base font-medium hover:bg-[#0024b3] sm:h-[51px] sm:flex-none sm:px-6">
                Find Now
              </Button>
            </div>
          </div>

          <p className="mt-6 max-w-[947px] text-sm leading-normal sm:mt-9 sm:text-base">
            Everyday, people throughout America struggle with choosing between paying for food
            and a place to live or going to the doctor and getting their needed medications.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
