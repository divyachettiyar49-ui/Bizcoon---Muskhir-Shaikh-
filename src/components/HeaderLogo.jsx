import "../styles/InteractiveIndiaSection.css";

export const LOGO_SRC = "/images/bizcoonlogo.png";

export default function HeaderLogo({ src = LOGO_SRC }) {
  return (
    <div className="bizcoon-header-logo">
      <img src={src} alt="Bizcoon Logo" className="bizcoon-logo" />
    </div>
  );
}
