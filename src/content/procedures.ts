import { L } from "@/lib/i18n";
import type { Procedure } from "./types";

/**
 * ⚠️ PARCOURS INDICATIF — aucune source officielle ne décrit la procédure complète.
 * La structure des étapes ci-dessous est une hypothèse de travail à valider par les services
 * commercial et juridique de la SIAF. Pièces, délais et coûts : à remplir (null).
 */
export const procedures: Procedure[] = [
  {
    id: "parcelle",
    title: L("Acquérir une parcelle", "Acquire a plot", "اقتناء قطعة أرض"),
    intro: L(
      "Les grandes étapes, de la demande au titre foncier.",
      "The main steps, from application to land title.",
      "المراحل الكبرى، من الطلب إلى الرسم العقاري.",
    ),
    steps: [
      {
        title: L(
          "S'informer et déposer la demande",
          "Get informed and apply",
          "الاستعلام وتقديم الطلب",
        ),
        actor: L("SIAF — service commercial", "SIAF — sales department", "SIAF — المصلحة التجارية"),
        description: L(
          "Consulter les lotissements ouverts, puis déposer un dossier de demande.",
          "Review open subdivisions, then submit an application file.",
          "الاطلاع على التجزئات المفتوحة، ثم إيداع ملف الطلب.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Instruction du dossier", "Application review", "دراسة الملف"),
        actor: L("SIAF", "SIAF", "SIAF"),
        description: L(
          "Vérification de l'éligibilité et de la complétude du dossier.",
          "Eligibility and completeness check.",
          "التحقق من الأهلية واكتمال الملف.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Attribution de la parcelle", "Plot allocation", "تخصيص القطعة"),
        actor: L("SIAF", "SIAF", "SIAF"),
        description: L(
          "Notification de la parcelle attribuée et des conditions de vente.",
          "Notice of the allocated plot and sale conditions.",
          "إشعار بالقطعة المخصصة وشروط البيع.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Paiement", "Payment", "الدفع"),
        actor: L("SIAF — recouvrement", "SIAF — collections", "SIAF — مصلحة التحصيل"),
        description: L(
          "Règlement selon les modalités officielles communiquées par la SIAF.",
          "Payment according to the official terms provided by SIAF.",
          "الأداء وفق الكيفيات الرسمية التي تبلغها SIAF.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Acte notarié", "Notarial deed", "العقد التوثيقي"),
        actor: L("Notaire", "Notary", "الموثق"),
        description: L(
          "Signature de l'acte de vente devant notaire.",
          "Signature of the deed of sale before a notary.",
          "توقيع عقد البيع أمام الموثق.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Titre foncier", "Land title", "الرسم العقاري"),
        actor: L("Conservation foncière", "Land Registry", "المحافظة العقارية"),
        description: L(
          "Immatriculation du bien et délivrance du titre foncier.",
          "Registration of the property and issuance of the land title.",
          "تحفيظ العقار وتسليم الرسم العقاري.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
    ],
  },
  {
    id: "logement",
    title: L("Acquérir un logement", "Acquire a home", "اقتناء مسكن"),
    intro: L(
      "Achat ou location-vente : les étapes communes.",
      "Purchase or rent-to-own: the common steps.",
      "الشراء أو الإيجار المفضي إلى التملك: المراحل المشتركة.",
    ),
    steps: [
      {
        title: L("Choisir un programme", "Choose a programme", "اختيار برنامج"),
        actor: L("SIAF — service commercial", "SIAF — sales department", "SIAF — المصلحة التجارية"),
        description: L(
          "Consulter les programmes de logements ouverts et leurs conditions.",
          "Review open housing programmes and their conditions.",
          "الاطلاع على برامج السكن المفتوحة وشروطها.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Déposer la demande", "Apply", "تقديم الطلب"),
        actor: L("SIAF", "SIAF", "SIAF"),
        description: L(
          "Constituer et déposer le dossier de demande.",
          "Prepare and submit the application file.",
          "إعداد ملف الطلب وإيداعه.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Instruction et attribution", "Review and allocation", "الدراسة والتخصيص"),
        actor: L("SIAF", "SIAF", "SIAF"),
        description: L(
          "Examen de l'éligibilité, puis attribution du logement.",
          "Eligibility review, then allocation of the home.",
          "دراسة الأهلية، ثم تخصيص المسكن.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Contrat devant notaire", "Contract before a notary", "العقد أمام الموثق"),
        actor: L("Notaire", "Notary", "الموثق"),
        description: L(
          "Signature du contrat de vente ou de location-vente devant notaire.",
          "Signature of the sale or rent-to-own contract before a notary.",
          "توقيع عقد البيع أو الإيجار المفضي إلى التملك أمام الموثق.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
      {
        title: L("Remise des clés", "Key handover", "تسليم المفاتيح"),
        actor: L("SIAF", "SIAF", "SIAF"),
        description: L(
          "Entrée dans le logement et, pour la location-vente, début des redevances mensuelles.",
          "Move-in and, for rent-to-own, start of monthly payments.",
          "الاستقرار في المسكن، وبالنسبة للإيجار المفضي إلى التملك، بدء الأداءات الشهرية.",
        ),
        documents: null,
        delay: null,
        cost: null,
      },
    ],
  },
];

/** Conditions citées par la presse (La Nation, 25/08/2022) — NON OFFICIELLES, à valider. */
export const pressConditions = [
  L("Nationalité djiboutienne", "Djiboutian nationality", "الجنسية الجيبوتية"),
  L("Âge supérieur à 25 ans", "Aged over 25", "السن أكثر من 25 سنة"),
  L("Résider à Djibouti", "Living in Djibouti", "الإقامة في جيبوتي"),
  L(
    "Ne pas détenir de titre foncier ou provisoire",
    "Not holding a land title or provisional title",
    "عدم امتلاك رسم عقاري أو سند مؤقت",
  ),
  L(
    "Revenu minimum de 100 000 FDJ (logement social)",
    "Minimum income of 100,000 DJF (social housing)",
    "دخل أدنى قدره 100000 فرنك جيبوتي (السكن الاجتماعي)",
  ),
  L(
    "Ménage d'au moins 4 ou 5 personnes (logement social)",
    "Household of at least 4 or 5 people (social housing)",
    "أسرة من 4 أو 5 أفراد على الأقل (السكن الاجتماعي)",
  ),
];
