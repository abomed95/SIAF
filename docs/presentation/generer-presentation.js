const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require("/root/.claude/skills/synced/46866d36-d689-4331-bc72-0444137ba398_959fa55a-3d1a-4db3-b473-f7298a964c6f/pptx/scripts/apply_theme.js");

const CAP = "/home/user/SIAF/docs/captures/";
const LOGO_SRC = (process.env.LOGO_DIR || "/home/user/SIAF/docs/presentation/assets") + "/";
const OUT = process.argv[2] || "SIAF-presentation-demo.pptx";

const HEX = {
  basalte: "1E2428",
  lagon: "0B3D7A", // bleu foncé SIAF (nom de variable conservé)
  lagonClair: "8DB8E8",
  lagon50: "E6EEF7",
  sel: "F7F5F0",
  ocre: "A8471F",
  ocre50: "FBEEE7",
  gris: "5B6670",
  ligne: "DCD6CA",
  blanc: "FFFFFF",
};

const THEME = {
  name: "SIAF Bleu",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.basalte,
    lt1: HEX.blanc,
    dk2: HEX.lagon,
    lt2: HEX.sel,
    accent1: HEX.lagon,
    accent2: HEX.ocre,
    accent3: "7A5A24",
    accent4: HEX.lagonClair,
    accent5: HEX.gris,
    accent6: "B08A4A",
    hlink: HEX.lagon,
    folHlink: "082D5B",
  },
};

async function icon(Comp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

const shadow = () => ({ type: "outer", blur: 10, offset: 3, angle: 90, color: "000000", opacity: 0.22 });

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
  pres.title = "Refonte du site web de la SIAF — démonstration";
  pres.author = "AMD Digital";
  pres.subject = "Présentation de la démonstration du nouveau site de la SIAF";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  const FOOT = "SIAF · Refonte du site web · Démonstration AMD Digital";

  // ---------- Mises en page ----------
  pres.defineSlideMaster({
    title: "Titre",
    background: { color: HEX.lagon },
    objects: [
      { image: { x: 0.8, y: 0.45, w: 2.3, h: 1.84, path: LOGO_SRC + "logo-blanc.png", altText: "Logo SIAF" } },
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.75, w: 11.7, h: 1.5, fontSize: 46, bold: true, color: C.background1, valign: "bottom", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.45, w: 11.7, h: 1.0, fontSize: 22, color: C.accent4, valign: "top", align: "left", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "Contenu",
    background: { color: HEX.blanc },
    margin: [0.5, 0.6, 0.6, 0.6],
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 12.1, h: 0.95, fontSize: 34, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { image: { x: 0.6, y: 6.97, w: 1.76, h: 0.35, path: LOGO_SRC + "logo-horizontal.png", altText: "Logo SIAF" } },
      { text: { text: FOOT, options: { x: 2.55, y: 7.0, w: 8.5, h: 0.3, fontSize: 10, color: C.accent5, margin: 0 } } },
    ],
    slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.accent5, align: "right" },
  });
  pres.defineSlideMaster({
    title: "Section",
    background: { color: HEX.basalte },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.6, w: 11.7, h: 1.3, fontSize: 44, bold: true, color: C.background1, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.95, w: 11.7, h: 0.8, fontSize: 20, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
    ],
  });

  const content = (sectionTitle, title) => {
    const s = pres.addSlide({ masterName: "Contenu", sectionTitle });
    s.addText(title, { placeholder: "title" });
    return s;
  };
  const txt = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, color: C.text1, fontSize: 16, valign: "top", ...o });
  const shot = (s, file, x, y, w, h, name) =>
    s.addImage({ path: file.startsWith("/") ? file : CAP + file, x, y, w, h, shadow: shadow(), altText: name, objectName: name });

  // ---------- 1. Titre ----------
  pres.addSection({ title: "Ouverture" });
  let s = pres.addSlide({ masterName: "Titre", sectionTitle: "Ouverture" });
  s.addText("Refonte du site web de la SIAF", { placeholder: "title" });
  s.addText("Démonstration du nouveau site · AMD Digital · décembre 2026", { placeholder: "body" });
  s.addNotes(
    "Objet de la réunion : présenter la démonstration du nouveau site de la Société Immobilière et d'Aménagement Foncier, montrer ce qui fonctionne déjà, et obtenir les contenus officiels nécessaires à la mise en ligne.",
  );

  // ---------- 2. L'essentiel ----------
  s = content("Ouverture", "L'essentiel : le site est prêt, il attend vos contenus");
  const stats = [
    ["17", "rubriques en ligne dans la démo"],
    ["3", "langues : français, anglais, arabe (de droite à gauche)"],
    ["99–100", "score Lighthouse mobile, sur les 4 critères"],
    ["106", "informations « À remplir » à fournir par la SIAF"],
  ];
  stats.forEach(([v, l], i) => {
    const x = 0.6 + i * 3.08;
    const accent = i === 3 ? C.accent2 : C.accent1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.75, w: 2.86, h: 3.1, rectRadius: 0.12, fill: { color: i === 3 ? C.accent2 : C.background2, transparency: i === 3 ? 90 : 0 }, line: { color: C.background2, width: 0 }, objectName: `carte-chiffre-${i + 1}` });
    txt(s, v, { x: x + 0.3, y: 2.05, w: 2.3, h: 1.2, fontSize: 54, bold: true, color: accent, valign: "middle" });
    txt(s, l, { x: x + 0.3, y: 3.35, w: 2.3, h: 1.3, fontSize: 16, color: C.text1 });
  });
  txt(s, "Aucun fait n'est inventé : tout ce qui n'est pas sourcé est signalé comme « À remplir » sur le site.", { x: 0.6, y: 5.35, w: 12.1, h: 0.6, fontSize: 18, italic: true, color: C.text2 });
  s.addNotes(
    "Quatre chiffres à retenir. Le site existe et fonctionne : 17 rubriques, 3 langues, des scores de qualité au maximum. Ce qui manque, ce sont 106 informations que seule la SIAF peut fournir : téléphone, prix, procédures officielles, photos. Règle du projet : aucune information inventée.",
  );

  // ---------- 3. Constat ----------
  pres.addSection({ title: "Constat" });
  s = content("Constat", "Le site actuel ne reflète pas la SIAF");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.65, w: 5.2, h: 4.7, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "encart-my-website" });
  txt(s, "« My Website »", { x: 0.95, y: 2.4, w: 4.6, h: 1.2, fontSize: 44, bold: true, color: C.accent2, valign: "middle" });
  txt(s, "C'est le titre affiché aujourd'hui par siaf2.odoo.com dans Google et sur WhatsApp.", { x: 0.95, y: 3.7, w: 4.5, h: 1.2, fontSize: 18, color: C.text1 });
  txt(s, "Audit du 30 novembre 2026", { x: 0.95, y: 5.6, w: 4.5, h: 0.4, fontSize: 12, color: C.accent5 });
  const constats = [
    [fa.FaPhoneSlash, "Téléphone fictif dans l'en-tête", "+1 (650) 555-0111 : un numéro de démonstration Odoo."],
    [fa.FaFolderOpen, "Projets et procédures vides", "Les menus renvoient vers l'accueil ou nulle part."],
    [fa.FaLanguage, "Version anglaise non traduite", "Menu anglais, contenu resté en français."],
    [fa.FaTriangleExclamation, "Domaine siaf.dj inutilisé", "Il affiche une liste de répertoire vide."],
  ];
  for (let i = 0; i < constats.length; i++) {
    const [I, t, d] = constats[i];
    const y = 1.75 + i * 1.15;
    s.addShape(pres.shapes.OVAL, { x: 6.4, y, w: 0.7, h: 0.7, fill: { color: C.accent2, transparency: 88 }, line: { color: C.background1, width: 0 }, objectName: `pastille-constat-${i + 1}` });
    s.addImage({ data: await icon(I, HEX.ocre), x: 6.57, y: y + 0.17, w: 0.36, h: 0.36, altText: t });
    txt(s, t, { x: 7.35, y: y - 0.02, w: 5.3, h: 0.4, fontSize: 18, bold: true });
    txt(s, d, { x: 7.35, y: y + 0.4, w: 5.3, h: 0.5, fontSize: 15, color: C.accent5 });
  }
  s.addNotes(
    "Le site actuel est un modèle Odoo à peine personnalisé. Le plus grave pour la crédibilité : le titre « My Website » et un faux numéro de téléphone. Les rubriques Projets et Procédures sont vides. Le domaine siaf.dj existe mais n'affiche rien d'utile.",
  );

  // ---------- 4. Ce que l'on sait ----------
  s = content("Constat", "Une histoire solide, documentée par les textes officiels");
  const jalons = [
    ["1956", "Création de la Société Immobilière de Djibouti (SID)"],
    ["2018", "Loi n°8/AN/18 : la SID devient la SIAF"],
    ["2019", "Décret n°2019-010 : organisation et gouvernance"],
    ["2023", "Présentation des projets Nagad et Corniche du Héron"],
  ];
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 2.35, w: 7.2, h: 0, line: { color: C.accent1, width: 3 }, objectName: "frise" });
  jalons.forEach(([y, t], i) => {
    const x = 0.6 + i * 1.95;
    s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 2.18, w: 0.34, h: 0.34, fill: { color: C.accent1 }, line: { color: C.background1, width: 2 }, objectName: `jalon-${y}` });
    txt(s, y, { x, y: 1.55, w: 1.8, h: 0.5, fontSize: 22, bold: true, color: C.accent1 });
    txt(s, t, { x, y: 2.75, w: 1.8, h: 1.6, fontSize: 14 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.75, y: 1.55, w: 3.95, h: 4.75, rectRadius: 0.12, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 }, objectName: "encart-nagad" });
  txt(s, "Lotissement de Nagad", { x: 9.05, y: 1.8, w: 3.4, h: 0.5, fontSize: 18, bold: true, color: C.background1 });
  [["100 ha", "à Balbala Sud"], ["1 391", "parcelles individuelles"], ["≈ 18 000", "habitants à terme"]].forEach(([v, l], i) => {
    txt(s, v, { x: 9.05, y: 2.45 + i * 1.2, w: 3.4, h: 0.7, fontSize: 36, bold: true, color: C.background1 });
    txt(s, l, { x: 9.05, y: 3.1 + i * 1.2, w: 3.4, h: 0.4, fontSize: 15, color: C.background1 });
  });
  txt(s, "6 000+ ménages devenus propriétaires depuis 1956.", { x: 0.6, y: 4.75, w: 7.6, h: 0.5, fontSize: 20, bold: true, color: C.text2 });
  txt(s, "Sources : Journal officiel de Djibouti (décret 2019-010) ; La Nation, 11 mai 2023. Chiffres de 2023, à actualiser par la SIAF.", { x: 0.6, y: 5.5, w: 7.6, h: 0.7, fontSize: 12, color: C.accent5 });
  s.addNotes(
    "Tout ce que le site affiche sur la SIAF vient de sources publiques : le décret d'organisation de 2019 au Journal officiel et un dossier de La Nation de mai 2023. Les chiffres datent de 2023 et doivent être actualisés par la SIAF.",
  );

  // ---------- 5. Section démo ----------
  pres.addSection({ title: "Démonstration" });
  s = pres.addSlide({ masterName: "Section", sectionTitle: "Démonstration" });
  s.addText("Le nouveau site", { placeholder: "title" });
  s.addText("Visite guidée des pages clés", { placeholder: "body" });
  s.addNotes("Passage à la démonstration. Si la connexion le permet, montrer le site en direct ; sinon, les captures suivantes.");

  // ---------- 6. Structure ----------
  s = content("Démonstration", "Quatre portes d'entrée selon le besoin du visiteur");
  const portes = [
    [fa.FaHouse, "Trouver un logement", "Programmes, typologies, modes d'acquisition"],
    [fa.FaMapLocationDot, "Acquérir une parcelle", "Lotissements, surfaces, statut des lots"],
    [fa.FaListCheck, "Comprendre la procédure", "Étapes, pièces à fournir, acteurs"],
    [fa.FaHandshake, "Investir, être partenaire", "Parcelles pour promoteurs, marchés publics"],
  ];
  for (let i = 0; i < 4; i++) {
    const [I, t, d] = portes[i];
    const x = 0.6 + i * 3.08;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.55, w: 2.86, h: 2.85, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: `porte-${i + 1}` });
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 1.85, w: 0.8, h: 0.8, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 }, objectName: `pastille-porte-${i + 1}` });
    s.addImage({ data: await icon(I, HEX.blanc), x: x + 0.5, y: 2.05, w: 0.4, h: 0.4, altText: t });
    txt(s, t, { x: x + 0.3, y: 2.8, w: 2.3, h: 0.75, fontSize: 18, bold: true, valign: "top" });
    txt(s, d, { x: x + 0.3, y: 3.6, w: 2.3, h: 0.7, fontSize: 14, color: C.accent5 });
  }
  txt(s, "Toutes les rubriques", { x: 0.6, y: 4.75, w: 12, h: 0.4, fontSize: 18, bold: true });
  const rub = ["La SIAF", "Projets", "Fiches projet", "Carte", "Procédures", "Investisseurs", "Actualités + RSS", "Documents", "FAQ", "Contact", "Recherche", "Pages légales", "Système de design"];
  let cx = 0.6, cy = 5.3;
  rub.forEach((r, i) => {
    const w = 0.35 + r.length * 0.1;
    if (cx + w > 12.7) { cx = 0.6; cy += 0.6; }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w, h: 0.45, rectRadius: 0.22, fill: { color: C.accent1, transparency: 88 }, line: { color: C.accent1, width: 0.75 }, objectName: `rubrique-${i + 1}` });
    s.addText(r, { isTextBox: true, x: cx, y: cy, w, h: 0.45, fontSize: 13, color: C.text2, align: "center", valign: "middle", margin: 0 });
    cx += w + 0.15;
  });
  s.addNotes(
    "Inspiré des meilleurs aménageurs publics (HDB Singapour, Grand Paris Aménagement), le site part du besoin du visiteur et non de l'organigramme. Derrière ces quatre portes, 13 rubriques couvrent l'ensemble du brief.",
  );

  // ---------- 7. Accueil ----------
  s = content("Démonstration", "Accueil : clair sur ordinateur comme sur téléphone");
  shot(s, "01-accueil.png", 0.6, 1.55, 8.1, 5.34, "Capture de la page d'accueil sur ordinateur");
  shot(s, "02-accueil-mobile.png", 9.15, 1.55, 2.47, 5.34, "Capture de la page d'accueil sur téléphone");
  s.addNotes(
    "Page d'accueil : un message institutionnel, les quatre portes d'entrée, les chiffres clés sourcés, les projets, l'offre, un encart anti-fraude et les actualités. La version mobile est pensée en premier : la majorité des visiteurs viendront d'un téléphone.",
  );

  // ---------- 8. Arabe ----------
  s = content("Démonstration", "Trois langues, dont l'arabe de droite à gauche");
  shot(s, "03-accueil-arabe.png", 0.6, 1.55, 7.6, 5.0, "Capture de la page d'accueil en arabe");
  const ar = [
    ["Mise en page inversée", "Menu, flèches, cartes et formulaires suivent le sens de lecture arabe."],
    ["Polices latin + arabe", "Hébergées sur le site : aucun appel à des services externes."],
    ["Traductions en brouillon", "L'arabe et le vocabulaire juridique doivent être relus par un traducteur."],
    ["Somali prévu", "Ajoutable plus tard sans refonte du site."],
  ];
  ar.forEach(([t, d], i) => {
    txt(s, t, { x: 8.65, y: 1.6 + i * 1.25, w: 4.05, h: 0.4, fontSize: 17, bold: true, color: i === 2 ? C.accent2 : C.text1 });
    txt(s, d, { x: 8.65, y: 2.0 + i * 1.25, w: 4.05, h: 0.75, fontSize: 14, color: C.accent5 });
  });
  s.addNotes(
    "Le français et l'arabe sont les langues officielles. L'arabe est complet, avec une mise en page de droite à gauche. Point d'attention : les traductions sont des brouillons ; la SIAF doit désigner un relecteur, surtout pour les termes fonciers et juridiques.",
  );

  // ---------- 9. Fiche projet + À remplir ----------
  s = content("Démonstration", "Fiches projet : ce qui manque est signalé, jamais inventé");
  shot(s, LOGO_SRC + "nagad-crop.png", 0.6, 1.55, 7.6, 5.0, "Capture de la fiche du projet Nagad");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.65, y: 1.65, w: 4.05, h: 0.75, rectRadius: 0.06, fill: { color: C.accent2, transparency: 90 }, line: { color: C.accent2, width: 1.25, dashType: "dash" }, objectName: "exemple-marqueur" });
  s.addText("[Prix — À remplir]", { isTextBox: true, x: 8.65, y: 1.65, w: 4.05, h: 0.75, fontSize: 18, bold: true, color: C.accent2, align: "center", valign: "middle", margin: 0 });
  txt(s, "Le marqueur « À remplir »", { x: 8.65, y: 2.7, w: 4.05, h: 0.4, fontSize: 17, bold: true });
  txt(s, "S'affiche automatiquement dès qu'une information manque : prix, lots disponibles, calendrier, photos, plan de masse.", { x: 8.65, y: 3.1, w: 4.05, h: 1.1, fontSize: 14, color: C.accent5 });
  txt(s, "106", { x: 8.65, y: 4.35, w: 4.05, h: 0.8, fontSize: 48, bold: true, color: C.accent2 });
  txt(s, "marqueurs sur 20 pages, comptés automatiquement avant la mise en ligne.", { x: 8.65, y: 5.15, w: 4.05, h: 0.8, fontSize: 14, color: C.accent5 });
  s.addNotes(
    "La fiche Nagad montre les faits publiés en 2023 (100 ha, 1 391 parcelles, équipements prévus). Tout le reste — prix, lots disponibles, calendrier, photos — apparaît en ocre « À remplir ». Un script compte ces marqueurs : la mise en ligne officielle se fera quand il n'en restera plus.",
  );

  // ---------- 10. Procédures + carte ----------
  s = content("Démonstration", "Procédures pas à pas et carte des projets");
  shot(s, "05-procedures.png", 0.6, 1.55, 5.9, 3.89, "Capture de la page des procédures");
  shot(s, "06-carte.png", 6.8, 1.55, 5.9, 3.89, "Capture de la carte interactive");
  txt(s, "Procédures", { x: 0.6, y: 5.65, w: 5.9, h: 0.4, fontSize: 17, bold: true });
  txt(s, "Parcelle ou logement, étapes dépliables, progression mémorisée, impression. Pièces, délais et coûts : à valider par la SIAF.", { x: 0.6, y: 6.05, w: 5.9, h: 0.85, fontSize: 14, color: C.accent5 });
  txt(s, "Carte", { x: 6.8, y: 5.65, w: 5.9, h: 0.4, fontSize: 17, bold: true });
  txt(s, "Chargée seulement au clic pour économiser les données mobiles. Positions indicatives en attendant les coordonnées officielles.", { x: 6.8, y: 6.05, w: 5.9, h: 0.85, fontSize: 14, color: C.accent5 });
  s.addNotes(
    "La page Procédures répond à la question n°1 des citoyens. Le parcours affiché est une hypothèse de travail, clairement signalée : la SIAF doit fournir les étapes, pièces, délais et coûts officiels. La carte (MapLibre et OpenStreetMap) n'est téléchargée que sur demande ; les positions de Nagad et du Héron sont indicatives.",
  );

  // ---------- 11. Contact ----------
  s = content("Démonstration", "Formulaire de contact protégé et relié au CRM Odoo");
  shot(s, "07-contact-envoye.png", 0.6, 1.55, 7.6, 5.0, "Capture du formulaire de contact après envoi");
  const chaine = [
    "Champ piège invisible contre les robots",
    "Limite de 5 envois par 10 minutes",
    "Vérification anti-robot Turnstile (optionnelle)",
    "Contrôle des données côté serveur",
    "Création du prospect dans le CRM Odoo",
  ];
  chaine.forEach((t, i) => {
    const y = 1.65 + i * 0.95;
    s.addShape(pres.shapes.OVAL, { x: 8.65, y, w: 0.55, h: 0.55, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 }, objectName: `etape-formulaire-${i + 1}` });
    s.addText(String(i + 1), { isTextBox: true, x: 8.65, y, w: 0.55, h: 0.55, fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    txt(s, t, { x: 9.4, y: y + 0.02, w: 3.3, h: 0.6, fontSize: 15, valign: "middle" });
  });
  txt(s, "Le visiteur reçoit un numéro de suivi. Le formulaire fonctionne même sans JavaScript.", { x: 8.65, y: 6.45, w: 4.05, h: 0.5, fontSize: 12, italic: true, color: C.accent5 });
  s.addNotes(
    "Chaque demande passe par cinq protections avant d'arriver dans Odoo. Le visiteur obtient un numéro de suivi du type SIAF-20261130-XXXXXX. Dans la démo, le CRM n'est pas encore branché : il faut un utilisateur Odoo dédié et vérifier que la formule Odoo autorise l'accès par API.",
  );

  // ---------- 12. Qualité ----------
  pres.addSection({ title: "Qualité" });
  s = content("Qualité", "Une qualité mesurée, au-delà des cibles fixées");
  const q = [
    ["0,9 s", "affichage du contenu principal", "cible < 2,5 s"],
    ["321 Ko", "poids de la page d'accueil", "cible < 1 Mo"],
    ["48 / 48", "tests automatisés réussis", "ordinateur et mobile"],
    ["0", "vulnérabilité dans les dépendances", "audit npm"],
  ];
  q.forEach(([v, l, c], i) => {
    const x = 0.6 + i * 3.08;
    txt(s, v, { x, y: 1.6, w: 2.86, h: 0.95, fontSize: 44, bold: true, color: C.accent1 });
    txt(s, l, { x, y: 2.55, w: 2.86, h: 0.7, fontSize: 15 });
    txt(s, c, { x, y: 3.2, w: 2.86, h: 0.4, fontSize: 12, color: C.accent5 });
  });
  const rows = [
    ["Lighthouse mobile", "Performance", "Accessibilité", "Bonnes pratiques", "SEO"],
    ["Cible du brief", "≥ 90", "≥ 95", "≥ 95", "≥ 95"],
    ["Résultat (6 pages)", "99", "100", "96 – 100", "100"],
  ];
  s.addTable(
    rows.map((r, ri) =>
      r.map((c, ci) => ({
        text: c,
        options: {
          bold: ri === 0 || ci === 0,
          color: ri === 0 ? C.background1 : ri === 2 && ci > 0 ? C.text2 : C.text1,
          fill: { color: ri === 0 ? C.accent1 : ri === 2 ? C.background2 : C.background1 },
          fontSize: 15,
          align: ci === 0 ? "left" : "center",
          valign: "middle",
        },
      })),
    ),
    { x: 0.6, y: 4.1, w: 12.1, colW: [3.3, 2.2, 2.2, 2.2, 2.2], rowH: 0.55, border: { type: "solid", color: HEX.ligne, pt: 0.75 } },
  );
  txt(s, "Mesures en local ; à refaire sur l'hébergement final. Audit d'accessibilité WCAG 2.2 AA automatisé sur 13 pages : aucune violation grave.", { x: 0.6, y: 6.0, w: 12.1, h: 0.6, fontSize: 12, color: C.accent5 });
  s.addNotes(
    "Les cibles fixées au départ sont toutes atteintes. Les mesures ont été faites en local : il faudra les refaire sur l'hébergement final, avec la latence réelle depuis Djibouti. Pendant les tests, nous avons trouvé et corrigé un défaut qui provoquait des centaines de requêtes inutiles sur mobile.",
  );

  // ---------- 13. Choix et limites ----------
  s = content("Qualité", "Choix techniques et limites assumées");
  const col = (x, title, items, color, I) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: 5.9, h: 4.6, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: `colonne-${title}` });
    txt(s, title, { x: x + 0.35, y: 1.85, w: 5.2, h: 0.5, fontSize: 20, bold: true, color });
    s.addText(
      items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 12 } })),
      { isTextBox: true, x: x + 0.35, y: 2.5, w: 5.2, h: 3.5, fontSize: 17, color: C.text1, valign: "top", margin: 0 },
    );
  };
  col(0.6, "Choix", [
    "Next.js + TypeScript : pages pré-générées, très rapides",
    "Odoo conservé pour le CRM et l'espace client",
    "Contenu structuré et typé, prêt pour un outil d'édition",
    "Hébergement Vercel ou Cloudflare, coût faible",
    "Aucun traceur publicitaire",
  ], C.accent1);
  col(6.8, "Limites et risques", [
    "Contenu modifiable par un développeur : prévoir un outil d'édition (Keystatic ou Decap)",
    "Fond de carte gratuit limité au trafic modéré",
    "Traductions EN et AR en brouillon",
    "API Odoo à confirmer selon la formule souscrite",
    "Procédures et positions de carte indicatives",
  ], C.accent2);
  s.addNotes(
    "Nous assumons quelques limites, toutes documentées dans le dépôt. La principale : aujourd'hui, modifier un contenu demande un développeur. La prochaine étape recommandée est un outil d'édition simple pour l'équipe SIAF.",
  );

  // ---------- 14. À fournir ----------
  pres.addSection({ title: "Suite" });
  s = content("Suite", "Ce que la SIAF doit fournir pour la mise en ligne");
  const besoins = [
    [fa.FaShapes, "Logo officiel", "Format vectoriel (SVG, AI ou PDF)"],
    [fa.FaAddressCard, "Coordonnées", "Adresse, téléphone +253, e-mail, horaires"],
    [fa.FaCity, "Projets et prix", "Liste, statut, lots, coordonnées GPS, prix"],
    [fa.FaFileSignature, "Procédures officielles", "Étapes, pièces, délais, coûts, éligibilité"],
    [fa.FaCamera, "Photos et plans", "Photos réelles des projets, avec droits d'usage"],
    [fa.FaScaleBalanced, "Mentions légales", "Directeur de publication, données personnelles"],
  ];
  for (let i = 0; i < besoins.length; i++) {
    const [I, t, d] = besoins[i];
    const x = 0.6 + (i % 3) * 4.08;
    const y = 1.6 + Math.floor(i / 3) * 2.45;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.86, h: 2.15, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: `besoin-${i + 1}` });
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.3, w: 0.7, h: 0.7, fill: { color: C.accent2 }, line: { color: C.accent2, width: 0 }, objectName: `pastille-besoin-${i + 1}` });
    s.addImage({ data: await icon(I, HEX.blanc), x: x + 0.47, y: y + 0.47, w: 0.36, h: 0.36, altText: t });
    txt(s, t, { x: x + 0.3, y: y + 1.15, w: 3.3, h: 0.4, fontSize: 18, bold: true });
    txt(s, d, { x: x + 0.3, y: y + 1.55, w: 3.3, h: 0.5, fontSize: 14, color: C.accent5 });
  }
  s.addNotes(
    "Ce sont les six contenus bloquants. La liste complète des 30 éléments est dans le document CONTENU_A_FOURNIR du projet. Demander un interlocuteur unique côté SIAF pour centraliser ces éléments.",
  );

  // ---------- 15. Prochaines étapes ----------
  s = content("Suite", "Prochaines étapes");
  const etapes = [
    ["Valider la démo", "Retours de la SIAF sur la structure et le design"],
    ["Collecter les contenus", "Les 6 éléments bloquants, puis le reste"],
    ["Intégrer et relire", "Contenus réels et relecture des traductions"],
    ["Mettre en ligne", "Domaine siaf.dj et hébergement"],
    ["Former l'équipe", "Mise à jour du contenu en autonomie"],
  ];
  etapes.forEach(([t, d], i) => {
    const x = 0.6 + i * 2.48;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.0, w: 2.25, h: 3.0, rectRadius: 0.12, fill: { color: i === 0 ? C.accent1 : C.background2 }, line: { color: C.background2, width: 0 }, objectName: `etape-${i + 1}` });
    txt(s, String(i + 1), { x: x + 0.25, y: 2.2, w: 1.0, h: 0.8, fontSize: 40, bold: true, color: i === 0 ? C.background1 : C.accent1 });
    txt(s, t, { x: x + 0.25, y: 3.05, w: 1.85, h: 0.7, fontSize: 17, bold: true, color: i === 0 ? C.background1 : C.text1 });
    txt(s, d, { x: x + 0.25, y: 3.8, w: 1.85, h: 1.1, fontSize: 13, color: i === 0 ? C.background1 : C.accent5 });
  });
  txt(s, "Le calendrier sera fixé avec la SIAF selon la date de remise des contenus.", { x: 0.6, y: 5.5, w: 12.1, h: 0.5, fontSize: 16, italic: true, color: C.text2 });
  s.addNotes(
    "Cinq étapes, sans dates imposées : le rythme dépend surtout de la remise des contenus. Décision attendue aujourd'hui : validation de la démo et désignation d'un interlocuteur SIAF.",
  );

  // ---------- 16. Fin ----------
  s = pres.addSlide({ masterName: "Titre", sectionTitle: "Suite" });
  s.addText("Merci — vos questions", { placeholder: "title" });
  s.addText(
    [
      { text: "AMD Digital · Quartier 6, Djibouti-ville", options: { breakLine: true } },
      { text: "+253 77 69 48 12 · abobaker.mohamed@amd-digital.tech" },
    ],
    { placeholder: "body", fontSize: 18 },
  );
  s.addNotes("Ouvrir la discussion. Proposer de montrer le site en direct sur un téléphone.");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("OK", OUT);
})();
