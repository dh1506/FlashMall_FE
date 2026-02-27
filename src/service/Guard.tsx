import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import ApiService from "./ApiService";

export const ProtectedRoute = ({
  element: Component,
}: {
  element: React.ComponentType;
}) => {
  const location = useLocation();

  return ApiService.isAuthenticated() ? (
    <Component />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

export const AdminRoute = ({
  element: Component,
}: {
  element: React.ComponentType;
}) => {
  const location = useLocation();

  return ApiService.isAdmin() ? (
    <Component />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};
