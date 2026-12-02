import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { homePathFor } from '../utils/routes';

export default function ProtectedRoute({ allowedType }) {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (allowedType && user.type !== allowedType) {
    return <Navigate to={homePathFor(user)} replace />;
  }

  return <Outlet />;
}
