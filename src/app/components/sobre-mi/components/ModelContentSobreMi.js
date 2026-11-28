import { Fragment } from "react";
import { useLocation } from "react-router-dom";
import { ComentMultiple } from "app/shared/components";
import { removeAccents } from "app/shared/utils/globalFuntions";
import { ContainerItemSectionPage } from "../styles/StyledComponents";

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
            <h3 className="itemName">_{item.itemName}</h3>
            {(Array.isArray(item.contentItem) ? item.contentItem : []).map(
              (e, j) => (
                <Fragment key={e.titulo || j}>
                  &nbsp;
                  <br />
                  {e.titulo ? <h4>{`// ${e.titulo}`}</h4> : null}
                  <ComentMultiple>{e.cuerpo}</ComentMultiple>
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
