import React from "react";
import { NavLink } from "react-router-dom";
import "./styles/Menu.css";

export default function Menu() {
  return (
    <>
      <nav className="menu">
        <ul className="menu__lista">
          <li>
            <NavLink to="/" className="menu__enlace" end>
              Home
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
          <li>
            <NavLink to="/aficiones" className="menu__enlace">
              Aficiones
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}
