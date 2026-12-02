import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import { useAuth } from '../context/AuthContext';
import Home from '../pages/public/Home';
import BrowseProjects from '../pages/public/BrowseProjects';
import Cart from '../pages/public/Cart';
import ProjectDetails from '../pages/public/ProjectDetails';
import CustomProjectRequest from '../pages/public/CustomProjectRequest';
import HowItWorks from '../pages/public/HowItWorks';
import AcademicIntegrity from '../pages/public/AcademicIntegrity';
import Contact from '../pages/public/Contact';
import OurTeam from '../pages/public/OurTeam';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import BecomeSeller from '../pages/seller/BecomeSeller';
import SellerApplicationsReview from '../pages/admin/SellerApplicationsReview';
import AdminDashboard from '../pages/admin/AdminDashboard';
import CustomRequestModeration from '../pages/admin/CustomRequestModeration';
import AddProject from '../pages/seller/AddProject';
import MyProjects from '../pages/seller/MyProjects';
import ProjectModeration from '../pages/admin/ProjectModeration';
import AdminProjectDetails from '../pages/admin/AdminProjectDetails';
import ContactMessages from '../pages/admin/ContactMessages';
import TeamManagement from '../pages/admin/TeamManagement';
import ContactSettings from '../pages/admin/ContactSettings';
import MyDownloads from '../pages/buyer/MyDownloads';
import NotFound from '../pages/public/NotFound';
import SubjectNotes from '../pages/public/SubjectNotes';
import NotesManagement from '../pages/admin/NotesManagement';
import PaymentReview from '../pages/admin/PaymentReview';
import SiteInformation from '../pages/public/SiteInformation';
import PrivacyPolicy from '../pages/public/PrivacyPolicy';
import TermsConditions from '../pages/public/TermsConditions';
import RefundPolicy from '../pages/public/RefundPolicy';
import PaymentPolicy from '../pages/public/PaymentPolicy';
import CustomProjectPolicy from '../pages/public/CustomProjectPolicy';
import AcademicIntegrityPolicy from '../pages/public/AcademicIntegrityPolicy';
import ResumeTemplates from '../pages/public/ResumeTemplates';
import UploadHub from '../pages/seller/UploadHub';
import ResumeTemplatesManagement from '../pages/admin/ResumeTemplatesManagement';

const HideMarketplaceForAdmin = ({ children }) => {
  const { role, loading } = useAuth();
  if (loading) return null;
  return role === 'admin' ? <Navigate to="/admin/dashboard" replace /> : children;
};

const RequireRole = ({ roles, children }) => {
  const { user, role, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="p-12 text-center text-sm text-slate-500">Checking your session...</div>;
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (!roles.includes(role)) {
    return <Navigate to={role === 'admin' ? '/admin/dashboard' : '/browse'} replace />;
  }
  return children;
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Main Layout Route Tree */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HideMarketplaceForAdmin><Home /></HideMarketplaceForAdmin>} />
        <Route path="/browse" element={<HideMarketplaceForAdmin><BrowseProjects /></HideMarketplaceForAdmin>} />
        <Route path="/cart" element={<HideMarketplaceForAdmin><Cart /></HideMarketplaceForAdmin>} />
        <Route path="/project/:slug" element={<HideMarketplaceForAdmin><ProjectDetails /></HideMarketplaceForAdmin>} />
        <Route path="/custom-request" element={<HideMarketplaceForAdmin><CustomProjectRequest /></HideMarketplaceForAdmin>} />
        <Route path="/how-it-works" element={<HideMarketplaceForAdmin><HowItWorks /></HideMarketplaceForAdmin>} />
        <Route path="/academic-integrity" element={<HideMarketplaceForAdmin><AcademicIntegrityPolicy /></HideMarketplaceForAdmin>} />
        <Route path="/contact" element={<HideMarketplaceForAdmin><Contact /></HideMarketplaceForAdmin>} />
        <Route path="/notes" element={<HideMarketplaceForAdmin><SubjectNotes /></HideMarketplaceForAdmin>} />
        <Route path="/resume-templates" element={<HideMarketplaceForAdmin><ResumeTemplates /></HideMarketplaceForAdmin>} />
        <Route path="/team" element={<HideMarketplaceForAdmin><OurTeam /></HideMarketplaceForAdmin>} />
        <Route path="/our-team" element={<HideMarketplaceForAdmin><OurTeam /></HideMarketplaceForAdmin>} />
        <Route path="/about-us" element={<HideMarketplaceForAdmin><SiteInformation path="/about-us" /></HideMarketplaceForAdmin>} />
        <Route path="/faq" element={<HideMarketplaceForAdmin><SiteInformation path="/faq" /></HideMarketplaceForAdmin>} />
        <Route path="/report-content" element={<HideMarketplaceForAdmin><SiteInformation path="/report-content" /></HideMarketplaceForAdmin>} />
        <Route path="/privacy-policy" element={<HideMarketplaceForAdmin><PrivacyPolicy /></HideMarketplaceForAdmin>} />
        <Route path="/terms-and-conditions" element={<HideMarketplaceForAdmin><TermsConditions /></HideMarketplaceForAdmin>} />
        <Route path="/refund-policy" element={<HideMarketplaceForAdmin><RefundPolicy /></HideMarketplaceForAdmin>} />
        <Route path="/cookie-policy" element={<HideMarketplaceForAdmin><SiteInformation path="/cookie-policy" /></HideMarketplaceForAdmin>} />
        <Route path="/payment-policy" element={<HideMarketplaceForAdmin><PaymentPolicy /></HideMarketplaceForAdmin>} />
        <Route path="/digital-delivery" element={<HideMarketplaceForAdmin><SiteInformation path="/digital-delivery" /></HideMarketplaceForAdmin>} />
        <Route path="/custom-project-policy" element={<HideMarketplaceForAdmin><CustomProjectPolicy /></HideMarketplaceForAdmin>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Phase 6 Seller Application & Admin Review */}
        <Route path="/become-seller" element={<RequireRole roles={['buyer', 'seller']}><BecomeSeller /></RequireRole>} />
        <Route path="/upload" element={<RequireRole roles={['buyer', 'seller']}><UploadHub /></RequireRole>} />
        <Route path="/admin/dashboard" element={<RequireRole roles={['admin']}><AdminDashboard /></RequireRole>} />
        <Route path="/admin/custom-requests" element={<RequireRole roles={['admin']}><CustomRequestModeration /></RequireRole>} />
        <Route path="/admin/seller-applications" element={<RequireRole roles={['admin']}><SellerApplicationsReview /></RequireRole>} />

        {/* Phase 7 Ready-Made Project Marketplace Studio */}
        <Route path="/seller/add-project" element={<RequireRole roles={['seller']}><AddProject /></RequireRole>} />
        <Route path="/seller/my-projects" element={<RequireRole roles={['seller']}><MyProjects /></RequireRole>} />
        <Route path="/admin/projects" element={<RequireRole roles={['admin']}><ProjectModeration /></RequireRole>} />
        <Route path="/admin/projects/new" element={<RequireRole roles={['admin']}><AddProject /></RequireRole>} />
        <Route path="/admin/projects/:id/edit" element={<RequireRole roles={['admin']}><AddProject /></RequireRole>} />
        <Route path="/admin/projects/:id" element={<RequireRole roles={['admin']}><AdminProjectDetails /></RequireRole>} />
        <Route path="/admin/project-moderation" element={<RequireRole roles={['admin']}><ProjectModeration /></RequireRole>} />

        {/* Contact & Team Management */}
        <Route path="/admin/contact-messages" element={<RequireRole roles={['admin']}><ContactMessages /></RequireRole>} />
        <Route path="/admin/team" element={<RequireRole roles={['admin']}><TeamManagement /></RequireRole>} />
        <Route path="/admin/contact-settings" element={<RequireRole roles={['admin']}><ContactSettings /></RequireRole>} />
        <Route path="/admin/notes" element={<RequireRole roles={['admin']}><NotesManagement /></RequireRole>} />
        <Route path="/admin/resume-templates" element={<RequireRole roles={['admin']}><ResumeTemplatesManagement /></RequireRole>} />
        <Route path="/admin/payment-reviews" element={<RequireRole roles={['admin']}><PaymentReview /></RequireRole>} />
        <Route path="/admin/payments" element={<RequireRole roles={['admin']}><PaymentReview /></RequireRole>} />

        {/* Phase 8 Buyer Private Download Vault */}
        <Route path="/my-downloads" element={<RequireRole roles={['buyer']}><MyDownloads /></RequireRole>} />
        <Route path="/my-purchases" element={<RequireRole roles={['buyer']}><MyDownloads /></RequireRole>} />
        
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
