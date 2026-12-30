import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { arizon, hero } from "../data/arizonProfile";

const ICONS = { web: Globe, mail: Mail, place: MapPin, phone: Phone };

export function Eyebrow({ children }) {
  return (
    <p className="arizon-eyebrow">
      <span className="arizon-eyebrow-line" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function ArizonHeroStage() {
  return (
    <div className="arizon-hero">
      <div className="arizon-hero-block">
        <Eyebrow>{arizon.eyebrow}</Eyebrow>
        <img src={arizon.logo} alt={arizon.logoAlt} className="arizon-logo arizon-logo-xl" />
        <p className="arizon-hero-text">{hero.text}</p>
        <ul className="arizon-contacts">
          {hero.contacts.map((c) => {
            const Icon = ICONS[c.type];
            return (
              <li key={c.label}>
                <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
                {c.href ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
