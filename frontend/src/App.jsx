/**
 * ============================================================
 * App — Root component with routing
 *
 * Routes:
 *   /                          → HomePage (emotion discovery grid)
 *   /experience/:slug          → ExperienceDetail (immersive view)
 *
 * All wrapped in Layout for consistent header/footer.
 * ============================================================
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ExperienceDetail from './pages/ExperienceDetail';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience/:slug" element={<ExperienceDetail />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
