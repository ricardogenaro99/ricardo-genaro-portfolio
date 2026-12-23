import { RiExternalLinkFill } from "react-icons/ri";
import { Nav, NavLinkStyle } from "../styles/StyledComponents";
import NavLinkComponent from "./NavLinkComponent";
import { URL_GENARO_SPACE } from "app/shared/utils/globalConsts";

export const NAV_ID = "menu-principal";

const Navbar = ({ watchMenu, clickItemMenu }) => {
  return (
    <Nav id={NAV_ID} $watchMenu={watchMenu}>
      <section>
        <NavLinkComponent clickItemMenu={clickItemMenu} name="_hola" />
        <NavLinkComponent
          clickItemMenu={clickItemMenu}
          path="/sobre-mi"
          name="_sobre_mi"
        />
        <NavLinkComponent
          clickItemMenu={clickItemMenu}
          path="/proyectos"
          name="_proyectos"
        />
        <NavLinkComponent
          clickItemMenu={clickItemMenu}
          path="/contactame"
          name="_contactame"
        />
      </section>
      <section>
        <NavLinkStyle
          as="a"
          href={URL_GENARO_SPACE}
          target="_blank"
          rel="noopener noreferrer"
          onClick={clickItemMenu}
          aria-label="_blog (se abre en una pestaña nueva)"
        >
          _blog
          <RiExternalLinkFill size={15} aria-hidden="true" />
        </NavLinkStyle>
      </section>
    </Nav>
  );
};

export default Navbar;
