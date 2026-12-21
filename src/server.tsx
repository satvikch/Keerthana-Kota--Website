import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.tsx';
export { pages, doctor, treats, faqs, legal } from './data/site';
export const render = (url: string) => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
