import { L } from "@/lib/i18n";
import { SOURCES } from "./site";
import type { NewsItem } from "./types";

/**
 * Actualités. Les quatre premières sont des faits publics sourcés (revue de presse et textes officiels).
 * Ajouter les communiqués de la SIAF en tête de liste (date la plus récente d'abord).
 */
export const news: NewsItem[] = [
  {
    slug: "communique-a-remplir",
    date: null,
    category: "communique",
    title: null,
    excerpt: null,
    body: null,
  },
  {
    slug: "extension-de-nagad-2024",
    date: "2024-07-10",
    category: "institutionnel",
    title: L(
      "Près de 40 hectares attribués à la SIAF pour l'extension de Nagad",
      "Nearly 40 hectares allocated to SIAF for the Nagad extension",
      "قرابة 40 هكتارًا مخصصة لـSIAF لتوسعة نقد",
    ),
    excerpt: L(
      "Par l'arrêté n°2024-085/PR/MB, l'État attribue à la SIAF deux terrains de 17,04 ha et 22,48 ha dans la zone d'extension du lotissement de Nagad, destinés à des parcelles viabilisées et à des logements.",
      "Under Order No. 2024-085/PR/MB, the State allocates SIAF two sites of 17.04 ha and 22.48 ha in the Nagad extension zone, for serviced plots and housing.",
      "بموجب القرار رقم 2024-085/PR/MB، تخصص الدولة لـSIAF قطعتين أرضيتين بمساحة 17,04 و22,48 هكتارًا في منطقة توسعة تجزئة نقد، مخصصتين لقطع مهيأة ومساكن.",
    ),
    body: [
      L(
        "L'arrêté, daté du 10 juillet 2024 et publié au Journal officiel, attribue à la SIAF, à titre onéreux, deux parcelles d'une superficie totale d'environ 39,52 hectares dans la zone d'extension du lotissement de Nagad. Ces terrains sont destinés à l'implantation de parcelles viabilisées et de logements.",
        "The order, dated 10 July 2024 and published in the Official Journal, allocates to SIAF, for a fee, two plots totalling about 39.52 hectares in the Nagad extension zone. The land is intended for serviced plots and housing.",
        "يخصص القرار المؤرخ في 10 يوليو 2024 والمنشور في الجريدة الرسمية لـSIAF، بمقابل، قطعتين أرضيتين بمساحة إجمالية تبلغ نحو 39,52 هكتارًا في منطقة توسعة تجزئة نقد، مخصصتين لإقامة قطع مهيأة ومساكن.",
      ),
      L(
        "La SIAF est chargée de réaliser l'ensemble des voiries et réseaux divers, ainsi que le remblai de cette zone d'extension.",
        "SIAF is responsible for building all roads and utility networks, as well as the backfill of the extension zone.",
        "وتتولى SIAF إنجاز جميع الطرق والشبكات المختلفة، وكذا ردم منطقة التوسعة هذه.",
      ),
    ],
    source: SOURCES.arrete2024,
  },
  {
    slug: "la-siaf-66-ans-au-service-de-l-habitat",
    date: "2023-05-11",
    category: "presse",
    title: L(
      "La Nation consacre un dossier aux 66 ans de la SIAF",
      "La Nation publishes a feature on SIAF's 66 years",
      "جريدة لاناسيون تخصص ملفًا لـ66 عامًا من عمل SIAF",
    ),
    excerpt: L(
      "Missions, produits et grands projets : le quotidien national revient sur le recentrage de la SIAF sur l'aménagement foncier, le lotissement de Nagad et la Corniche du Héron.",
      "Missions, products and major projects: the national daily reviews SIAF's refocus on land development, the Nagad subdivision and the Corniche du Héron.",
      "المهام والمنتجات والمشاريع الكبرى: تعود الجريدة الوطنية إلى إعادة تركيز SIAF على تهيئة الأراضي، وتجزئة نقد، وكورنيش الهيرون.",
    ),
    body: [
      L(
        "Le quotidien La Nation rappelle que la SIAF, créée par la loi n°8/AN/2018, a remplacé la Société Immobilière de Djibouti (SID), présente dans l'immobilier depuis 1956. Sa mission principale est désormais la gestion du foncier en vue de son aménagement.",
        "La Nation recalls that SIAF, created by Law No. 8/AN/2018, replaced the Société Immobilière de Djibouti (SID), active in real estate since 1956. Its core mission is now land management for development.",
        "تذكّر جريدة لاناسيون بأن SIAF، المحدثة بموجب القانون رقم 8/AN/2018، حلّت محل الشركة العقارية لجيبوتي (SID) الناشطة في العقار منذ 1956. وأصبحت مهمتها الأساسية تسيير العقار بهدف تهيئته.",
      ),
      L(
        "L'article détaille l'offre de la SIAF (parcelles individuelles, collectives, commerciales et pour équipements publics, logements, matériaux SIAF-MIX) et présente le lotissement de Nagad (100 ha) ainsi que le projet de la Corniche du Héron (70 ha).",
        "The article details SIAF's offer (individual, multi-unit, commercial and public-facility plots, housing, SIAF-MIX materials) and presents the Nagad subdivision (100 ha) and the Corniche du Héron project (70 ha).",
        "ويفصّل المقال عرض SIAF (قطع فردية وجماعية وتجارية وللمرافق العمومية، ومساكن، ومواد SIAF-MIX)، ويقدّم تجزئة نقد (100 هكتار) ومشروع كورنيش الهيرون (70 هكتارًا).",
      ),
    ],
    source: SOURCES.nation2023,
  },
  {
    slug: "location-vente-un-moyen-de-devenir-proprietaire",
    date: "2022-08-25",
    category: "presse",
    title: L(
      "La location-vente, un moyen de devenir propriétaire",
      "Rent-to-own: a path to home ownership",
      "الإيجار المفضي إلى التملك: وسيلة لتصبح مالكًا",
    ),
    excerpt: L(
      "La Nation explique le fonctionnement de la location-accession pratiquée par la SIAF pour les bénéficiaires de logements sociaux.",
      "La Nation explains how the rent-to-own scheme operated by SIAF for social housing beneficiaries works.",
      "تشرح جريدة لاناسيون آلية الإيجار المفضي إلى التملك التي تعتمدها SIAF لفائدة المستفيدين من السكن الاجتماعي.",
    ),
    body: [
      L(
        "Selon l'article 10 de la loi n°8/AN/18, la SIAF est habilitée à pratiquer la location-attribution au profit des bénéficiaires de logements sociaux. Le locataire verse une redevance comprenant une part de loyer et une part du prix de vente ; le contrat est signé devant notaire.",
        "Under Article 10 of Law No. 8/AN/18, SIAF may operate rent-to-own schemes for social housing beneficiaries. The tenant pays a fee combining rent and part of the sale price; the contract is signed before a notary.",
        "وفقًا للمادة 10 من القانون رقم 8/AN/18، يحق لـSIAF ممارسة الإيجار المفضي إلى التملك لفائدة المستفيدين من السكن الاجتماعي. ويدفع المستأجر إتاوة تشمل جزءًا من الإيجار وجزءًا من ثمن البيع، ويُوقَّع العقد أمام موثق.",
      ),
      L(
        "Les conditions d'éligibilité citées dans l'article doivent être confirmées par la SIAF avant toute démarche.",
        "The eligibility conditions quoted in the article must be confirmed by SIAF before applying.",
        "يجب أن تؤكد SIAF شروط الأهلية الواردة في المقال قبل القيام بأي إجراء.",
      ),
    ],
    source: SOURCES.nation2022,
  },
  {
    slug: "decret-organisation-siaf-2019",
    date: "2019-01-21",
    category: "institutionnel",
    title: L(
      "Publication du décret d'organisation de la SIAF",
      "SIAF organisation decree published",
      "نشر مرسوم تنظيم SIAF",
    ),
    excerpt: L(
      "Le décret n°2019-010 fixe l'organisation et le fonctionnement de la SIAF : conseil d'administration, direction générale et quatre directions.",
      "Decree No. 2019-010 sets out SIAF's organisation: board of directors, general management and four directorates.",
      "يحدد المرسوم رقم 2019-010 تنظيم SIAF وسيرها: مجلس الإدارة والإدارة العامة وأربع مديريات.",
    ),
    body: [
      L(
        "Publié au Journal officiel, le décret n°2019-010/PR/MDMHUEL précise les missions de la SIAF, la composition de son conseil d'administration (neuf membres), le rôle du directeur général et l'organisation en quatre directions : administrative et financière, gestion du patrimoine, aménagement foncier, production.",
        "Published in the Official Journal, Decree No. 2019-010/PR/MDMHUEL sets out SIAF's missions, its nine-member board, the role of the Director General and four directorates: administration and finance, asset management, land development, production.",
        "يحدد المرسوم رقم 2019-010/PR/MDMHUEL المنشور في الجريدة الرسمية مهام SIAF، وتركيبة مجلس إدارتها (تسعة أعضاء)، ودور المدير العام، والتنظيم في أربع مديريات: الإدارية والمالية، وتسيير الممتلكات، وتهيئة الأراضي، والإنتاج.",
      ),
    ],
    source: SOURCES.decret2019,
  },
  {
    slug: "creation-de-la-siaf-2018",
    date: "2018-06-25",
    category: "institutionnel",
    title: L("La SID devient la SIAF", "SID becomes SIAF", "SID تصبح SIAF"),
    excerpt: L(
      "La loi n°8/AN/18 crée la Société Immobilière et d'Aménagement Foncier, qui remplace la Société Immobilière de Djibouti.",
      "Law No. 8/AN/18 creates the Société Immobilière et d'Aménagement Foncier, replacing the Société Immobilière de Djibouti.",
      "يُحدث القانون رقم 8/AN/18 الشركة العقارية وتهيئة الأراضي، التي تحل محل الشركة العقارية لجيبوتي.",
    ),
    body: [
      L(
        "Établissement public à caractère industriel et commercial, doté de la personnalité morale et de l'autonomie financière, la SIAF reçoit une vocation d'aménageur et de lotisseur public affirmée.",
        "A public industrial and commercial institution with legal personality and financial autonomy, SIAF is given a clear mandate as public land developer.",
        "SIAF مؤسسة عمومية ذات طابع صناعي وتجاري، تتمتع بالشخصية المعنوية والاستقلال المالي، وتضطلع بدور واضح كمهيئ ومجزّئ عمومي للأراضي.",
      ),
    ],
    source: SOURCES.nation2023,
  },
];

export const getNews = (slug: string) => news.find((n) => n.slug === slug);
