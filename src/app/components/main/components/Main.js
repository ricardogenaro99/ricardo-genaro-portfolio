import { Route, Routes } from "react-router-dom";
import { usePageMeta } from "app/hooks/usePageMeta";
import { Contactame, Error404, Hola, Proyectos, SobreMi } from "../../../pages";
import { MainContainer } from "../styles/StyledComponents";

const Main = () => {
  usePageMeta();

  return (
    <MainContainer>
      <Routes>
        <Route path="/">
          <Route index element={<Hola />} />
          <Route path="/sobre-mi/*" element={<SobreMi />} />
          <Route path="/proyectos/:slug?" element={<Proyectos />} />
          <Route path="/contactame" element={<Contactame />} />
        </Route>
        <Route path="*" element={<Error404 />} />
      </Routes>
    </MainContainer>
  );
};

export default Main;
