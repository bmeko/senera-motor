import { Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/admin/AdminDashboard';
import InventoryPage from './pages/admin/InventoryPage';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import DealersDirectoryPage from './pages/admin/DealersDirectoryPage';
import DealersDashboard from './pages/dealers/DealersDashboard';
import SalesDashboard from './pages/sales/SalesDashboard';
export const dynamic = 'force-dynamic'; // <-- Put this on line 1

export default function Home() {
  // leave the rest of your existing code as-is
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/inventory" element={<InventoryPage />} />
      <Route path="/admin/analytics" element={<AnalyticsPage />} />
      <Route path="/admin/dealers-directory" element={<DealersDirectoryPage />} />
      <Route path="/dealers" element={<DealersDashboard />} />
      <Route path="/sales" element={<SalesDashboard />} />
    </Routes>
  );
}

export default App;
