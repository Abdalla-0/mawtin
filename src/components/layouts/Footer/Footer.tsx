import Logo from "@/components/application/Logo";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import {
  CircleUserRound,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  logoUrl?: string;
  phone?: string;
  email?: string;
};
const Footer = ({ logoUrl, phone, email }: Props) => {
  const t = useTranslations();
  const footer = "footer";
  const pages = "shared.pages";

  const socialLinks = [
    {
      icon: <CircleUserRound size={20} />,
      href: "https://portfolio-zeta-one-68.vercel.app/en",
    },
    {
      icon: <Linkedin size={18} />,
      href: "https://www.linkedin.com/in/abdalla-atef/",
    },
    {
      icon: <Github size={18} />,
      href: "https://github.com/Abdalla-0/",
    },
  ];

  const contactItems = [
    {
      icon: MapPin,
      value: t(`${footer}.links.contact`),
      href: Routes.CONTACT,
      type: "link",
    },
    {
      icon: Mail,
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: Phone,
      value: phone,
      href: `tel:${phone}`,
    },
  ];

  const footerSections = [
    {
      title: `${footer}.sections.links`,
      links: [
        { name: `${pages}.home`, href: Routes.ROOT },
        { name: `${pages}.projects`, href: Routes.PROJECTS },
        { name: `${pages}.about`, href: Routes.ABOUT },
      ],
    },
  ];
  return (
    <footer className="section-margin py-10 lg:p-10 bg-primary-dark text-background dark:text-foreground">
      <div className="container">
        <div className="grid gap-6">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Logo & Description */}
            <div className="grid gap-4">
              <Logo url={logoUrl} className="w-32 h-auto" />
              <p className="text-sm mb-2">{t(`${footer}.description`)}</p>
              <div className="flex gap-10">
                {socialLinks.map((item, index) => (
                  <Link
                    href={item.href}
                    key={index}
                    className="element-center size-10 bg-background dark:bg-foreground text-primary rounded-lg"
                  >
                    {item.icon}
                  </Link>
                ))}
              </div>
            </div>
            {/* Contact Us */}
            <div className="grid md:justify-center gap-4">
              <h3 className="text-lg">{t(`${footer}.sections.contact`)}</h3>
              <ul className="grid gap-4">
                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    item.value && (
                      <li key={index} className="flex items-center gap-3">
                        <Icon className="size-5 shrink-0" />

                        {item.type === "link" ? (
                          <Link
                            href={item.href}
                            className="hover:text-primary transition-all"
                          >
                            {item.value}
                          </Link>
                        ) : (
                          <a
                            href={item.href}
                            className="hover:text-primary transition-all"
                          >
                            {item.value}
                          </a>
                        )}
                      </li>
                    )
                  );
                })}
              </ul>
            </div>
            {/* Latest Properties */}
            {footerSections.map((section, index) => (
              <div key={index} className="grid md:justify-center gap-4">
                <h3 className="text-lg">{t(section.title)}</h3>
                <ul className="grid gap-3">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      <Link
                        href={link.href}
                        className="transition-all hover:text-primary"
                      >
                        {t(link.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-4">
            &copy; 2026, {t(`${footer}.copyright.rights`)}{" "}
            <div className="flex flex-wrap gap-1">
              <span> {t(`${footer}.copyright.designer`)}</span>
              <span className="text-primary h6">Abdullah Atef</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
