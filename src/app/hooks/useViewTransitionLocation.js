import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useLocation } from "react-router-dom";

const isProjectsPath = (pathname) => /^\/proyectos(\/|$)/.test(pathname);

const canAnimate = () =>
  typeof document.startViewTransition === "function" &&
  !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Ubicación que se pinta. Entre la lista de proyectos y sus archivos se retrasa
// hasta que el navegador ha fotografiado la vista anterior, para fundirlas. En
// cualquier otro caso es la actual, sin renders de más.
//
// Se hace a mano porque el `viewTransition` de React Router solo existe en sus
// data routers y esta app usa BrowserRouter.
export const useViewTransitionLocation = () => {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const latestRef = useRef(location);
  const browserAnimatedRef = useRef(false);
  latestRef.current = location;

  const animate =
    shown !== location &&
    shown.pathname !== location.pathname &&
    isProjectsPath(shown.pathname) &&
    isProjectsPath(location.pathname) &&
    canAnimate();

  if (!animate && shown !== location) setShown(location);

  // Safari ya anima el gesto de volver: no se funde una segunda vez
  useEffect(() => {
    const onPopState = (event) => {
      browserAnimatedRef.current = Boolean(event.hasUAVisualTransition);
    };
    // En captura, para anotarlo antes de que el router cambie de ubicación
    window.addEventListener("popstate", onPopState, true);
    return () => window.removeEventListener("popstate", onPopState, true);
  }, []);

  useLayoutEffect(() => {
    const browserAnimated = browserAnimatedRef.current;
    browserAnimatedRef.current = false;
    if (!animate) return;
    if (browserAnimated) {
      setShown(location);
      return;
    }

    // Si llega otra navegación antes de la foto, se pinta la última
    const transition = document.startViewTransition(() =>
      flushSync(() => setShown(latestRef.current))
    );
    // Una transición que otra interrumpe rechaza `ready`: no es un error
    transition.ready.catch(() => {});
    // Solo al cambiar de ubicación: `animate` ya es el de este render
  }, [location]);

  return animate ? shown : location;
};
