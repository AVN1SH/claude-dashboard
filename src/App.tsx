import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './pages/DashboardLayout';
import ProcessExpensesPage from './pages/ProcessExpensesPage';
import ViewReportsPage from './pages/ViewReportsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AutomationPage from './pages/AutomationPage';
import AuthCallbackPage from './pages/AuthCallbackPage';

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="process" element={<ProcessExpensesPage />} />
            <Route path="reports" element={<ViewReportsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="automation" element={<AutomationPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
