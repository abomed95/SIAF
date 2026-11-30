import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Détection de langue + préfixes d'URL (/en, /ar). Next.js 16 : « proxy » remplace « middleware ».
export default createMiddleware(routing);

export const config = {
  // Exclut l'API, les fichiers statiques, les flux RSS et les fichiers avec extension.
  matcher: "/((?!api|_next|_vercel|flux|.*\\..*).*)",
};
