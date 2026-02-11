import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import TopNav from './components/layout/TopNav';
import Dashboard from './pages/Dashboard';
import CreateAppWizard from './pages/CreateAppWizard';
import Registry from './pages/Registry';
import Workbench from './pages/Workbench';
import Packages from './pages/Packages';
import Sandboxes from './pages/Sandboxes';
import AppRepository from './pages/AppRepository';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex h-screen overflow-hidden bg-surface-50">
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
          <div className="flex-1 flex flex-col overflow-hidden">
            <TopNav />
            <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/create-app" element={<CreateAppWizard />} />
                <Route path="/registry" element={<Registry />} />
                <Route path="/registry/:category" element={<Registry />} />
                <Route path="/workbench" element={<Workbench />} />
                <Route path="/workbench/:tab" element={<Workbench />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/sandboxes" element={<Sandboxes />} />
                <Route path="/app-repository" element={<AppRepository />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
