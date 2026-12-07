import { Navigate, Outlet } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
  const { ready, authenticated, configured } = useAuth();
  if (!ready) return <div className="full-loader"><LoaderCircle className="spin" /> Checking session…</div>;
  if (!configured || !authenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}
