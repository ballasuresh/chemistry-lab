import "./styles.css";
import { startApp } from "./app";

const root = document.querySelector("#app");
if (root instanceof HTMLElement) startApp(root);
