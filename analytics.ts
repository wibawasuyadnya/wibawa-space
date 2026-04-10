import ReactGA from "react-ga";

export const initGA = (): void => {
  ReactGA.initialize("G-PVVT1FV5NC");
};

export const logPageView = (): void => {
  ReactGA.set({ page: window.location.pathname });
  ReactGA.pageview(window.location.pathname);
};
