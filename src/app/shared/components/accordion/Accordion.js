import { useEffect, useState } from "react";
import { valuePx } from "../../styles/Breakpoints";
import "./Accordion.css";
import Chevron from "./Chevron";

const Accordion = (props) => {
  const [isOpen, setIsOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth > valuePx.tabletM : true
  );

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    if (typeof window.matchMedia === "function") {
      const mediaQuery = window.matchMedia(`(max-width: ${valuePx.tabletM}px)`);
      const handleMediaChange = (event) => {
        setIsOpen(!event.matches);
      };

      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", handleMediaChange);
        return () => mediaQuery.removeEventListener("change", handleMediaChange);
      }

      mediaQuery.addListener(handleMediaChange);
      return () => mediaQuery.removeListener(handleMediaChange);
    }

    let wasDesktop = window.innerWidth > valuePx.tabletM;
    const handleResize = () => {
      const isDesktop = window.innerWidth > valuePx.tabletM;
      if (isDesktop !== wasDesktop) {
        wasDesktop = isDesktop;
        setIsOpen(isDesktop);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleAccordion = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <section className="accordion__section">
      <button
        type="button"
        className={`accordion ${isOpen ? "active_accordion" : ""}`.trim()}
        aria-expanded={isOpen}
        onClick={toggleAccordion}
      >
        <p className="accordion__title">{props.title}</p>
        <Chevron
          className={`accordion__icon ${isOpen ? "rotate" : ""}`.trim()}
          width={10}
          fill={"var(--secondary-color-gray)"}
        />
      </button>
      <div
        className={`accordion__content ${isOpen ? "accordion__content--open" : ""}`.trim()}
      >
        <div className="accordion__inner">
          <div className="accordion__text">{props.content}</div>
        </div>
      </div>
    </section>
  );
};

export default Accordion;
