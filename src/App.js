import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WalletProvider } from './context/WalletContext';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Landing from './pages/public/Landing';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import StudentMealPlans from './pages/student/MealPlans';
import StudentWallet from './pages/student/Wallet';
import StudentTransactions from './pages/student/Transactions';
import StudentDeliverySchedule from './pages/student/DeliverySchedule';
import StudentNotifications from './pages/student/Notifications';
import StudentProfile from './pages/student/Profile';

// Sponsor Pages
import SponsorDashboard from './pages/sponsor/Dashboard';
import SponsorFundStudent from './pages/sponsor/FundStudent';
import SponsorTransactions from './pages/sponsor/Transactions';
import SponsorStudentDetails from './pages/sponsor/StudentDetails';
import SponsorNotifications from './pages/sponsor/Notifications';
import SponsorProfile from './pages/sponsor/Profile';

// Vendor Pages
import VendorDashboard from './pages/vendor/Dashboard';
import VendorMealPlans from './pages/vendor/MealPlans';
import VendorOrders from './pages/vendor/Orders';
import VendorWallet from './pages/vendor/Wallet';
import VendorDeliveryStaff from './pages/vendor/DeliveryStaff';
import VendorLocations from './pages/vendor/Locations';
import VendorNotifications from './pages/vendor/Notifications';
import VendorProfile from './pages/vendor/Profile';

// Delivery Pages
import DeliveryDashboard from './pages/delivery/Dashboard';
import DeliveryAssigned from './pages/delivery/AssignedDeliveries';
import DeliveryHistory from './pages/delivery/DeliveryHistory';
import DeliveryProfile from './pages/delivery/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminApprovals from './pages/admin/Approvals';
import AdminUsers from './pages/admin/Users';
import AdminVendors from './pages/admin/Vendors';
import AdminMealPlans from './pages/admin/MealPlans';
import AdminWallets from './pages/admin/Wallets';
import AdminTransactions from './pages/admin/Transactions';
import AdminSystemSettings from './pages/admin/SystemSettings';

const Layout = ({ children }) => (
  <div className="flex bg-gray-900 min-h-screen">
    <Sidebar />
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 overflow-y-auto bg-gray-900 p-6">
        {children}
      </main>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <WalletProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Landing />} />

            {/* Student Routes */}
            <Route path="/student/*" element={
              <ProtectedRoute roles={['student']}>
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="meal-plans" element={<StudentMealPlans />} />
                    <Route path="wallet" element={<StudentWallet />} />
                    <Route path="transactions" element={<StudentTransactions />} />
                    <Route path="deliveries" element={<StudentDeliverySchedule />} />
                    <Route path="notifications" element={<StudentNotifications />} />
                    <Route path="profile" element={<StudentProfile />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />

            {/* Sponsor Routes */}
            <Route path="/sponsor/*" element={
              <ProtectedRoute roles={['sponsor']}>
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<SponsorDashboard />} />
                    <Route path="fund" element={<SponsorFundStudent />} />
                    <Route path="transactions" element={<SponsorTransactions />} />
                    <Route path="students" element={<SponsorStudentDetails />} />
                    <Route path="notifications" element={<SponsorNotifications />} />
                    <Route path="profile" element={<SponsorProfile />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />

            {/* Vendor Routes */}
            <Route path="/vendor/*" element={
              <ProtectedRoute roles={['vendor']}>
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<VendorDashboard />} />
                    <Route path="meal-plans" element={<VendorMealPlans />} />
                    <Route path="orders" element={<VendorOrders />} />
                    <Route path="wallet" element={<VendorWallet />} />
                    <Route path="staff" element={<VendorDeliveryStaff />} />
                    <Route path="locations" element={<VendorLocations />} />
                    <Route path="notifications" element={<VendorNotifications />} />
                    <Route path="profile" element={<VendorProfile />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />

            {/* Delivery Routes */}
            <Route path="/delivery/*" element={
              <ProtectedRoute roles={['delivery']}>
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<DeliveryDashboard />} />
                    <Route path="assigned" element={<DeliveryAssigned />} />
                    <Route path="history" element={<DeliveryHistory />} />
                    <Route path="profile" element={<DeliveryProfile />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin/*" element={
              <ProtectedRoute roles={['admin']}>
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="approvals" element={<AdminApprovals />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route path="vendors" element={<AdminVendors />} />
                    <Route path="meal-plans" element={<AdminMealPlans />} />
                    <Route path="wallets" element={<AdminWallets />} />
                    <Route path="transactions" element={<AdminTransactions />} />
                    <Route path="settings" element={<AdminSystemSettings />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </WalletProvider>
    </AuthProvider>
  );
}

export default App;
