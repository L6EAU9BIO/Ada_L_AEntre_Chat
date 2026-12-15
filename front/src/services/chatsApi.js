import { request } from "./api.js";

export function getChats() {
    return request("/chat");
}