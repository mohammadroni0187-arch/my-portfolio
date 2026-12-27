import { cn } from "cn";
import { socials } from "@/data/site";

type SocialLinksProps = {
  className?: string;
  iconSize?: number;
};

/** Accessible GitHub / LinkedIn / Email icon links, shared by Hero, Contact and Footer. */
export function SocialLinks({ className, iconSize = 20 }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socials.map((social) => {
        const Icon = social.icon;

        return (
          <li key={social.label}>
            <a
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noreferrer" : undefined}
              aria-label={social.label}
              title={social.label}
              className="soc-link"
            >
              <Icon size={iconSize} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
