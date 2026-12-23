import { createFilm } from "./film";

const container = document.getElementById("stage") ?? document.body;
const film = createFilm({ container });

// Keep a reference for debugging and HMR cleanup without leaking on hot reload
declare global {
  interface Window {
    __meteorFilm?: typeof film;
  }
}
window.__meteorFilm = film;

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    film.destroy();
  });
}
