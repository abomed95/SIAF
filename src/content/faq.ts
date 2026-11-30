import { L } from "@/lib/i18n";
import type { FaqItem } from "./types";

export const faq: FaqItem[] = [
  {
    id: "quest-ce-que-la-siaf",
    category: "siaf",
    q: L("Qu'est-ce que la SIAF ?", "What is SIAF?", "ما هي SIAF؟"),
    a: L(
      "La Société Immobilière et d'Aménagement Foncier est un établissement public djiboutien créé en 2018. Elle succède à la Société Immobilière de Djibouti (SID), active depuis 1956. Elle acquiert des terrains, les lotit, les viabilise et les met à disposition des particuliers et des promoteurs ; elle produit aussi des logements et des matériaux de construction.",
      "The Société Immobilière et d'Aménagement Foncier is a Djiboutian public institution created in 2018. It succeeds the Société Immobilière de Djibouti (SID), active since 1956. It acquires, subdivides and services land for individuals and developers, and also produces housing and building materials.",
      "الشركة العقارية وتهيئة الأراضي مؤسسة عمومية جيبوتية أُنشئت سنة 2018، وخلفت الشركة العقارية لجيبوتي (SID) الناشطة منذ 1956. تقتني الأراضي وتجزئها وتهيئها وتضعها رهن إشارة الأفراد والمرقين، كما تنتج مساكن ومواد بناء.",
    ),
  },
  {
    id: "siaf-arulos",
    category: "siaf",
    q: L(
      "Quelle différence entre la SIAF et l'ARULOS ?",
      "What is the difference between SIAF and ARULOS?",
      "ما الفرق بين SIAF و ARULOS؟",
    ),
    a: L(
      "L'ARULOS (Agence de Réhabilitation Urbaine et du Logement Social) est chargée du logement social et de la réhabilitation urbaine. La SIAF est l'aménageur foncier public : elle produit des parcelles viabilisées et des logements de moyen et haut standing. Le directeur général de l'ARULOS siège au conseil d'administration de la SIAF.",
      "ARULOS (Urban Rehabilitation and Social Housing Agency) handles social housing and urban renewal. SIAF is the public land developer: it produces serviced plots and mid-range to high-end housing. The ARULOS Director General sits on SIAF's board.",
      "تتولى ARULOS (وكالة إعادة التأهيل الحضري والسكن الاجتماعي) السكن الاجتماعي وإعادة التأهيل الحضري. أما SIAF فهي المهيئ العمومي للأراضي: تنتج قطعًا مهيأة ومساكن من المستوى المتوسط والراقي. ويُعدّ المدير العام لـARULOS عضوًا في مجلس إدارة SIAF.",
    ),
  },
  {
    id: "comment-acquerir-parcelle",
    category: "acquisition",
    q: L("Comment acquérir une parcelle ?", "How do I acquire a plot?", "كيف أقتني قطعة أرض؟"),
    a: null,
    link: {
      href: "/procedures",
      label: L(
        "Voir le parcours d'acquisition",
        "See the acquisition steps",
        "الاطلاع على مسار الاقتناء",
      ),
    },
  },
  {
    id: "eligibilite",
    category: "acquisition",
    q: L("Qui peut déposer une demande ?", "Who can apply?", "من يحق له تقديم طلب؟"),
    a: null,
  },
  {
    id: "location-vente",
    category: "acquisition",
    q: L(
      "Qu'est-ce que la location-vente ?",
      "What is rent-to-own?",
      "ما هو الإيجار المفضي إلى التملك؟",
    ),
    a: L(
      "C'est un mode d'acquisition progressive : l'occupant verse une redevance mensuelle qui comprend une part de loyer et une part du prix d'achat, puis devient propriétaire au terme du contrat. La loi n°8/AN/18 (article 10) habilite la SIAF à la pratiquer pour les bénéficiaires de logements sociaux.",
      "It is a gradual purchase scheme: the occupant pays a monthly fee combining rent and part of the purchase price, and becomes the owner at the end of the contract. Law No. 8/AN/18 (Article 10) authorises SIAF to offer it to social housing beneficiaries.",
      "هي صيغة اقتناء تدريجي: يدفع الشاغل إتاوة شهرية تشمل جزءًا من الإيجار وجزءًا من ثمن الشراء، ثم يصبح مالكًا عند انتهاء العقد. ويخول القانون رقم 8/AN/18 (المادة 10) لـSIAF ممارستها لفائدة المستفيدين من السكن الاجتماعي.",
    ),
    toValidate: true,
  },
  {
    id: "prix",
    category: "paiement",
    q: L("Quels sont les prix ?", "What are the prices?", "ما هي الأسعار؟"),
    a: null,
  },
  {
    id: "paiement-en-ligne",
    category: "paiement",
    q: L("Puis-je payer en ligne ?", "Can I pay online?", "هل يمكنني الدفع عبر الإنترنت؟"),
    a: L(
      "Non. Aucun paiement n'est demandé sur ce site. Les modalités de paiement sont communiquées uniquement par les services de la SIAF.",
      "No. No payment is requested on this website. Payment terms are provided only by SIAF's offices.",
      "لا. لا يُطلب أي دفع عبر هذا الموقع. وتُبلَّغ طرق الدفع حصريًا من طرف مصالح SIAF.",
    ),
  },
  {
    id: "titre-foncier",
    category: "acquisition",
    q: L(
      "Comment obtenir mon titre foncier ?",
      "How do I obtain my land title?",
      "كيف أحصل على الرسم العقاري؟",
    ),
    a: null,
  },
  {
    id: "arnaques",
    category: "securite",
    q: L(
      "Comment éviter les arnaques aux parcelles ?",
      "How can I avoid plot scams?",
      "كيف أتجنب عمليات الاحتيال المتعلقة بالقطع الأرضية؟",
    ),
    a: L(
      "Ne traitez qu'avec les canaux officiels de la SIAF indiqués sur la page Contact. Ce site ne demande jamais de paiement. En cas de doute sur une offre ou un intermédiaire, contactez directement la SIAF avant tout versement.",
      "Only deal with the official SIAF channels listed on the Contact page. This website never asks for payment. If in doubt about an offer or an intermediary, contact SIAF directly before paying anything.",
      "لا تتعامل إلا مع القنوات الرسمية لـSIAF المذكورة في صفحة الاتصال. هذا الموقع لا يطلب أي دفع أبدًا. وفي حال الشك في عرض أو وسيط، اتصل مباشرة بـSIAF قبل أي دفع.",
    ),
  },
];
