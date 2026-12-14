import { Link } from "react-router-dom";
import "./Nav.css";
import { useCart } from "../../context/CartContext";
import logoCarr from "/carrito.png";
import logoInic from "/inicio.png";

export const Nav = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav>
      <ul className="nav-list">
        <li>
          <Link to={"/"}>
            <img src={logoInic} alt="Inicio" className="logosNav" />
          </Link>
        </li>
        <li>
          <Link to={"/cart"}>
            <img src={logoCarr} alt="Carrito" className="logosNav" />
            {totalItems > 0 && <span className="incart">{totalItems}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
};
