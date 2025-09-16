import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster as AppToaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import NotFound from "./pages/NotFound";
import CityCleanLanding from "./pages/LandingPage";
import CollectorDashboard from "./pages/CollectorDashboard";
import CollectorCollections from "./pages/CollectorDashboard/collections";
import CitizenPortal from "./pages/CitizenPortal";
import CitizenSchedule from "./pages/CitizenPortal/schedule";
import CitizenIssue from "./pages/CitizenPortal/issue";
import AdminDashboard from "./pages/Administrator";
import AdminAnalytics from "./pages/Administrator/analytics";
import AdminManagement from "./pages/Administrator/management";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "@/components/utils/ProtectedRoute";
import SignIn from "./pages/LandingPage/signin";
import AdminCityMap from "./pages/Administrator/citymap";
import AdminCollectionsManagement from "./pages/Administrator/collectionmanagement";
import CitizenCityMap from "./pages/CitizenPortal/citymap";
import CitizenScheduleMap from "./pages/CitizenPortal/Map";
import CollectorCityCollections from "./pages/CollectorDashboard/citycollections";
import ForgotPassword from "./pages/LandingPage/forgotpassword";
import OtpVerify from "./pages/LandingPage/OTPVerification";
import Register from "./pages/LandingPage/signup";
import UpdatePassword from "./pages/LandingPage/UpdatePassword";
import Settings from "./components/settings";
const App = () => (
  <BrowserRouter>
    <SonnerToaster />
    <AppToaster />
    <AuthProvider>
      <Routes>
        <Route path="/" element={<CityCleanLanding />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/otp-verify" element={<OtpVerify />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        <Route path="/settings" element={<Settings />} />

        <Route path="/collectordashboard" element={<ProtectedRoute role="collector"><CollectorDashboard /></ProtectedRoute>} />
        <Route path="/collectorcollections" element={<ProtectedRoute role="collector"><CollectorCollections /></ProtectedRoute>} />
        <Route path="/collectorcitycollections" element={<ProtectedRoute role="collector"><CollectorCityCollections /></ProtectedRoute>} />
        
        <Route path="/citizenportal" element={<ProtectedRoute role="citizen"><CitizenPortal /></ProtectedRoute>} />
        <Route path="/citizenschedule" element={<ProtectedRoute role="citizen"><CitizenSchedule /></ProtectedRoute>} />
        <Route path="/citizenissue" element={<ProtectedRoute role="citizen"><CitizenIssue /></ProtectedRoute>} />
        <Route path="/citizenmap" element={<ProtectedRoute role="citizen"><CitizenCityMap /></ProtectedRoute>} />
       
        <Route path="/admindashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/adminanalytics" element={<ProtectedRoute role="admin"><AdminAnalytics /></ProtectedRoute>} />
        <Route path="/adminmanagement" element={<ProtectedRoute role="admin"><AdminManagement /></ProtectedRoute>} />
        <Route path="/adminmap" element={<ProtectedRoute role="admin"><AdminCityMap /></ProtectedRoute>} />
        <Route path="/admincollections" element={<ProtectedRoute role="admin"><AdminCollectionsManagement /></ProtectedRoute>} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
