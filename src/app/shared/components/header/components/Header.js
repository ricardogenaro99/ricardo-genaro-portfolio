import { useEffect, useState } from "react";
import { RiCloseFill, RiMenuFill } from "react-icons/ri";
import { Link, useLocation } from "react-router-dom";
import { device } from "../../../styles/Breakpoints";
import {
  ButtonMenu,
  HeaderContainer,
  sizeButtonMenu,
} from "../styles/StyledComponents";
import Navbar, { NAV_ID } from "./Navbar";

const Header = () => {
  const [watchMenu, setWatchMenu] = useState(false);
  const { pathname } = useLocation();
  const [menuPathname, setMenuPathname] = useState(pathname);

  // Cualquier cambio de ruta cierra el menú, también con Atrás o el nombre.
  // Se ajusta durante el render para no pintar la página nueva tapada.
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setWatchMenu(false);
  }

  // Al pasar a escritorio el menú deja de plegarse: no debe seguir abierto al
  // volver a estrechar la ventana
  useEffect(() => {
    const narrow = window.matchMedia?.(device.tabletM);
    if (!narrow) return undefined;
    const closeOnDesktop = ({ matches }) => {
      if (!matches) setWatchMenu(false);
    };
    narrow.addEventListener("change", closeOnDesktop);
    return () => narrow.removeEventListener("change", closeOnDesktop);
  }, []);

  const MenuIcon = watchMenu ? RiCloseFill : RiMenuFill;

  const clickItemButtonMenu = () => setWatchMenu(!watchMenu);

  return (
    <HeaderContainer>
      <div className="container-header">
        <div className="name-portfolio">
          <Link to="/">
            <span className="name-text">ricardo-genaro</span>
          </Link>

          <ButtonMenu
            type="button"
            aria-label={watchMenu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={watchMenu}
            aria-controls={NAV_ID}
            onClick={clickItemButtonMenu}
          >
            <MenuIcon size={sizeButtonMenu} aria-hidden="true" />
          </ButtonMenu>
        </div>

        <Navbar
          watchMenu={watchMenu}
          clickItemMenu={() => setWatchMenu(false)}
        />
      </div>
    </HeaderContainer>
  );
};

export default Header;
