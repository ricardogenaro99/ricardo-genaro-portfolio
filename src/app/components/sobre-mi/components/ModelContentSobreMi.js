import { Fragment } from "react";
import { useLocation } from "react-router-dom";
import { ComentMultiple } from "app/shared/components";
import { removeAccents } from "app/shared/utils/globalFuntions";
import { ItemSection, SectionEntry } from "../styles/StyledComponents";

const Entry = ({ titulo, entidad, periodo, cuerpo, logros }) => (
  <SectionEntry>
    <h3>
      <span className="prefix" aria-hidden="true">
        {"// "}
      </span>
      {titulo}
    </h3>
    <p className="data">
      <span className="entity">{entidad}</span>
      {periodo ? (
        <>
          {" "}
          <span className="period">{periodo}</span>
        </>
      ) : null}
    </p>
    {logros ? (
      <ul>
        {logros.map((logro) => (
          <li key={logro}>{logro}</li>
        ))}
      </ul>
    ) : (
      <p className="body">{cuerpo}</p>
    )}
  </SectionEntry>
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
      {itemsToRender.map((item) => (
        <ItemSection key={item.itemName} id={removeAccents(item.itemName)}>
          <h2>_{item.itemName}</h2>
          {(Array.isArray(item.contentItem) ? item.contentItem : []).map((e) =>
            e.titulo ? (
              <Entry key={e.titulo} {...e} />
            ) : (
              <ComentMultiple key={e.cuerpo}>{e.cuerpo}</ComentMultiple>
            )
          )}
        </ItemSection>
      ))}
    </Fragment>
  );
};

export default ModelContentSobreMi;
