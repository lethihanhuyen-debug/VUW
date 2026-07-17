import { Mail, MapPin, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import type { SocialLink } from "@/types";

const iconMap: Record<SocialLink["icon"], ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  mail: Mail,
  phone: Phone,
  mapPin: MapPin,
};

export function SocialIcon({ icon, className }: { icon: SocialLink["icon"]; className?: string }) {
  const Icon = iconMap[icon];
  return <Icon className={className} />;
}
