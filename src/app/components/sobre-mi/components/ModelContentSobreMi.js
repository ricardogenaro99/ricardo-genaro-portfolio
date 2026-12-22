import { Fragment } from "react";
import { useLocation } from "react-router-dom";
import { ComentMultiple } from "app/shared/components";
import { removeAccents } from "app/shared/utils/globalFuntions";
import { ContainerItemSectionPage, ExperienceEntry } from "../styles/StyledComponents";

const ExperienceItem = ({ cargo, empresa, periodo, logros }) => (
  <ExperienceEntry>
    <h3>
      <span className="prefix" aria-hidden="true">
        {"// "}
      </span>
      {cargo}
    </h3>
    <p>
      <span className="company">{empresa}</span>{" "}
      <span className="period">{periodo}</span>
    </p>
    <ul>
      {logros.map((logro) => (
        <li key={logro}>{logro}</li>
      ))}
    </ul>
  </ExperienceEntry>
);

const ModelContentSobreMi = ({ items = [] }) => {
  const location = useLocation();

  // Find the active item name from the hash
  const activeHash = location.hash ? decodeURIComponent(location.hash.slice(1)) : null;

  // Filter items based on active hash, or default to first item
  const filteredItems = activeHash
    ? items.filter((item) => removeAccents(item.itemName) === activeHash)
    : items.slice(0, 1);

  const itemsToRender =
    filteredItems.length > 0 ? filteredItems : items.slice(0, 1);

  return (
    <Fragment>
      {location.pathname === "/sobre-mi/aptitudes" ? (
        <ComentMultiple>
          Capacidad de análisis tanto inferencial como creativo, juicio crítico
          para la solución de problemas, aprendizaje rápido, actitud positiva y
          proactividad
        </ComentMultiple>
      ) : null}
      <br />
      {itemsToRender.map((item) => (
        <Fragment key={item.itemName}>
          <ContainerItemSectionPage
            id={removeAccents(item.itemName)}
            className="active-item-page"
          >
            &nbsp;
            <br />
            <h2 className="itemName">_{item.itemName}</h2>
            {(Array.isArray(item.contentItem) ? item.contentItem : []).map(
              (e, j) => (
                <Fragment key={e.cargo || e.titulo || j}>
                  &nbsp;
                  <br />
                  {e.titulo ? <h3>{`// ${e.titulo}`}</h3> : null}
                  {e.logros ? (
                    <ExperienceItem {...e} />
                  ) : (
                    <ComentMultiple>{e.cuerpo}</ComentMultiple>
                  )}
                </Fragment>
              )
            )}
            &nbsp;
            <br />
          </ContainerItemSectionPage>
          &nbsp;
          <br />
        </Fragment>
      ))}
    </Fragment>
  );
};

export default ModelContentSobreMi;
