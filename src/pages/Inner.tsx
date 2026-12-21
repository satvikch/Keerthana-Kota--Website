import { Link } from 'react-router-dom';
import { Drip } from '../new/ui';
import { AboutTop, ContactTop, QuestionsTop, TreatsTop } from '../new/Tops';
import { BookForm, Faq, Quiet, River, Rules, StoneScale, Treats, Urgent } from '../new/Sections';

export const About = () => <><AboutTop /><Rules /><River /><BookForm /></>;
export const Expertise = () => <><TreatsTop /><Treats full /><StoneScale /><BookForm /></>;
export const PatientInfo = () => <><QuestionsTop /><Quiet /><Urgent /><Faq /><BookForm /></>;
export const Contact = () => <><ContactTop /><BookForm /><Urgent /></>;
export const Missing = () => <div className="page-head"><div className="wrap"><div><h1>This page went down the drain</h1><p className="big">The address may be wrong.</p><Link className="btn" to="/"><span>Back to the surface</span></Link></div><Drip /></div></div>;
