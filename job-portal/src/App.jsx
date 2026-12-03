import { Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { homePathFor } from './utils/routes';
import Login from './pages/Login/Login';
import Employees from './pages/Admin/Employees';
import AddJob from './pages/Admin/AddJob';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import JobListings from './pages/JobListings/JobListings';
import Jobs from './pages/Jobs/Jobs';
import Contact from './pages/Contact/Contact';
import CompanyShowcase from './pages/CompanyShowcase/CompanyShowcase';

function FallbackRedirect() {
  const user = useSelector((state) => state.auth.user);
  return <Navigate to={user ? homePathFor(user) : '/login'} replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Every route below requires login */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          {/* Admin-only pages */}
          <Route element={<ProtectedRoute allowedType="admin" />}>
            <Route path="/employees" element={<Employees />} />
            <Route path="/add-job" element={<AddJob />} />
          </Route>

          {/* Employee-only pages (Assignment 9 pages + jobs from the API) */}
          <Route element={<ProtectedRoute allowedType="employee" />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/job-listings" element={<JobListings />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/companies" element={<CompanyShowcase />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<FallbackRedirect />} />
    </Routes>
  );
}

export default App;
