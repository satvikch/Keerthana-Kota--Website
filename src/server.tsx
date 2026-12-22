import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.tsx';
export { pages, doctor, treats, faqs, legal } from './data/site';
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
export const render = (url: string) => renderToString(<StaticRouter basename={basename} location={basename + url}><App /></StaticRouter>);
