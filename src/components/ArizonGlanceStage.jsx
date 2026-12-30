import { useState } from "react";
import { Factory, Lightbulb, Target } from "lucide-react";
import ArizonMap from "./ArizonMap";
import { Eyebrow } from "./ArizonHeroStage";
import {
  arizon,
  DEFAULT_PRESENCE,
  ecosystem,
  mission,
  stats,
  vision,
} from "../data/arizonProfile";

export default function ArizonGlanceStage() {
  const [selected, setSelected] = useState(DEFAULT_PRESENCE);

  return (
    <div className="arizon-glance-stage">
      <div className="arizon-glance-map">
        <ArizonMap selected={selected} onSelect={setSelected} />
      </div>

      <div className="arizon-glance-main">
        <div className="arizon-glance-head">
          <Eyebrow>{arizon.eyebrow}</Eyebrow>
          <img src={arizon.logo} alt={arizon.logoAlt} className="arizon-logo arizon-logo-lg" />
        </div>

        <div className="arizon-cards">
          <section className="arizon-card arizon-stats" aria-label="Arizon in numbers">
            {stats.map((s, i) => (
              <div className="arizon-stat" key={`${s.value}-${i}`}>
                <Factory size={12} strokeWidth={1.8} aria-hidden="true" />
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </section>

          <section className="arizon-card arizon-vision">
            <h3>{vision.title}</h3>
            <Lightbulb size={26} strokeWidth={1.3} aria-hidden="true" />
            <p>{vision.text}</p>
          </section>

          <section className="arizon-card arizon-mission">
            <h3>{mission.title}</h3>
            <Target size={26} strokeWidth={1.3} aria-hidden="true" />
            <p>{mission.text}</p>
          </section>

          <section className="arizon-card arizon-ecosystem">
            <h3>{ecosystem.title}</h3>
            <ul>
              {ecosystem.items.map((item) => (
                <li key={item.label}>
                  <img src={item.image} alt={item.label} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
