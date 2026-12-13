import { NavLink } from "react-router-dom";
import "./estilos/Menu.css";

function Menu() {
  return (
    <nav className="menu">
      <ul className="menu__lista">
        <li>
          <NavLink to="/" className="menu__enlace" end>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/contacto" className="menu__enlace">
            Contacto
          </NavLink>
        </li>
        <li>
          <NavLink to="/sobre-mi" className="menu__enlace">
            Sobre mi
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Menu;