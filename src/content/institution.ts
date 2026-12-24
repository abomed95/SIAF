import { L, type Localized } from "@/lib/i18n";

/** Gouvernance — décret n°2019-010/PR/MDMHUEL (art. 5 à 29). Aucun nom de personne publié. */
export const board: Localized[] = [
  L(
    "Un représentant de la Présidence de la République",
    "A representative of the Presidency",
    "ممثل عن رئاسة الجمهورية",
  ),
  L(
    "Un représentant de la Primature",
    "A representative of the Prime Minister's Office",
    "ممثل عن الوزارة الأولى",
  ),
  L(
    "Un représentant du ministère de tutelle",
    "A representative of the supervising ministry",
    "ممثل عن الوزارة الوصية",
  ),
  L(
    "Un représentant du ministère de l'Économie et des Finances",
    "A representative of the Ministry of Economy and Finance",
    "ممثل عن وزارة الاقتصاد والمالية",
  ),
  L(
    "Un représentant du ministère du Budget",
    "A representative of the Ministry of Budget",
    "ممثل عن وزارة الميزانية",
  ),
  L(
    "Le directeur général d'Électricité de Djibouti (EDD)",
    "The Director General of Électricité de Djibouti (EDD)",
    "المدير العام لشركة كهرباء جيبوتي (EDD)",
  ),
  L(
    "Le directeur général de l'ONEAD (eau et assainissement)",
    "The Director General of ONEAD (water and sanitation)",
    "المدير العام لـONEAD (الماء والتطهير)",
  ),
  L("Le directeur général de l'ARULOS", "The Director General of ARULOS", "المدير العام لـARULOS"),
  L(
    "Le directeur de l'Aménagement du territoire, de l'Urbanisme et de l'Habitat",
    "The Director of Regional Planning, Urban Planning and Housing",
    "مدير إعداد التراب والتعمير والإسكان",
  ),
];

export const directorates: { name: Localized; services: Localized }[] = [
  {
    name: L(
      "Direction administrative et financière",
      "Administration and Finance",
      "المديرية الإدارية والمالية",
    ),
    services: L(
      "Ressources humaines · Achats · Recouvrements",
      "Human resources · Procurement · Collections",
      "الموارد البشرية · المشتريات · التحصيل",
    ),
  },
  {
    name: L("Direction de la gestion du patrimoine", "Asset Management", "مديرية تسيير الممتلكات"),
    services: L(
      "Patrimoine · Juridique · Commercial",
      "Assets · Legal · Sales",
      "الممتلكات · الشؤون القانونية · التجارية",
    ),
  },
  {
    name: L("Direction de l'aménagement foncier", "Land Development", "مديرية تهيئة الأراضي"),
    services: L(
      "Études · Exécution (maîtrise d'ouvrage déléguée)",
      "Studies · Execution (delegated project management)",
      "الدراسات · التنفيذ (صاحب المشروع المنتدب)",
    ),
  },
  {
    name: L("Direction de la production", "Production", "مديرية الإنتاج"),
    services: L(
      "Béton prêt à l'emploi · Concassage · Produits semi-finis",
      "Ready-mix concrete · Crushing · Semi-finished products",
      "الخرسانة الجاهزة · التكسير · المنتجات نصف المصنعة",
    ),
  },
];

export const missions: Localized[] = [
  L(
    "Mettre en œuvre la politique du gouvernement en matière d'aménagement foncier pour la construction de logements.",
    "Implement government land development policy for housing construction.",
    "تنفيذ سياسة الحكومة في مجال تهيئة الأراضي لبناء المساكن.",
  ),
  L(
    "Acquérir des terrains, les lotir, les équiper et les mettre à disposition des promoteurs publics et privés.",
    "Acquire, subdivide and service land and make it available to public and private developers.",
    "اقتناء الأراضي وتجزئتها وتجهيزها ووضعها رهن إشارة المرقين العموميين والخواص.",
  ),
  L(
    "Produire des logements de moyen et haut standing.",
    "Produce mid-range and high-end housing.",
    "إنتاج مساكن من المستوى المتوسط والراقي.",
  ),
  L(
    "Produire et commercialiser des matériaux de construction.",
    "Produce and sell building materials.",
    "إنتاج مواد البناء وتسويقها.",
  ),
  L(
    "Assurer la maîtrise d'ouvrage déléguée d'aménagement foncier pour des institutions publiques.",
    "Act as delegated project manager for public institutions' land development.",
    "الاضطلاع بدور صاحب المشروع المنتدب في تهيئة الأراضي لفائدة المؤسسات العمومية.",
  ),
  L(
    "Pratiquer la location-attribution au profit des bénéficiaires de logements sociaux.",
    "Operate rent-to-own schemes for social housing beneficiaries.",
    "ممارسة الإيجار المفضي إلى التملك لفائدة المستفيدين من السكن الاجتماعي.",
  ),
];

export const timeline: { year: string; text: Localized }[] = [
  {
    year: "1956",
    text: L(
      "Création de la Société Immobilière de Djibouti (SID).",
      "Société Immobilière de Djibouti (SID) is founded.",
      "تأسيس الشركة العقارية لجيبوتي (SID).",
    ),
  },
  {
    year: "1956 → 2018",
    text: L(
      "Plus de 6 000 ménages accèdent à la propriété grâce à la SID.",
      "Over 6,000 households become homeowners through SID.",
      "أكثر من 6000 أسرة تصل إلى الملكية بفضل SID.",
    ),
  },
  {
    year: "2018",
    text: L(
      "La loi n°8/AN/18 crée la SIAF, qui remplace la SID et se recentre sur l'aménagement foncier.",
      "Law No. 8/AN/18 creates SIAF, replacing SID with a focus on land development.",
      "القانون رقم 8/AN/18 يُحدث SIAF التي تحل محل SID وتركز على تهيئة الأراضي.",
    ),
  },
  {
    year: "2019",
    text: L(
      "Le décret n°2019-010 fixe son organisation et son fonctionnement.",
      "Decree No. 2019-010 sets out its organisation and operation.",
      "المرسوم رقم 2019-010 يحدد تنظيمها وسيرها.",
    ),
  },
  {
    year: "2023",
    text: L(
      "Présentation publique du projet de Nagad (100 ha) et de la Corniche du Héron (70 ha, à l'étude).",
      "Public presentation of the Nagad project (100 ha) and the Corniche du Héron (70 ha, under study).",
      "تقديم مشروع نقد (100 هكتار) وكورنيش الهيرون (70 هكتارًا، قيد الدراسة) للعموم.",
    ),
  },
  {
    year: "2024",
    text: L(
      "Près de 40 ha attribués à la SIAF pour l'extension de Nagad (arrêté n°2024-085/PR/MB).",
      "Nearly 40 ha allocated to SIAF for the Nagad extension (Order No. 2024-085/PR/MB).",
      "تخصيص قرابة 40 هكتارًا لـSIAF لتوسعة نقد (القرار رقم 2024-085/PR/MB).",
    ),
  },
];
