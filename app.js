import Handlebars from 'handlebars';
import { products } from './data.js';
import templateSource from 'bundle-text:./template.hbs';

const template = Handlebars.compile(templateSource);
const root = document.querySelector('.root');

root.innerHTML = template(products);