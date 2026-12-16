"use client";

import { createContext, PropsWithChildren, useContext } from "react";

type User = { id: string; email: string; displayName: string } | null;

const AuthContext = createContext<User>(null);

export const AuthProvider = ({
  user,
  children,
}: PropsWithChildren<{ user: User }>) => {
  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>;
};

export const useUser = () => useContext(AuthContext);
