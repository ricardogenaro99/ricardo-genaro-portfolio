import { Route, Routes } from "react-router-dom";
import { usePageMeta } from "app/hooks/usePageMeta";
import { useViewTransitionLocation } from "app/hooks/useViewTransitionLocation";
import { Contactame, Error404, Hola, Proyectos, SobreMi } from "../../../pages";
import { MainContainer } from "../styles/StyledComponents";

const Main = () => {
  usePageMeta();
  const location = useViewTransitionLocation();

  return (
    <MainContainer>
      <Routes location={location}>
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
