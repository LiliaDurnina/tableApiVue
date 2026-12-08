import { createStore } from "effector";
import { NameChanged } from "./NameChanged";

export const $filterName = createStore<string>("");
$filterName.on(NameChanged, (_, payload) => payload);
