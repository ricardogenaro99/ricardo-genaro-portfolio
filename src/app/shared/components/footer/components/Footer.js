import { RiGithubFill, RiInstagramFill, RiLinkedinFill } from "react-icons/ri";
import { FooterContainer } from "../styles/StyledComponents";

const Footer = () => {
  return (
    <FooterContainer>
      <div className="container-fixed">
        <section className="social-footer">
          <div>encuéntrame en:</div>

          <a
            href="https://www.linkedin.com/in/ricardogenaro/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <RiLinkedinFill aria-hidden="true" />
          </a>

          <a
            href="https://www.instagram.com/ricardogenaro99/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <RiInstagramFill aria-hidden="true" />
          </a>
        </section>
        <section className="github-footer">
          <a
            href="https://github.com/ricardogenaro99"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub @ricardogenaro99"
          >
            <span>@ricardogenaro99</span>
            <RiGithubFill aria-hidden="true" />
          </a>
        </section>
      </div>
    </FooterContainer>
  );
};

export default Footer;
