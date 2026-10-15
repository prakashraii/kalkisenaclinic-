import AppIcon from "@/components/Icon";
import type { FooterContactItem as FooterContactItemType } from "@/data/footer";

type FooterContactItemProps = {
  item: FooterContactItemType;
};

export default function FooterContactItem({ item }: FooterContactItemProps) {
  const opensNewTab = item.href.startsWith("http");

  return (
    <a
      href={item.href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      className="group flex items-start gap-3 rounded-lg outline-offset-4 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
    >
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
        <AppIcon
          icon={item.icon}
          width={18}
          height={18}
          className="text-[#00C918]"
          aria-hidden
        />
      </div>

      <div className="min-w-0">
        <p className="text-sm text-white/80">{item.label}</p>
        <p className="mt-0.5 text-base leading-normal text-white underline-offset-2 group-hover:underline">
          {item.value}
        </p>
      </div>
    </a>
  );
}
