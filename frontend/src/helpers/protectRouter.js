import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

const ProtectRoute = ({ children, user, redirect = "/login" }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate(redirect);
    }
  }, [user, navigate, redirect]);

  // Prevent rendering protected content while redirecting
  if (!user) return null;

  return children ? children : <Outlet />;
};

export default ProtectRoute;

