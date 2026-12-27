import React, { Fragment } from "react";
import avatar from "app/assets/avatar-profile.webp";
import {
  Avatar,
  CtaLink,
  HolaContainer,
} from "app/components/hola/styles/StyledComponents";
import { Coment, ImageWithSkeleton } from "app/shared/components";
import { CodeStyleContainer } from "app/shared/styles/CodeStyle";
import { URL_GENARO_SPACE, URL_GITHUB } from "app/shared/utils/globalConsts";

// Permite partir la dirección tras cada barra antes que a mitad de palabra
const withUrlBreaks = (url) =>
  url.match(/[^/]+\/*/g).map((part, i) => (
    <Fragment key={part}>
      {i > 0 ? <wbr /> : null}
      {part}
    </Fragment>
  ));

const Hola = () => {
  return (
    <HolaContainer>
      <section className="section-left">
        <div className="section-left-intro">
          <span>Hola a todos, soy</span>
          <h1>Ricardo Genaro</h1>
          <h2> {">"} Tech Lead Backend</h2>
        </div>
        <div className="section-left-actions">
          <CtaLink to="/proyectos" $primary>
            ver-proyectos
          </CtaLink>
          <CtaLink to="/contactame">contáctame</CtaLink>
        </div>
        <div className="section-left-code">
          <Coment>
            {"// piensa, relájate, inspírate y"} <b>{"<Codealo/>"}</b>
          </Coment>
          <Coment>{"// apóyate de mis proyectos en Github"}</Coment>
          <CodeStyleContainer>
            <span className="code-purple">const</span>
            <span className="code-green">githubLink</span>
            <span className="code-simb">{"="}</span>
            <a
              className="code-url code-cream"
              href={URL_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
            >
              "{withUrlBreaks(URL_GITHUB)}"
            </a>
          </CodeStyleContainer>
          <Coment>{"// explora mis publicaciones y jardín digital"}</Coment>
          <CodeStyleContainer>
            <span className="code-purple">const</span>
            <span className="code-green">personalSpace</span>
            <span className="code-simb">{"="}</span>
            <a
              className="code-url code-cream"
              href={URL_GENARO_SPACE}
              target="_blank"
              rel="noopener noreferrer"
            >
              "{withUrlBreaks(URL_GENARO_SPACE)}"
            </a>
          </CodeStyleContainer>
        </div>
      </section>
      <section className="section-right">
        <Avatar>
          <ImageWithSkeleton src={avatar} alt="avatar-profile" loading="eager" />
        </Avatar>
      </section>
    </HolaContainer>
  );
};

export default Hola;
