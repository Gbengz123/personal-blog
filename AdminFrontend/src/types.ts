// Shared types between componenets and context
export type Admin = {
  id: number;
  fullName: string;
  role: 'admin';
};

type UserBase = {
  id: number;
  username: string;
  role: 'user';
};

export type User = Admin | UserBase;
