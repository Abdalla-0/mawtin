import { Mail, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

type InfoItem = {
  icon: React.ReactNode;
  lines: string[];
};

type Props = {
  address?: string[];
  emails?: string[];
  phones?: string[];
};

const ContactInfo = ({ emails, phones }: Props) => {
  const t = useTranslations("shared.contact");
  const items: InfoItem[] = [
    {
      icon: <Mail size={40} strokeWidth={.5} />,
      lines: emails ?? ["abdalla.ateff0@gmail.com"],
    },
    {
      icon: <Phone size={40} strokeWidth={.5} />,
      lines: phones ?? ["+(20) 111-812-5994"],
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-primary">{t("info")}</h3>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-4">
          <span>{item.icon}</span>
          <div>
            {item.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
