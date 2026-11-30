import Link from "next/link";

// 404 hors langue (rare : le proxy ajoute la langue). Page autonome minimale.
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          padding: "4rem 1rem",
          textAlign: "center",
          background: "#f7f5f0",
          color: "#1e2428",
        }}
      >
        <h1>Page introuvable</h1>
        <p>
          <Link href="/">Retour à l&apos;accueil</Link>
        </p>
      </body>
    </html>
  );
}
