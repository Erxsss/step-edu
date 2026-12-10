import { PropsWithChildren, useState } from "react";

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState();
  
  return <div></div>;
}
