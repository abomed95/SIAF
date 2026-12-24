/**
 * Génère la proposition commerciale et le courrier à la Directrice générale (Word .docx).
 * Usage : NODE_PATH=<dossier node_modules contenant "docx"> node generer-documents.js
 * Montants : estimation indicative d'AMD Digital, à ajuster avant envoi.
 */
const fs = require("fs");
const path = require("path");
const {
  AlignmentType, BorderStyle, Document, Footer, Header, HeadingLevel, ImageRun, Packer,
  PageNumber, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun, WidthType,
} = require("docx");

const OUT = __dirname;
const LOGO = path.join(__dirname, "..", "presentation", "assets", "logo-couleur.png");

const BLEU = "0B3D7A";
const GRIS = "5B6670";
const OCRE = "A8471F";
const FOND = "E6EEF7";
const FONT = "Calibri";

// Coordonnées d'AMD Digital
const AMD = {
  nom: "AMD Digital",
  adresse: "Quartier 6, Djibouti-ville, République de Djibouti",
  tel: "+253 77 69 48 12",
  email: "abobaker.mohamed@amd-digital.tech",
};

// ---------- Chiffrage ----------
const TJM = 55000; // FDJ HT par jour-homme
const USD = 177.721; // parité fixe FDJ / USD
const LOTS = [
  ["1. Cadrage, audit de l'existant et recherche documentaire", 5],
  ["2. Identité visuelle, système de design, vectorisation du logo", 6],
  ["3. Développement des pages et composants (17 rubriques, FR / EN / AR)", 24],
  ["4. Fonctionnalités : carte interactive, procédures, recherche, formulaires, pont CRM Odoo", 10],
  ["5. Intégration des contenus fournis par la SIAF et des traductions", 6],
  ["6. Qualité : accessibilité, performance, sécurité, tests automatisés", 6],
  ["7. Mise en ligne, outil d'édition du contenu, formation, documentation", 7],
  ["8. Pilotage du projet et réunions de suivi", 5],
];
const JOURS = LOTS.reduce((a, [, j]) => a + j, 0);
const fdj = (n) => new Intl.NumberFormat("fr-FR").format(Math.round(n)).replace(/\u202f/g, "\u00a0") + "\u00a0FDJ";
const usd = (n) => "≈\u00a0" + new Intl.NumberFormat("fr-FR").format(Math.round(n / USD / 10) * 10).replace(/\u202f/g, "\u00a0") + "\u00a0USD";

const FORMULES = [
  { nom: "Essentiel", jours: 59, contenu: "Lots 1 à 6, mise en ligne et documentation (sans outil d'édition ni formation)" },
  { nom: "Recommandée", jours: JOURS, contenu: "Lots 1 à 8 : site complet, outil d'édition du contenu, formation de l'équipe, 3 mois de garantie" },
  { nom: "Premium", jours: JOURS + 12, contenu: "Formule recommandée + version en somali et intégration avancée au CRM Odoo (tableau de suivi des demandes)" },
];

// ---------- Aides de mise en forme ----------
const t = (text, o = {}) => new TextRun({ text, font: FONT, size: 22, ...o });
const p = (children, o = {}) =>
  new Paragraph({ children: Array.isArray(children) ? children : [t(children)], spacing: { after: 120, line: 300 }, ...o });
const h1 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(text, { size: 32, bold: true, color: BLEU })], spacing: { before: 360, after: 160 }, keepNext: true, keepLines: true });
const h2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(text, { size: 26, bold: true, color: BLEU })], spacing: { before: 240, after: 120 }, keepNext: true, keepLines: true });
const bullet = (text) => new Paragraph({ children: Array.isArray(text) ? text : [t(text)], bullet: { level: 0 }, spacing: { after: 80, line: 290 } });
const note = (text) => p([t(text, { size: 18, italics: true, color: GRIS })]);
const border = { style: BorderStyle.SINGLE, size: 4, color: "DCD6CA" };
const borders = { top: border, bottom: border, left: border, right: border };

function table(rows, widths, { header = true, totalRow = false } = {}) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths: widths,
    rows: rows.map((r, ri) => {
      const isHead = header && ri === 0;
      const isTotal = totalRow && ri === rows.length - 1;
      return new TableRow({
        tableHeader: isHead,
        children: r.map((c, ci) =>
          new TableCell({
            borders,
            width: { size: widths[ci], type: WidthType.DXA },
            shading: isHead ? { type: ShadingType.CLEAR, fill: BLEU, color: "auto" } : isTotal ? { type: ShadingType.CLEAR, fill: FOND, color: "auto" } : undefined,
            margins: { top: 80, bottom: 80, left: 120, right: 120 },
            children: [
              new Paragraph({
                alignment: ci > 0 && (/FDJ|€|semaine|devis/.test(String(c)) || /^\d+$/.test(String(c))) ? AlignmentType.RIGHT : AlignmentType.LEFT,
                children: [t(String(c), { bold: isHead || isTotal, color: isHead ? "FFFFFF" : undefined, size: 20 })],
              }),
            ],
          }),
        ),
      });
    }),
  });
}

const footer = (label) =>
  new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [t(`${label} — page `, { size: 16, color: GRIS }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: GRIS })],
      }),
    ],
  });

const logo = (w) => new ImageRun({ type: "png", data: fs.readFileSync(LOGO), transformation: { width: w, height: Math.round(w / 1.248) }, altText: { title: "Logo SIAF", description: "Logo de la Société Immobilière et d'Aménagement Foncier", name: "logo-siaf" } });

// =====================================================================
// 1. PROPOSITION COMMERCIALE
// =====================================================================
const rec = FORMULES[1];
const HT = rec.jours * TJM;
const TVA = HT * 0.1;

const proposition = new Document({
  creator: "AMD Digital",
  title: "Proposition commerciale — Site web de la SIAF",
  styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  sections: [
    // --- Page de garde ---
    {
      properties: { page: { margin: { top: 1300, bottom: 1100, left: 1300, right: 1300 } } },
      children: [
        new Paragraph({ alignment: AlignmentType.LEFT, children: [logo(170)], spacing: { after: 600 } }),
        p([t("PROPOSITION COMMERCIALE", { size: 24, bold: true, color: OCRE })]),
        new Paragraph({ children: [t("Refonte du site web de la Société Immobilière et d'Aménagement Foncier", { size: 44, bold: true, color: BLEU })], spacing: { after: 300, line: 360 } }),
        p([t("Un site vitrine et portail d'information au niveau des grands aménageurs publics : trilingue, rapide sur mobile, accessible et relié au CRM de la SIAF.", { size: 26, color: GRIS })], { spacing: { after: 900, line: 320 } }),
        table(
          [
            ["Destinataire", "Madame la Directrice Générale de la SIAF"],
            ["Émetteur", `${AMD.nom} — ${AMD.adresse}`],
            ["Contact", `${AMD.tel} · ${AMD.email}`],
            ["Référence", "AMD-SIAF-2026-01"],
            ["Date", "24 décembre 2026"],
            ["Validité de l'offre", "60 jours"],
          ],
          [2600, 6400],
          { header: false },
        ),
      ],
    },
    // --- Corps ---
    {
      properties: { page: { margin: { top: 1200, bottom: 1100, left: 1300, right: 1300 } } },
      headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [t("AMD Digital · Proposition commerciale SIAF", { size: 16, color: GRIS })] })] }) },
      footers: { default: footer(`${AMD.nom} · ${AMD.tel} · ${AMD.email} · AMD-SIAF-2026-01`) },
      children: [
        h1("1. En bref"),
        p([
          t("AMD Digital propose de livrer à la SIAF un site web complet, déjà démontré en fonctionnement, pour un montant estimé de "),
          t(`${fdj(HT)} HT`, { bold: true, color: BLEU }),
          t(` (${usd(HT)}), formule recommandée, livrable en `),
          t("8 à 10 semaines", { bold: true }),
          t(" après réception des contenus officiels de la SIAF."),
        ]),
        bullet("Une démonstration fonctionnelle existe déjà : 17 rubriques, 3 langues (français, anglais, arabe), carte des projets, procédures, formulaire relié au CRM."),
        bullet("Qualité mesurée sur la démonstration : score Lighthouse mobile de 99 à 100, affichage en 0,9 seconde, 48 tests automatisés réussis, accessibilité WCAG 2.2 AA."),
        bullet("Aucun fait inventé : chaque information publiée est sourcée ; ce qui manque est signalé « À remplir »."),

        h1("2. Contexte et enjeux"),
        p("Le site actuel de la SIAF est un modèle Odoo peu personnalisé : son titre « My Website » apparaît dans les résultats de recherche, l'en-tête affiche un numéro de téléphone de démonstration et les rubriques Projets et Procédures sont vides. Il ne reflète ni l'histoire de la SIAF (SID depuis 1956, SIAF depuis 2018), ni l'ampleur de ses projets, comme le lotissement de Nagad (100 ha) et son extension de près de 40 ha attribuée en 2024."),
        p("Pour un établissement public dont les clients sont d'abord sur mobile (65 % de la population djiboutienne utilise internet, selon DataReportal 2025), le site est le premier guichet. Il doit inspirer confiance, présenter l'offre clairement et capter des demandes qualifiées."),

        h1("3. Ce que nous livrons"),
        h2("Rubriques"),
        p("Accueil, La SIAF (missions, histoire, gouvernance), Projets (logements, parcelles, fiches détaillées), Carte interactive, Procédures d'acquisition, Investisseurs et marchés publics, Actualités avec flux RSS, Documents officiels, FAQ, Contact, Recherche, pages légales (mentions légales, confidentialité, accessibilité)."),
        h2("Fonctionnalités clés"),
        bullet([t("Trois langues", { bold: true }), t(" : français, anglais et arabe avec mise en page de droite à gauche ; somali possible ensuite sans refonte.")]),
        bullet([t("Procédures interactives", { bold: true }), t(" : étapes, pièces à fournir, délais et coûts, progression mémorisée, impression.")]),
        bullet([t("Carte des projets", { bold: true }), t(" chargée à la demande pour économiser les données mobiles.")]),
        bullet([t("Formulaire sécurisé", { bold: true }), t(" relié au CRM Odoo de la SIAF : anti-robots, limitation des envois, numéro de suivi pour chaque demande.")]),
        bullet([t("Référencement Google", { bold: true }), t(" : métadonnées, plan du site, données structurées, trois langues déclarées.")]),
        bullet([t("Sécurité et vie privée", { bold: true }), t(" : en-têtes de sécurité, aucun traceur publicitaire, dépendances auditées.")]),
        bullet([t("Logo officiel vectorisé", { bold: true }), t(" et charte graphique bleu foncé, avec un système de design documenté.")]),
        bullet([t("Autonomie de la SIAF", { bold: true }), t(" (formule recommandée) : outil d'édition du contenu en ligne, formation de l'équipe, guide d'exploitation.")]),

        h1("4. Méthode et calendrier"),
        p("Le calendrier démarre à la commande et dépend surtout de la remise des contenus officiels par la SIAF (procédures, projets, prix, photos)."),
        table(
          [
            ["Étape", "Contenu", "Durée indicative"],
            ["Validation", "Retours de la SIAF sur la démonstration ; désignation d'un interlocuteur", "1 semaine"],
            ["Contenus", "Remise par la SIAF des éléments bloquants (logo source, coordonnées, projets, procédures, photos)", "2 à 3 semaines"],
            ["Finalisation", "Intégration des contenus, relecture des traductions, branchement au CRM", "3 à 4 semaines"],
            ["Recette", "Vérification par la SIAF, corrections", "1 semaine"],
            ["Mise en ligne", "Domaine siaf.dj, hébergement, formation de l'équipe", "1 semaine"],
          ],
          [1800, 5200, 2000],
        ),

        h1("5. Chiffrage"),
        h2("Détail de la formule recommandée"),
        table(
          [
            ["Lot", "Jours", "Montant HT"],
            ...LOTS.map(([l, j]) => [l, String(j), fdj(j * TJM)]),
            ["Total", String(JOURS), fdj(HT)],
          ],
          [6000, 900, 2100],
          { totalRow: true },
        ),
        note(`Base : ${fdj(TJM)} HT par jour-homme. Parité fixe : 1 USD = 177,721 FDJ.`),
        table(
          [
            ["", "Montant"],
            ["Total HT", fdj(HT)],
            ["TVA (10 %, taux à confirmer)", fdj(TVA)],
            ["Total TTC", fdj(HT + TVA)],
          ],
          [6000, 3000],
          { totalRow: true },
        ),

        h2("Trois formules au choix"),
        table(
          [
            ["Formule", "Contenu", "Jours", "Montant HT"],
            ...FORMULES.map((f) => [f.nom, f.contenu, String(f.jours), fdj(f.jours * TJM)]),
          ],
          [1500, 4700, 800, 2000],
        ),

        h2("Coûts annuels après la mise en ligne"),
        table(
          [
            ["Poste", "Estimation annuelle"],
            ["Maintenance et support (mises à jour de sécurité, corrections, petites évolutions) — 12 % du projet", fdj(HT * 0.12) + " HT"],
            ["Hébergement (Vercel ou Cloudflare, offre professionnelle)", "≈\u00a045\u00a0000 à 90\u00a0000\u00a0FDJ"],
            ["Nom de domaine .dj (si non détenu)", "≈\u00a015\u00a0000\u00a0FDJ"],
            ["Fond de carte professionnel (au-delà d'un trafic modéré)", "Sur devis du fournisseur"],
            ["Mesure d'audience sans cookie (facultatif)", "≈\u00a020\u00a0000\u00a0FDJ"],
          ],
          [6300, 2700],
        ),
        note("Hébergement, domaine et mesure d'audience : prix publics des fournisseurs en dollars, convertis et arrondis ; ils varient selon l'offre choisie."),

        h2("Non compris"),
        bullet("Traduction professionnelle ou assermentée (relecture de l'arabe et du vocabulaire juridique)."),
        bullet("Reportage photo ou vidéo des projets (prise de vue au sol ou par drone)."),
        bullet("Rédaction des contenus métier (procédures, conditions, prix), qui reste du ressort de la SIAF."),
        bullet("Évolution de la licence Odoo, si l'accès à l'API exige une autre formule."),

        h1("6. Repères de prix du marché"),
        p("Pour situer l'offre, voici des prix publics relevés le 24 décembre 2026. Ils concernent des sites beaucoup plus simples et servent seulement de repère."),
        table(
          [
            ["Offre observée", "Prix", "Source"],
            ["Site vitrine (agence locale)", "266\u00a0250\u00a0FDJ", "PacK Marketing Djibouti"],
            ["Pack Business, jusqu'à 10 pages", "798\u00a0750\u00a0FDJ", "PacK Marketing Djibouti"],
            ["Plateforme sur mesure", "à partir de 887\u00a0500\u00a0FDJ", "PacK Marketing Djibouti"],
            ["Tarif journalier, développeur confirmé, Afrique francophone", "≈\u00a0170 à 230\u00a0€ par jour", "Kolonell (2026)"],
          ],
          [4300, 2600, 2100],
        ),
        p("Le tarif retenu (55 000 FDJ par jour, soit environ 268 €) se situe dans le haut de la fourchette régionale. Il correspond au niveau d'exigence d'un portail public trilingue, accessible, sécurisé et testé, que les offres « vitrine » n'incluent pas."),

        h1("7. Conditions"),
        bullet("Échéancier : 30 % à la commande, 40 % à la recette, 30 % à la mise en ligne."),
        bullet("Garantie : 3 mois de corrections après la mise en ligne (formules Recommandée et Premium)."),
        bullet("Propriété : le code source et les contenus sont cédés à la SIAF au paiement complet ; l'hébergement et le domaine sont ouverts au nom de la SIAF."),
        bullet("Marchés publics : selon le montant, la procédure d'achat relève du Code des marchés publics de Djibouti ; à vérifier par le service des achats de la SIAF."),
        bullet("Validité de l'offre : 60 jours à compter du 24 décembre 2026."),

        h1("8. Contact"),
        p([t(AMD.nom, { bold: true, color: BLEU }), t(" — Le Fondateur")]),
        p([t("Adresse : ", { bold: true }), t(AMD.adresse)]),
        p([t("Téléphone : ", { bold: true }), t(AMD.tel)]),
        p([t("E-mail : ", { bold: true }), t(AMD.email)]),
        note("Document établi par AMD Digital. Les montants sont une estimation indicative, à confirmer avant signature."),
      ],
    },
  ],
});

// =====================================================================
// 2. COURRIER À LA DIRECTRICE GÉNÉRALE
// =====================================================================
const blank = () => new Paragraph({ children: [t("")], spacing: { after: 0 } });
const right = (text, o = {}) => new Paragraph({ alignment: AlignmentType.LEFT, indent: { left: 5200 }, children: [t(text, o)], spacing: { after: 0, line: 280 } });
const left = (children) => new Paragraph({ children: Array.isArray(children) ? children : [t(children)], spacing: { after: 0, line: 280 } });
const body = (text) => new Paragraph({ children: [t(text)], alignment: AlignmentType.JUSTIFIED, spacing: { after: 200, line: 300 } });

const courrier = new Document({
  creator: "AMD Digital",
  title: "Courrier à la Directrice Générale de la SIAF",
  styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  sections: [
    {
      properties: { page: { margin: { top: 1100, bottom: 1100, left: 1400, right: 1300 } } },
      children: [
        left([t("AMD Digital", { bold: true, size: 28, color: BLEU })]),
        left([t("Services numériques et intelligence artificielle", { color: GRIS })]),
        left([t(AMD.adresse, { color: GRIS })]),
        left([t("Tél. : ", { color: GRIS }), t(AMD.tel), t("  ·  ", { color: GRIS }), t(AMD.email)]),
        blank(), blank(),
        right("Madame la Directrice Générale", { bold: true }),
        right("Société Immobilière et d'Aménagement Foncier (SIAF)"),
        right("Cité Einguella"),
        right("Djibouti"),
        blank(), blank(),
        right("Djibouti, le 24 décembre 2026"),
        blank(),
        left([t("Objet : ", { bold: true }), t("Proposition de refonte du site web de la SIAF")]),
        left([t("Réf. : ", { bold: true }), t("AMD-SIAF-2026-01")]),
        left([t("P. J. : ", { bold: true }), t("Proposition commerciale ; présentation de la démonstration")]),
        blank(), blank(),
        body("Madame la Directrice Générale,"),
        body("Depuis 1956, d'abord sous le nom de SID puis, depuis 2018, en tant que SIAF, votre établissement a permis à des milliers de ménages djiboutiens d'accéder à la propriété et porte aujourd'hui des projets d'envergure, comme la nouvelle cité résidentielle de Nagad. Le site web actuel de la SIAF ne reflète malheureusement pas cette réalité : il affiche encore des éléments du modèle d'origine et ne présente ni vos projets ni vos procédures d'acquisition."),
        body("Convaincus que le site web est aujourd'hui le premier guichet d'un établissement public, nous avons réalisé une démonstration fonctionnelle d'un nouveau site pour la SIAF. Il présente votre offre de logements et de parcelles, explique pas à pas les procédures d'acquisition, localise vos projets sur une carte et transmet les demandes des citoyens directement à votre CRM. Il est disponible en français, en anglais et en arabe, pensé d'abord pour le téléphone portable, et ne publie aucune information sans source vérifiée."),
        body("Ce site permettrait à la SIAF de renforcer la confiance des citoyens, des investisseurs et des bailleurs, de réduire les demandes répétitives au guichet, de recevoir des demandes qualifiées et de disposer d'un canal officiel unique, utile notamment pour prévenir les fraudes aux parcelles."),
        body("Vous trouverez ci-joint notre proposition commerciale, qui détaille le périmètre, le calendrier et trois formules de mise en œuvre. Nous serions honorés de vous présenter la démonstration lors d'un rendez-vous d'une trentaine de minutes, à la date qui vous conviendra, en présence des équipes que vous jugerez utile d'associer."),
        body("Nous restons à votre entière disposition pour tout complément d'information et vous prions d'agréer, Madame la Directrice Générale, l'expression de notre haute considération."),
        blank(), blank(),
        right("AMD Digital", { bold: true }),
        right("Le Fondateur"),
      ],
    },
  ],
});

(async () => {
  fs.writeFileSync(path.join(OUT, "SIAF-proposition-commerciale.docx"), await Packer.toBuffer(proposition));
  fs.writeFileSync(path.join(OUT, "SIAF-courrier-directrice-generale.docx"), await Packer.toBuffer(courrier));
  console.log(`OK — formule recommandée : ${JOURS} jours, ${fdj(HT)} HT, ${fdj(HT + TVA)} TTC, ${usd(HT)}`);
})();
