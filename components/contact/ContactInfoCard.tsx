import AppIcon from "@/components/Icon";

type ContactInfoCardProps = {
  label: string;
  value: string;
  href: string;
  icon: string;
};

export default function ContactInfoCard({ label, value, href, icon }: ContactInfoCardProps) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm outline-offset-4 transition hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
        <AppIcon icon={icon} width={20} height={20} className="text-white" aria-hidden />
      </div>

      <div className="min-w-0">
        <p className="text-sm text-white/70">{label}</p>
        <p className="mt-0.5 text-base leading-normal text-white underline-offset-2 group-hover:underline">
          {value}
        </p>
      </div>
    </a>
  );
}
