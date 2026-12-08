import { createEffect, createStore, sample } from "effector";
import { createEvent } from "effector/compat";
import { UserApi } from "../../../api";
import type { ApiInfo, UsersArray } from "../../../types";
import { UsersAdded } from "../Users";

export const pageNumber = createStore<number>(1);
export const LoadMoreButtonClicked = createEvent();

export const fetchUsers = createEffect<ApiInfo, UsersArray>(async (params) => {
  return await UserApi(params);
});

export const $isLoading = fetchUsers.pending;
export const $error = createStore<string | null>(null);
$error.reset(fetchUsers.done);

sample({
  clock: LoadMoreButtonClicked,
  source: pageNumber,
  fn: (page) => ({ page }),
  target: fetchUsers,
});

sample({
  clock: fetchUsers.doneData,
  source: pageNumber,
  fn: (page) => page + 1,
  target: pageNumber,
});
sample({
  clock: fetchUsers.doneData,
  target: UsersAdded,
});

sample({
  clock: fetchUsers.failData,
  fn: (error) => error.message,
  target: $error,
});
