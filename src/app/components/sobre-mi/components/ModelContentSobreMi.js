import { Fragment } from "react";
import { useLocation } from "react-router-dom";
import { removeAccents } from "app/shared/utils/globalFuntions";
import { ItemSection, SectionEntry, StackList } from "../styles/StyledComponents";

const Entry = ({ titulo, entidad, cliente, periodo, cuerpo, logros }) => (
  <SectionEntry>
    <h3>
      <span className="prefix" aria-hidden="true">
        {"// "}
      </span>
      {titulo}
    </h3>
    {entidad ? (
      <p className="data">
        <span className="entity">{entidad}</span>
        {cliente ? (
          <>
            {" "}
            <span className="client">Cliente: {cliente}</span>
          </>
        ) : null}
        {periodo ? (
          <>
            {" "}
            <span className="period">{periodo}</span>
          </>
        ) : null}
      </p>
    ) : null}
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

const Stack = ({ grupos }) => (
  <StackList>
    {grupos.map(({ categoria, valores }) => (
      <Fragment key={categoria}>
        <dt>{categoria}</dt>
        <dd>{valores}</dd>
      </Fragment>
    ))}
  </StackList>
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
    <>
      {itemsToRender.map(({ itemName, contentItem }) => (
        <ItemSection key={itemName} id={removeAccents(itemName)}>
          <h2>_{itemName}</h2>
          {contentItem[0].categoria ? (
            <Stack grupos={contentItem} />
          ) : (
            contentItem.map((e) => <Entry key={e.titulo} {...e} />)
          )}
        </ItemSection>
      ))}
    </>
  );
};

export default ModelContentSobreMi;
