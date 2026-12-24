import { L } from "@/lib/i18n";
import { SOURCES } from "./site";
import type { Project, ProjectStatus, ProjectType } from "./types";

export const projects: Project[] = [
  {
    slug: "nagad",
    type: "parcelles",
    name: L(
      "Nouvelle Cité Résidentielle de Nagad",
      "Nagad New Residential City",
      "مدينة نقد السكنية الجديدة",
    ),
    zone: L("Balbala Sud", "Balbala South", "بلبلا الجنوبية"),
    status: "a-confirmer",
    summary: L(
      "Un lotissement de 100 ha à Balbala Sud : 1 391 parcelles individuelles, de l'habitat collectif, des commerces et tous les équipements de proximité.",
      "A 100-hectare subdivision in Balbala South: 1,391 individual plots, multi-unit housing, retail and local amenities.",
      "تجزئة بمساحة 100 هكتار في بلبلا الجنوبية: 1391 قطعة فردية، وسكن جماعي، ومحلات تجارية، وجميع المرافق.",
    ),
    description: [
      L(
        "Le lotissement de Nagad couvre 100 ha dans la commune de Balbala, en zone sud-est, à environ 9 km du centre de Djibouti. Une voie de 28 m prévue au Schéma directeur d'aménagement urbain le sépare de l'université de Balbala.",
        "The Nagad subdivision covers 100 hectares in the Balbala municipality, south-east zone, about 9 km from central Djibouti. A planned 28 m road separates it from Balbala university.",
        "تمتد تجزئة نقد على 100 هكتار في بلدية بلبلا، في المنطقة الجنوبية الشرقية، على بعد نحو 9 كم من وسط جيبوتي. ويفصلها عن جامعة بلبلا طريق بعرض 28 مترًا مبرمج في المخطط التوجيهي للتهيئة العمرانية.",
      ),
      L(
        "À terme, la cité doit accueillir plus de 3 628 ménages, soit près de 18 000 habitants, et former un pôle résidentiel, économique et culturel aux abords de Djibouti-ville.",
        "Once complete, the city is planned to house over 3,628 households — about 18,000 residents — as a residential, economic and cultural hub on the edge of Djibouti City.",
        "ومن المنتظر أن تستقبل المدينة مستقبلًا أكثر من 3628 أسرة، أي نحو 18000 نسمة، لتشكّل قطبًا سكنيًا واقتصاديًا وثقافيًا على مشارف مدينة جيبوتي.",
      ),
    ],
    facts: [
      {
        label: L("Surface totale", "Total area", "المساحة الإجمالية"),
        value: L("100 ha", "100 ha", "100 هكتار"),
      },
      {
        label: L("Parcelles individuelles", "Individual plots", "القطع الفردية"),
        value: L(
          "1 391 lots de 200 à 500 m²",
          "1,391 lots of 200–500 m²",
          "1391 قطعة من 200 إلى 500 م²",
        ),
      },
      {
        label: L("Habitat collectif", "Multi-unit housing", "السكن الجماعي"),
        value: L(
          "11 parcelles, 35 677 m², 790+ ménages",
          "11 plots, 35,677 m², 790+ households",
          "11 قطعة، 35677 م²، أكثر من 790 أسرة",
        ),
      },
      {
        label: L("Parcelles commerciales", "Commercial plots", "القطع التجارية"),
        value: L(
          "28 parcelles, 162 000+ m²",
          "28 plots, 162,000+ m²",
          "28 قطعة، أكثر من 162000 م²",
        ),
      },
      {
        label: L("Distance du centre", "Distance from centre", "المسافة عن الوسط"),
        value: L("≈ 9 km", "≈ 9 km", "≈ 9 كم"),
      },
      {
        label: L("Extension (2024)", "Extension (2024)", "التوسعة (2024)"),
        value: L(
          "≈ 39,52 ha attribués à la SIAF (arrêté n°2024-085/PR/MB)",
          "≈ 39.52 ha allocated to SIAF (Order No. 2024-085/PR/MB)",
          "≈ 39,52 هكتارًا مخصصة لـSIAF (القرار رقم 2024-085/PR/MB)",
        ),
      },
      { label: L("Prix", "Price", "السعر"), value: null },
      { label: L("Lots disponibles", "Lots available", "القطع المتاحة"), value: null },
      { label: L("Calendrier", "Timeline", "الجدول الزمني"), value: null },
    ],
    equipments: [
      L("5 mosquées", "5 mosques", "5 مساجد"),
      L("2 écoles et 1 lycée", "2 schools and 1 high school", "مدرستان وثانوية واحدة"),
      L("2 marchés", "2 markets", "سوقان"),
      L("1 centre de santé", "1 health centre", "مركز صحي واحد"),
      L("1 station de transport", "1 transport station", "محطة نقل واحدة"),
      L("2 postes de police", "2 police stations", "مركزا شرطة"),
      L(
        "1 centre communautaire et 1 maison des jeunes",
        "1 community centre and 1 youth centre",
        "مركز مجتمعي ودار للشباب",
      ),
      L("1 terrain de sport", "1 sports ground", "ملعب رياضي واحد"),
      L(
        "16 espaces verts (14 000+ m²)",
        "16 green spaces (14,000+ m²)",
        "16 مساحة خضراء (أكثر من 14000 م²)",
      ),
      L("Agences bancaires", "Bank branches", "فروع بنكية"),
    ],
    // Position indicative calée sur le libellé « Nagad » d'OpenStreetMap — coordonnées officielles à fournir.
    coords: [43.133, 11.52],
    coordsApprox: true,
    galleryCount: 3,
    hasMasterPlan: true,
    documents: null,
    illustration: "salt",
    sources: [SOURCES.nation2023, SOURCES.arrete2024],
  },
  {
    slug: "corniche-du-heron",
    type: "mixte",
    name: L("La Corniche du Héron", "La Corniche du Héron", "كورنيش الهيرون"),
    zone: L("Le Héron, centre-ville", "Le Héron, city centre", "الهيرون، وسط المدينة"),
    status: "en-etude",
    summary: L(
      "Un projet d'aménagement côtier de 70 ha à l'extrémité est de la presqu'île du Héron : port de plaisance, pôle touristique et habitat très haut standing.",
      "A 70-hectare waterfront development at the eastern tip of the Héron peninsula: marina, tourism hub and premium housing.",
      "مشروع تهيئة ساحلية بمساحة 70 هكتارًا في الطرف الشرقي لشبه جزيرة الهيرون: مرسى لليخوت، وقطب سياحي، وسكن راقٍ جدًا.",
    ),
    description: [
      L(
        "La zone, l'une des dernières extensions côtières de la capitale, se situe en plein centre-ville, dans le quartier qui accueille la plupart des ambassades, des hôtels et des organisations internationales. Aucun plan de lotissement ne la couvre encore, ce qui laisse une grande liberté de conception.",
        "One of the capital's last coastal extensions, the site lies in the city centre, in the district home to most embassies, hotels and international organisations. No subdivision plan covers it yet, leaving broad design freedom.",
        "تُعدّ المنطقة من آخر الامتدادات الساحلية للعاصمة، وتقع في قلب المدينة، في الحي الذي يضم معظم السفارات والفنادق والمنظمات الدولية. ولا يغطيها أي مخطط تجزئة بعد، مما يتيح حرية واسعة في التصميم.",
      ),
      L(
        "Les études portent sur trois axes : un pôle portuaire (port de plaisance), un pôle touristique (parc aquatique) et une zone d'habitation de très haut standing. Statut publié en 2023 : projet à l'étude.",
        "Studies cover three components: a port hub (marina), a tourism hub (water park) and a premium residential area. Status published in 2023: under study.",
        "تتمحور الدراسات حول ثلاثة محاور: قطب مينائي (مرسى لليخوت)، وقطب سياحي (حديقة مائية)، ومنطقة سكنية راقية جدًا. الوضع المنشور في 2023: مشروع قيد الدراسة.",
      ),
    ],
    facts: [
      { label: L("Surface", "Area", "المساحة"), value: L("70 ha", "70 ha", "70 هكتار") },
      {
        label: L("Programme", "Programme", "البرنامج"),
        value: L(
          "Port de plaisance · pôle touristique · habitat très haut standing",
          "Marina · tourism hub · premium housing",
          "مرسى لليخوت · قطب سياحي · سكن راقٍ جدًا",
        ),
      },
      { label: L("Statut actuel", "Current status", "الوضع الحالي"), value: null },
      { label: L("Calendrier", "Timeline", "الجدول الزمني"), value: null },
      { label: L("Partenaires", "Partners", "الشركاء"), value: null },
    ],
    equipments: null,
    coords: [43.158, 11.598],
    coordsApprox: true,
    galleryCount: 2,
    hasMasterPlan: true,
    documents: null,
    illustration: "gulf",
    sources: [SOURCES.nation2023],
  },
  {
    slug: "programme-logements",
    type: "logements",
    name: null,
    zone: null,
    status: "a-confirmer",
    summary: null,
    description: null,
    facts: [
      { label: L("Typologies", "Unit types", "أنواع المساكن"), value: null },
      { label: L("Nombre de logements", "Number of units", "عدد المساكن"), value: null },
      { label: L("Mode d'acquisition", "Purchase scheme", "صيغة الاقتناء"), value: null },
      { label: L("Prix", "Price", "السعر"), value: null },
      { label: L("Livraison", "Delivery", "التسليم"), value: null },
    ],
    equipments: null,
    coords: null,
    coordsApprox: false,
    galleryCount: 3,
    hasMasterPlan: true,
    documents: null,
    illustration: "city",
    sources: [],
  },
  {
    slug: "lotissement-a-venir",
    type: "parcelles",
    name: null,
    zone: null,
    status: "a-confirmer",
    summary: null,
    description: null,
    facts: [
      { label: L("Surface", "Area", "المساحة"), value: null },
      { label: L("Nombre de parcelles", "Number of plots", "عدد القطع"), value: null },
      { label: L("Prix au m²", "Price per m²", "السعر للمتر المربع"), value: null },
      { label: L("Ouverture des demandes", "Applications open", "فتح باب الطلبات"), value: null },
    ],
    equipments: null,
    coords: null,
    coordsApprox: false,
    galleryCount: 2,
    hasMasterPlan: true,
    documents: null,
    illustration: "salt",
    sources: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectsByType = (type: ProjectType) =>
  projects.filter((p) => p.type === type || (p.type === "mixte" && type !== "logements"));

export const STATUSES: ProjectStatus[] = [
  "disponible",
  "bientot",
  "en-etude",
  "livre",
  "a-confirmer",
];
export const TYPES: ProjectType[] = ["parcelles", "logements", "mixte"];
