import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { VoucherProvider } from './context/VoucherContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { Toaster } from 'sonner';

function AppContent() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Login />;
  }

  return <Dashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <VoucherProvider>
        <Toaster position="top-right" richColors />
        <AppContent />
      </VoucherProvider>
    </AuthProvider>
  );
}
