import { useState } from "react";
import { RiCloseFill, RiMenuFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import {
  ButtonMenu,
  HeaderContainer,
  sizeButtonMenu,
} from "../styles/StyledComponents";
import Navbar, { NAV_ID } from "./Navbar";

const Header = () => {
  const [watchMenu, setWatchMenu] = useState(false);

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
