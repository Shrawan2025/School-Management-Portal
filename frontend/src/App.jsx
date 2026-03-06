import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Admission from './pages/Admission';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Login from './pages/Login';
import Register from './pages/Register';
import Notices from './pages/Notices';

// Admin Pages
import Dashboard from './pages/Admin/Dashboard';
import ManageNotices from './pages/Admin/ManageNotices';
import ManageGallery from './pages/Admin/ManageGallery';
import ManageAdmissions from './pages/Admin/ManageAdmissions';
import ManageContacts from './pages/Admin/ManageContacts';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/notices" element={<ManageNotices />} />
            <Route path="/admin/gallery" element={<ManageGallery />} />
            <Route path="/admin/admissions" element={<ManageAdmissions />} />
            <Route path="/admin/contacts" element={<ManageContacts />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
