export const CLINIC_INFO = {
  name: "Dr. Oswal's Orthodontic & Multispeciality Dental Care",
  shortName: "Dr. Oswal's Dental Care",
  wordmarkMain: "Dr. Oswal's",
  wordmarkSub: "ORTHODONTICS & DENTAL CARE · WAKAD",
  locationTag: "WAKAD, PUNE",
  addressLine1: "Shop No. 1, Western Avenue, Western High St",
  addressLine2: "Opposite Phoenix Mall of the Millennium, Shankar Kalat Nagar",
  cityStatePin: "Wakad, Pune, Maharashtra 411057",
  fullAddress:
    "Shop No. 1, Western Avenue, Western High St, Opposite Phoenix Mall of the Millennium, Shankar Kalat Nagar, Wakad, Pune, Maharashtra 411057",
  phoneDisplay: "+91 77218 11155",
  phoneHref: "tel:+917721811155",
  whatsappRaw: "917721811155",
  email: "drshrenikoswal@gmail.com",
  emailHref: "mailto:drshrenikoswal@gmail.com",
  hoursDisplay: "Mon–Sat: 11 AM–2 PM & 5 PM–8 PM",
  hoursMorning: "11:00 AM – 2:00 PM",
  hoursEvening: "5:00 PM – 8:00 PM",
  sundayNote: "Sunday Closed",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Dr.%20Oswal%27s%20Orthodontic%20and%20Multispeciality%20Dental%20Care%2C%20Western%20High%20St%2C%20Shankar%20Kalat%20Nagar%2C%20Wakad%2C%20Pune&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Dr.+Oswal%27s+Orthodontic+and+Multispeciality+Dental+Care+Western+High+St+Wakad+Pune",
  ratings: {
    googleRating: "5.0",
    googleReviews: "273+",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export const LEAD_SPECIALIST = {
  name: "Dr. Shrenik Vijay Oswal",
  monogram: "SO",
  image: "/dr-oswal-20261222-182041.jpg",
  role: "Lead Specialist & Orthodontist",
  qualification:
    "MDS (Orthodontics & Dentofacial Orthopaedics), PGIMER Chandigarh",
  shortQualification: "MDS, PGIMER Chandigarh",
  rankHighlight: "All India Rank 1 — PGI MDS Entrance Examination",
  hospitalRole:
    "Honorary Consultant Orthodontist — Aditya Birla Memorial Hospital, Pune",
  cleftEmpanelment: "Empaneled with the ABMSS Cleft Foundation",
  bio: "Dr. Shrenik Vijay Oswal leads orthodontic and dentofacial care in Wakad after completing his MDS at PGIMER, Chandigarh, where he secured All India Rank 1 in the entrance examination and graduated as First Order Medallist. His clinical focus spans routine teen and adult braces, clear aligners, early jaw growth guidance, complex cleft orthodontics, and rescuing complicated mid-treatment cases with transparent, step-by-step communication.",
  credentialsTable: [
    {
      label: "Education",
      value:
        "MDS (Orthodontics & Dentofacial Orthopaedics), PGIMER Chandigarh",
    },
    {
      label: "Honours & Rank",
      value:
        "All India Rank 1 (PGI MDS Entrance) · First Order Medallist (PGIMER) · Best Graduating Student (2013)",
    },
    {
      label: "Hospital & Foundation Affiliations",
      value:
        "Honorary Consultant Orthodontist, Aditya Birla Memorial Hospital, Pune · Empaneled with the ABMSS Cleft Foundation",
    },
    {
      label: "Professional Memberships",
      value:
        "Member — Indian Dental Association (IDA) & Indian Orthodontic Society (IOS)",
    },
    {
      label: "Multispeciality Support",
      value:
        "Supported by our Wakad clinical team for Root Canal Treatment (RCT), dental implants, preventive cleaning, wisdom tooth care, and family dentistry.",
    },
  ],
} as const;

export type TreatmentCategory =
  | "All"
  | "Orthodontics"
  | "Complex & Cleft"
  | "Family & Restorative";

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  "All",
  "Orthodontics",
  "Complex & Cleft",
  "Family & Restorative",
];

export interface TreatmentItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<TreatmentCategory, "All">;
  summary: string;
  description: string;
  whoItHelps: string;
  visitOne: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: "fixed-braces",
    index: "01",
    title: "Fixed Braces (Metal & Ceramic Orthodontics)",
    category: "Orthodontics",
    summary: "Teens & adults, bite alignment, crowding & spacing",
    description:
      "Precision bracket-and-wire orthodontics in both traditional metal and tooth-colored ceramic options, planned for stable bite correction and long-term gum health.",
    whoItHelps:
      "Teens and adults with crowding, spacing, deep bite, crossbite, or protruding teeth seeking reliable fixed control.",
    visitOne:
      "Complete bite and jaw examination, diagnostic records, clear comparison of metal vs. ceramic braces, and an honest duration estimate.",
  },
  {
    id: "clear-aligners",
    index: "02",
    title: "Clear Aligners & Discreet Orthodontics",
    category: "Orthodontics",
    summary: "Removable transparent trays planned around facial balance",
    description:
      "Custom removable transparent trays sequenced to guide teeth gradually without visible brackets—making brushing, meals, and work meetings straightforward.",
    whoItHelps:
      "Working professionals, college students, and adults who prefer discreet, removable orthodontic care.",
    visitOne:
      "Arch evaluation and candid specialist guidance on whether aligners or fixed braces will achieve a more predictable bite.",
  },
  {
    id: "kids-early-ortho",
    index: "03",
    title: "Kids Early Orthodontics & Growth Modulation",
    category: "Orthodontics",
    summary: "Functional appliances & early jaw guidance",
    description:
      "Timely interceptive orthodontics that guides developing jawbones and creates space for erupting permanent teeth before crowding worsens.",
    whoItHelps:
      "Children ages 6 to 12 with narrow arches, early crossbites, mouth-breathing habits, or jaw size discrepancies.",
    visitOne:
      "Gentle growth assessment, habit review, and clear advice on whether to begin interceptive care now or monitor every six months.",
  },
  {
    id: "cleft-ortho",
    index: "04",
    title: "Cleft Lip & Palate Orthodontics",
    category: "Complex & Cleft",
    summary: "Specialized cleft care (ABMSS Cleft Foundation empaneled)",
    description:
      "Staged, compassionate orthodontic care coordinated across childhood and adolescence by a specialist empaneled with the ABMSS Cleft Foundation.",
    whoItHelps:
      "Children and young adults with cleft lip and palate requiring arch expansion, alveolar bone-graft timing, or coordinated jaw alignment.",
    visitOne:
      "Unrushed review of surgical history, dental development, and coordination with cleft surgeons and speech specialists.",
  },
  {
    id: "orthognathic-ortho",
    index: "05",
    title: "Orthognathic (Jaw) Surgery Orthodontics",
    category: "Complex & Cleft",
    summary: "Pre- & post-surgical orthodontic coordination",
    description:
      "Structured pre-surgical dental decompensation and post-surgical finishing coordinated closely with maxillofacial surgeons for severe skeletal bite imbalances.",
    whoItHelps:
      "Adults with pronounced jaw asymmetry, severe underbite, or skeletal open bite where braces alone cannot balance the jaw.",
    visitOne:
      "Skeletal and facial balance evaluation, timeline explanation across pre- and post-surgical phases, and coordination plan.",
  },
  {
    id: "mid-treatment-rescue",
    index: "06",
    title: "Mid-Treatment Corrective & Second-Opinion Care",
    category: "Complex & Cleft",
    summary: "Rescuing complicated braces cases & gum health recovery",
    description:
      "Careful diagnostic takeover for ongoing or stalled braces cases—addressing gum inflammation, root torque concerns, or transfer cases from other cities.",
    whoItHelps:
      "Patients experiencing prolonged braces timelines, severe gingivitis around brackets, or seeking an honest second opinion.",
    visitOne:
      "Comprehensive clinical and periodontal review, assessment of existing appliances, and a corrective stabilization roadmap.",
  },
  {
    id: "rct-implants",
    index: "07",
    title: "Root Canal Treatment (RCT) & Dental Implants",
    category: "Family & Restorative",
    summary: "Multispeciality restorative & painless tooth preservation",
    description:
      "Calm, adequately anesthetized root canal therapy to save infected teeth alongside structured dental implant planning for missing teeth.",
    whoItHelps:
      "Patients with persistent toothache, deep decay, fractured crowns, or missing teeth needing durable replacement.",
    visitOne:
      "Focused diagnostic X-ray, pain relief priority, and a transparent step-by-step restorative plan.",
  },
  {
    id: "preventive-wisdom",
    index: "08",
    title: "Preventive Checkups, Cleaning & Wisdom Tooth Care",
    category: "Family & Restorative",
    summary: "Routine family care & post-procedure follow-ups",
    description:
      "Ultrasonic scaling, enamel checkups, conservative fillings, and careful wisdom tooth evaluation backed by structured post-visit follow-up.",
    whoItHelps:
      "Families in Wakad seeking routine six-month hygiene, bleeding-gum management, or impacted wisdom tooth relief.",
    visitOne:
      "Thorough gum and tooth examination, gentle cleaning or targeted imaging, and clear home-care guidance.",
  },
];

export interface PlannerConcern {
  id: string;
  label: string;
  shortDesc: string;
  mappedTreatment: string;
  steps: [string, string, string];
}

export const PLANNER_CONCERNS: PlannerConcern[] = [
  {
    id: "braces",
    label: "Braces (Metal / Ceramic)",
    shortDesc: "Crowding, gaps, overbite & teen/adult alignment",
    mappedTreatment: "Fixed Braces (Metal & Ceramic Orthodontics)",
    steps: [
      "Detailed bite, jaw, and gum-health examination by Dr. Shrenik Oswal.",
      "Side-by-side comparison of metal vs. ceramic braces with realistic duration.",
      "Diagnostic records and transparent fee & visit schedule before starting.",
    ],
  },
  {
    id: "aligners",
    label: "Clear Aligners",
    shortDesc: "Removable, discreet trays for adults & professionals",
    mappedTreatment: "Clear Aligners & Discreet Orthodontics",
    steps: [
      "Candid assessment of whether clear aligners or fixed braces suit your bite best.",
      "Discussion of daily wear discipline, travel flexibility, and tray milestones.",
      "Digital/model planning timeline so you know the full sequence upfront.",
    ],
  },
  {
    id: "kids-early",
    label: "Kids Early Jaw Guidance",
    shortDesc: "Ages 6–12 · Arch space, crossbite & growth checks",
    mappedTreatment: "Kids Early Orthodontics & Growth Modulation",
    steps: [
      "Child-friendly, unhurried check of jaw growth and erupting permanent teeth.",
      "Clear guidance on whether early functional appliances help now or monitoring is better.",
      "Practical parent briefing with zero pressure to start unnecessary treatment.",
    ],
  },
  {
    id: "cleft-jaw",
    label: "Cleft / Jaw Surgery Ortho",
    shortDesc: "ABMSS cleft care & pre/post-surgical orthodontics",
    mappedTreatment: "Cleft Lip & Palate Orthodontics",
    steps: [
      "Review of prior surgical records, dental arch status, and growth stage.",
      "Structured coordination plan with cleft or maxillofacial surgical teams.",
      "Clear milestone calendar for bone-graft timing, expansion, or surgical alignment.",
    ],
  },
  {
    id: "second-opinion",
    label: "Second Opinion / Braces Rescue",
    shortDesc: "Stalled braces, gum swelling, or transfer cases",
    mappedTreatment: "Mid-Treatment Corrective & Second-Opinion Care",
    steps: [
      "Periodontal and bracket-position audit to identify why progress stalled or gums inflamed.",
      "Immediate gum-health stabilization plan before resuming tooth movement.",
      "Honest corrective roadmap with realistic completion expectations.",
    ],
  },
  {
    id: "family-rct",
    label: "Root Canal / Family Dental",
    shortDesc: "Toothache relief, implants, cleaning & wisdom teeth",
    mappedTreatment: "Root Canal Treatment (RCT) & Dental Implants",
    steps: [
      "Targeted examination and X-ray to pinpoint the cause of pain or sensitivity.",
      "Gentle local anesthesia and conservative tooth-saving options explained clearly.",
      "Post-procedure care instructions and scheduled follow-up check.",
    ],
  },
];

export const VISIT_STEPS = [
  {
    step: "01",
    title: "Detailed Diagnosis & Listening",
    detail:
      "Your consultation starts with listening to your concerns, reviewing prior records, and examining teeth, bite, and gum health carefully.",
  },
  {
    step: "02",
    title: "Honest, Step-by-Step Plan",
    detail:
      "Dr. Oswal explains appliance options, expected duration, and total investment clearly before any clinical work begins.",
  },
  {
    step: "03",
    title: "Gentle Clinical Execution",
    detail:
      "Appointment-first scheduling keeps the clinic calm, allowing unhurried, sterile, and comfortable care for children and adults.",
  },
  {
    step: "04",
    title: "Thoughtful Post-Visit Follow-Up",
    detail:
      "Clear recovery guidance after procedures and proactive check-ins so patients feel supported between visits.",
  },
];

export const CLINIC_SPECS = [
  {
    label: "Equipment",
    value: "Modern orthodontic & restorative clinical setup",
  },
  {
    label: "Scheduling",
    value: "Appointment-first flow to minimize waiting room time",
  },
  {
    label: "Accessibility",
    value: "Wheelchair-accessible seating & accessible restroom",
  },
  {
    label: "Inclusivity",
    value: "Clean, gender-neutral patient restroom",
  },
  {
    label: "Payments",
    value: "GPay, UPI & contactless NFC card payments accepted",
  },
  {
    label: "Landmark Access",
    value: "Opposite Phoenix Mall of the Millennium, Western High St, Wakad",
  },
];

export type ReviewCategory =
  | "All"
  | "Braces & Ortho"
  | "Complex Rescue"
  | "Kids & Family";

export const REVIEW_CATEGORIES: ReviewCategory[] = [
  "All",
  "Braces & Ortho",
  "Complex Rescue",
  "Kids & Family",
];

export interface PatientReviewTheme {
  id: string;
  category: Exclude<ReviewCategory, "All">;
  label: string;
  quote: string;
  focus: string;
}

export const PATIENT_REVIEWS: PatientReviewTheme[] = [
  {
    id: "clear-explanation",
    category: "Braces & Ortho",
    label: "Orthodontic Care · Google",
    quote:
      "Dr. Shrenik Oswal explains every step of the braces journey calmly before touching a single tooth. Knowing why each wire change was happening made the entire treatment stress-free.",
    focus: "Clear step-by-step explanations during braces",
  },
  {
    id: "rescue-gingivitis",
    category: "Complex Rescue",
    label: "Corrective Braces Case · Google",
    quote:
      "After struggling for months at another clinic with severe gum swelling and stalled braces, Dr. Oswal diagnosed the issue on day one, stabilized my gums first, and brought my alignment back on track.",
    focus: "Rescuing complicated braces case & gum health recovery",
  },
  {
    id: "gentle-visits",
    category: "Braces & Ortho",
    label: "Braces Treatment · Google",
    quote:
      "Every adjustment visit was punctual, gentle, and unhurried. The clinic is spotless, appointments run on time, and you never feel rushed out of the chair.",
    focus: "Gentle, comfortable orthodontic visits",
  },
  {
    id: "family-followup",
    category: "Kids & Family",
    label: "Family & Kids Care · Google",
    quote:
      "From our child's early orthodontic check to routine dental care, the team is warm and reassuring—and they even checked in after the procedure to make sure recovery was comfortable.",
    focus: "Friendly care & thorough post-procedure follow-up",
  },
];

export const FAQ_ITEMS = [
  {
    question: "How long do braces or clear aligners usually take?",
    answer:
      "Most orthodontic cases take between 12 and 24 months depending on crowding, jaw alignment, and whether bite correction is needed. At your first consultation, Dr. Shrenik Oswal reviews your bite and gives a realistic timeline before you begin.",
  },
  {
    question: "What are the clinic's split-shift hours and Sunday schedule?",
    answer:
      "We operate Monday to Saturday in two dedicated sessions: Morning Session from 11:00 AM to 2:00 PM, and Evening Session from 5:00 PM to 8:00 PM. The clinic is closed on Sundays.",
  },
  {
    question: "How do I reach the clinic near Phoenix Mall in Wakad?",
    answer:
      "We are located at Shop No. 1, Western Avenue, Western High St, directly opposite Phoenix Mall of the Millennium in Shankar Kalat Nagar, Wakad (411057). Ground-floor access and wheelchair-friendly seating are available.",
  },
  {
    question:
      "Can I visit for a cleft consultation or a second opinion on ongoing braces?",
    answer:
      "Yes. Dr. Shrenik Oswal is empaneled with the ABMSS Cleft Foundation and regularly handles cleft lip and palate orthodontics, pre-surgical jaw cases, and second-opinion corrective takeovers for stalled or complicated braces treatments.",
  },
  {
    question: "What payment methods and accessibility facilities are available?",
    answer:
      "We accept GPay, UPI, and contactless NFC card payments. The clinic features wheelchair-accessible seating, a wheelchair-accessible restroom, and a gender-neutral restroom, with appointment-first scheduling to keep visits calm.",
  },
];
