import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { DashboardLayout } from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Calls from "./pages/Calls";
import Tasks from "./pages/Tasks";
import FinancialPlanning from "./pages/FinancialPlanning";
import FollowUps from "./pages/FollowUps";
import Notifications from "./pages/Notifications";
import Messages from "./pages/Messages";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import AuthCallback from "./pages/AuthCallback";
import CustomFields from "./pages/admin/CustomFields";
import FranchiseManagement from "./pages/admin/FranchiseManagement";
import FinancialProducts from "./pages/admin/FinancialProducts";
import DocumentMaster from "./pages/admin/DocumentMaster";
import ReportMaster from "./pages/admin/ReportMaster";
import WorkflowApprovals from "./pages/WorkflowApprovals";
import WorkflowProcesses from "./pages/WorkflowProcesses";
import Prospects from "./pages/Prospects";
import MasterData from "./pages/MasterData";

// Import Redux Provider and store
import { Provider } from "react-redux";
import { store } from "./store/store";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    {/* Wrap everything with Redux Provider */}
    <Provider store={store}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />
              <Route path="/leads" element={<ProtectedRoute><DashboardLayout><Leads /></DashboardLayout></ProtectedRoute>} />
              <Route path="/calls" element={<ProtectedRoute><DashboardLayout><Calls /></DashboardLayout></ProtectedRoute>} />
              <Route path="/prospects" element={<ProtectedRoute><DashboardLayout><Prospects /></DashboardLayout></ProtectedRoute>} />
              <Route path="/master-data" element={<ProtectedRoute><DashboardLayout><MasterData /></DashboardLayout></ProtectedRoute>} />
              <Route path="/tasks" element={<ProtectedRoute><DashboardLayout><Tasks /></DashboardLayout></ProtectedRoute>} />
              <Route path="/financial-planning" element={<ProtectedRoute><DashboardLayout><FinancialPlanning /></DashboardLayout></ProtectedRoute>} />
              <Route path="/follow-ups" element={<ProtectedRoute><DashboardLayout><FollowUps /></DashboardLayout></ProtectedRoute>} />
              <Route path="/workflow-approvals" element={<ProtectedRoute><DashboardLayout><WorkflowApprovals /></DashboardLayout></ProtectedRoute>} />
              <Route path="/workflow-processes" element={<ProtectedRoute><DashboardLayout><WorkflowProcesses /></DashboardLayout></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><DashboardLayout><Notifications /></DashboardLayout></ProtectedRoute>} />
              <Route path="/messages" element={<ProtectedRoute><DashboardLayout><Messages /></DashboardLayout></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><DashboardLayout><Settings /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/custom-fields" element={<ProtectedRoute><DashboardLayout><CustomFields /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/franchises" element={<ProtectedRoute><DashboardLayout><FranchiseManagement /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/products" element={<ProtectedRoute><DashboardLayout><FinancialProducts /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/document-master" element={<ProtectedRoute><DashboardLayout><DocumentMaster /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/report-master" element={<ProtectedRoute><DashboardLayout><ReportMaster /></DashboardLayout></ProtectedRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </Provider>
  </QueryClientProvider>
);

export default App;