import type { ApiInfo, UsersArray } from "../types";

type ResponseApi = {
  results: UsersArray;
  info: { seed: string; results: number; page: number; version: string };
};

export const UserApi = async ({ page = 1, countUsers = 5 }: ApiInfo): Promise<UsersArray> => {
  const response = await fetch(`https://randomuser.me/api/?page=${page}&results=${countUsers}&seed=abc`);

  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data: ResponseApi = await response.json();
  return data.results;
};
