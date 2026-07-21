import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// Força o Next.js a tratar esta rota como dinâmica, evitando o erro no build
export const dynamic = "force-dynamic";

export const { POST, GET } = toNextJsHandler(auth);
