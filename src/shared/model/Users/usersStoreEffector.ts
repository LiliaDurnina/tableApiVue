import { createEvent, createStore } from "effector";
import type { UsersArray } from "../../../types";

export const $users = createStore<UsersArray>([]);
export const UsersAdded = createEvent<UsersArray>();
$users.on(UsersAdded, (state, payload) => [...state, ...payload]);
