import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProgramsPage from './pages/ProgramsPage';
import DonatePage from './pages/DonatePage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import Overview from './pages/admin/Overview';
import PostsManager from './pages/admin/PostsManager';
import AnnouncementsManager from './pages/admin/AnnouncementsManager';
import ContactsManager from './pages/admin/ContactsManager';
import DonationsManager from './pages/admin/DonationsManager';
import GalleryManager from './pages/admin/GalleryManager';
import EventsManager from './pages/admin/EventsManager';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route element={<Layout variant="home" />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Overview />} />
            <Route path="posts" element={<PostsManager />} />
            <Route path="announcements" element={<AnnouncementsManager />} />
            <Route path="contacts" element={<ContactsManager />} />
            <Route path="donations" element={<DonationsManager />} />
            <Route path="gallery" element={<GalleryManager />} />
            <Route path="events" element={<EventsManager />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}
