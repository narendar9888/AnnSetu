import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { ROLE_HOME_ROUTES } from '@/constants';
import { PermissionDeniedState } from '@/components/ui/FeedbackStates';
import { Button } from '@/components/ui/Button';

export function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const home = ROLE_HOME_ROUTES[user.role] || '/';
    return (
      <div className="mx-auto max-w-xl py-16 px-4">
        <PermissionDeniedState
          description={`Signed in as ${user.role}. Switch accounts or return to your dashboard.`}
          action={
            <a href={home}>
              <Button size="sm">Go to My Dashboard</Button>
            </a>
          }
        />
      </div>
    );
  }

  return children;
}
