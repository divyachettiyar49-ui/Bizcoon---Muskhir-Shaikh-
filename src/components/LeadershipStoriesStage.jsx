import { useRef } from "react";
import SocialIcon from "./SocialIcon";
import { about, stories } from "../data/leadershipProfile";

// Layout 2 of page 06: About me (left), the chosen story (centre), Recent Stories (right).
// Click a story on the right and its banner and text replace the centre.
export default function LeadershipStoriesStage({ activeId, onChange }) {
  const panelRef = useRef(null);
  const story = stories.find((s) => s.id === activeId) ?? stories[0];

  return (
    <div className="ldr-stories">
      <aside className="ldr-about" aria-label={about.heading}>
        <h2 className="ldr-col-title">{about.heading}</h2>
        <img src={about.portrait} alt={about.portraitAlt} className="ldr-about-img" />
        <p className="ldr-about-note">{about.caption}</p>

        <h3 className="ldr-col-title ldr-connect-title">{about.connectHeading}</h3>
        <ul className="ldr-socials">
          {about.socials.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noreferrer noopener" aria-label={s.label}>
                <SocialIcon id={s.id} />
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <article className="ldr-story" id="ldr-story-panel" ref={panelRef} aria-live="polite">
        <div className="ldr-story-body" key={story.id}>
          <h2 className={story.articleTitle ? "ldr-story-title" : "ldr-sr-only"}>
            {story.articleTitle ?? story.title}
          </h2>
          <img src={story.image} alt={story.imageAlt} className="ldr-story-img" />
          <div className="ldr-story-text">
            {story.subtitle && <p className="ldr-story-subtitle">{story.subtitle}</p>}
            {story.sections
              ? story.sections.map((section, sectionIndex) => (
                  <section className="ldr-story-section" key={section.heading ?? sectionIndex}>
                    {section.heading && <h3>{section.heading}</h3>}
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </section>
                ))
              : story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            {story.closingQuestion && (
              <p className="ldr-story-closing">{story.closingQuestion}</p>
            )}
            {story.editorialNote && (
              <p className="ldr-story-editorial-note">{story.editorialNote}</p>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
