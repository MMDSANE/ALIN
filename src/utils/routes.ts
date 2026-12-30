import type { Work } from "../data/projects";
export const root = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const url = (p: Work) => root + "projects/" + p.slug + "/";
export const file = (id: string) => root + "images/" + id + ".webp";
