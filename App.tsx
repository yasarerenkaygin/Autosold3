import React, { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { AdminLoginScreen } from './components/AdminLoginScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthView } from './types';
import { Car } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AuthView>(AuthView.LOGIN);

  const handleLoginSuccess = () => {
    setCurrentView(AuthView.DASHBOARD);
  };

  const handleAdminLoginSuccess = () => {
    setCurrentView(AuthView.ADMIN_DASHBOARD);
  };

  const renderContent = () => {
    switch (currentView) {
      case AuthView.LOGIN:
        return (
          <LoginScreen 
            onNavigate={(view) => setCurrentView(view)} 
            onLoginSuccess={handleLoginSuccess} 
          />
        );
      case AuthView.ADMIN_LOGIN:
        return (
          <AdminLoginScreen 
            onNavigate={(view) => setCurrentView(view)}
            onLoginSuccess={handleAdminLoginSuccess}
          />
        );
      case AuthView.REGISTER:
        return (
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Register Page Placeholder</h2>
              <p className="text-gray-600 mt-2">Navigation works! Back to login...</p>
              <button 
                onClick={async () => {
                  const { logout } = await import("./api/auth");
                  await logout();
                  setCurrentView(AuthView.LOGIN);
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Go to Login
              </button>
            </div>
          </div>
        );
      case AuthView.FORGOT_PASSWORD:
        return (
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Forgot Password Placeholder</h2>
              <button 
                onClick={() => setCurrentView(AuthView.LOGIN)}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Back to Login
              </button>
            </div>
          </div>
        );
      case AuthView.DASHBOARD:
        return (
          <div className="min-h-screen bg-white">
            <header className="bg-slate-900 text-white p-4 flex items-center justify-between shadow-lg sticky top-0 z-50">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight">Autosold</span>
              </div>
              <button 
                onClick={() => setCurrentView(AuthView.LOGIN)}
                className="text-sm text-slate-300 hover:text-white transition-colors"
              >
                Sign Out
              </button>
            </header>
            <main className="p-8">
              <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">Welcome to Autosold</h1>
                <p className="text-slate-600">You have successfully logged in.</p>
                
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-slate-50 rounded-xl p-6 border border-slate-100 hover:shadow-md transition-shadow group">
                      <div className="h-40 bg-slate-200 rounded-lg mb-4 overflow-hidden">
                        <img src={`https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&auto=format&fit=crop&q=60`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Car placeholder" />
                      </div>
                      <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        );
      case AuthView.ADMIN_DASHBOARD:
        return (
          <AdminDashboard onLogout={() => setCurrentView(AuthView.LOGIN)} />
        );
      default:
        return null;
    }
  };

  return <>{renderContent()}</>;
};

export default App;