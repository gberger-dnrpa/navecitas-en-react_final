import "./Footer.css";
import logoW from "/logoWhatsapp.png";
import logoI from "/logoInstagram.png";

export const Footer = () => {
  return (
    <footer>
      <nav>
        <ul className="nav-list">
          <li><a href="https://wa.me/3484550499" target="_blank"><img src={logoW} alt="logoW" className="logosPie" /></a></li>
          <li><a href="https://www.instagram.com/?hl=es" target="_blank"><img src={logoI} alt="logoI" className="logosPie" /></a></li>
        </ul>
      </nav>
    </footer>
  );
};
