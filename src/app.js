import Handlebars from 'handlebars';
import { products } from './data.js';
import templateSource from "./template.hbs"

const template = Handlebars.compile(templateSource);
const root = document.querySelector('.root');

console.log(templateSource);



root.innerHTML = template(products);