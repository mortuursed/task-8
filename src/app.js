import Handlebars from "handlebars";
import templateSource from "bundle-text:./template.hbs";
import { products } from "./data.js";

const template = Handlebars.compile(templateSource);
const root = document.querySelector(".root");

root.innerHTML = template(products);
