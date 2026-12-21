import { Route, Routes } from 'react-router-dom';
import { Shell } from './new/Shell';
import { LegalPage } from './pages/Legal';
import { Home } from './pages/Home';
import { About, Contact, Expertise, Missing, PatientInfo } from './pages/Inner';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="expertise" element={<Expertise />} />
        <Route path="patient-info" element={<PatientInfo />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<LegalPage path="/privacy" />} />
        <Route path="disclaimer" element={<LegalPage path="/disclaimer" />} />
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  );
}
