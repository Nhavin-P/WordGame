import { createContext, useEffect, useState, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  age: number;
  isMarried: boolean;
}

interface UserContextType {
  users: User[] | null;
  addUser: (user: User) => void;
  updateUser: (id: string, updated: Partial<User>) => void;
  deleteUser: (id: string) => void;
}

const contextInitialValues: UserContextType = {
  users: null,
  addUser: () => {},
  updateUser: () => {},
  deleteUser: () => {},
};

export const UserContext = createContext<UserContextType>(contextInitialValues);

interface Props {
  children: ReactNode;
}

export const UserProvider = ({ children }: Props) => {
  const [users, setUsers] = useState<User[] | null>(null);

  useEffect(() => {
    setUsers([{ id: "1", name: "Pedro", age: 22, isMarried: false }]);
  }, []);

  const addUser = (user: User) => {
    setUsers((prev) => (prev ? [...prev, user] : [user]));
  };

  const updateUser = (id: string, updated: Partial<User>) => {
    setUsers((prev) =>
      prev ? prev.map((u) => (u.id === id ? { ...u, ...updated } : u)) : null
    );
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => (prev ? prev.filter((u) => u.id !== id) : null));
  };

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};