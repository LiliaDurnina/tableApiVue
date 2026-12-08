import type { UsersArray } from "./UsersArray";

export type UserState = {
  loading: boolean;
  error: string | null;
  users: UsersArray;
};
