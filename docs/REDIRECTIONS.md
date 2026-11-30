# Plan de redirection : siaf2.odoo.com → nouveau site

## URL publiques de l'ancien site (audit du 2026-11-30)

| Ancienne URL (Odoo)        | Nouvelle URL   | Type | Statut                                                          |
| -------------------------- | -------------- | ---- | --------------------------------------------------------------- |
| `/`                        | `/`            | —    | identique                                                       |
| `/en`                      | `/en`          | —    | identique                                                       |
| `/contactus`               | `/contact`     | 308  | ✅ implémenté (`next.config.ts`)                                |
| `/en/contactus`            | `/en/contact`  | 308  | ✅ implémenté                                                   |
| `/helpdesk`, `/helpdesk/*` | `/faq`         | 308  | ✅ implémenté                                                   |
| `/en/helpdesk/*`           | `/en/faq`      | 308  | ✅ implémenté                                                   |
| `/web/login`               | reste sur Odoo | —    | lien « Espace client » conservé vers `siaf2.odoo.com/web/login` |

Les entrées « Nos projets », « Logements », « Parcelles » et « Procédures » de l'ancien menu n'avaient pas de page propre (liens `#` ou `/`) : aucune redirection nécessaire.

## Scénario recommandé

1. **Domaine** : publier le nouveau site sur `siaf.dj` (et `www.siaf.dj` → redirection 301 vers `siaf.dj`). ⚠️ Le domaine affiche aujourd'hui un « Index of / » : confirmer qui détient l'accès DNS.
2. **Odoo** reste en place pour l'ERP/CRM et l'espace client, sur son sous-domaine actuel (ou un sous-domaine dédié, ex. `espace.siaf.dj`, à configurer dans Odoo).
3. **Site web Odoo** : remplacer la page d'accueil Odoo par une redirection vers `https://siaf.dj` (Site web → Configuration → Redirections, type 301) pour les URL listées ci-dessus, afin de conserver les liens existants et le référencement.
4. **Google Search Console** : déclarer `siaf.dj`, soumettre `https://siaf.dj/sitemap.xml`.

## Risques

- Si Odoo Online ne permet pas de rediriger la page d'accueil du site web, désactiver le module Site web d'Odoo ou le laisser en l'état avec un lien vers le nouveau site.
- Ne pas supprimer `siaf2.odoo.com` : il héberge l'ERP et l'authentification des clients.
