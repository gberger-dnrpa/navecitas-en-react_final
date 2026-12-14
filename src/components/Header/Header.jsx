import { Nav } from "../Nav/Nav";
import { Link } from "react-router-dom";
import logo from "/logo.png";
import "./Header.css";

export const Header = () => {
  return (
    <header>
      <div className="logo-container">
        <Link to={"/"}>
          <img src={logo} alt="logo" />
          <span> NAVECITAS </span>
        </Link>
      </div>
      <Nav />
    </header>
  );
};
