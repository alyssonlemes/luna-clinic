import path from "node:path";

const clean = (url: string | undefined, fallback: string) => (url || fallback).replace(/\/$/, "");

export const env = {
  get painelUrl() {
    return clean(process.env.PAINEL_URL, "http://localhost:3010");
  },
  get siteUrl() {
    return clean(process.env.SITE_URL, "http://localhost:3000");
  },
  get uploadDir() {
    return path.resolve(process.env.UPLOAD_DIR || "./uploads");
  },
};
