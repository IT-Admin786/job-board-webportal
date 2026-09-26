import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

interface ContactDetail {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon;
}

export const CONTACT_DETAILS: ContactDetail[] = [
  {
    label: "Email",
    value: "support@rolenaro.com",
    href: "mailto:support@rolenaro.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "(000) 000-0000",
    href: "tel:+10000000000",
    icon: Phone,
  },
  {
    label: "Address",
    value: "123 Placeholder Street, City, ST 00000",
    icon: MapPin,
  },
];

export const CONTACT_MESSAGE_MIN_LENGTH = 10;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
