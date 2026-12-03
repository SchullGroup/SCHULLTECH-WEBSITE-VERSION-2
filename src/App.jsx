import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './Layout/Layout';
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Portfolio from './Pages/Portfolio';
import Contact from './Pages/Contact';
import ServicePage from './Pages/ServicePage';
import CaseStudy from './Pages/CaseStudy';
import NotFound from './Pages/NotFound';
import { projects, services } from './data/site';

/* URLs from the previous site that moved or no longer have their own page.
   Kept so existing links and search results still land somewhere useful. */
const REDIRECTS = {
  projects: '/portfolio',
  project: '/portfolio',
  'cloud-solutions': '/cloud-computing',
  kuhnu: '/khunu',
  biko: '/portfolio',
  snitchit: '/portfolio',
  zohbo: '/portfolio',
  'blue-economy': '/portfolio',
  approvehr: '/portfolio',
  freightoval: '/portfolio',
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="contact" element={<Contact />} />
          {services.map((s) => (
            <Route key={s.slug} path={s.slug} element={<ServicePage s={s} />} />
          ))}
          {projects.map((p) => (
            <Route key={p.slug} path={p.slug} element={<CaseStudy p={p} />} />
          ))}
          {Object.entries(REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
