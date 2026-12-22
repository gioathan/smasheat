import {
  allergenDisclaimer,
  brand,
  dipsNote,
  footerLinks,
  marqueeItems,
  menuCta,
  nav,
  sectionCopy,
  story,
} from "./story";

export type Lang = "en" | "el";

const en = {
  brand: {
    tagline: brand.tagline,
    eyebrow: brand.eyebrow,
    heroHeadlineLines: brand.heroHeadlineLines,
    heroDescription: brand.heroDescription,
    serviceTypes: brand.serviceTypes,
  },
  story,
  sectionCopy,
  marqueeItems,
  menuCta,
  dipsNote,
  allergenDisclaimer,
  nav,
  footerExplore: footerLinks.explore,
  ui: {
    orderNow: "Order now",
    exploreMenu: "Explore the menu",
    perPerson: "Per person",
    openDays: (days: string) => `Open ${days}`,
    googleReviews: (count: number) => `Google · ${count} reviews`,
    googleRating: "Google rating",
    heroImageAlt: "Smasheat burgers and loaded fries on the table",
    backToTopAria: "Smasheat, back to top",
    primaryNav: "Primary",
    patras: "Patras",
    googleScore: "Google score",
    nightsAWeek: "Nights a week",
    houseDips: "House dips",
    photoCaptions: ["Cheezzzy, mid-bite", "Truffle fries"],
    menuCategories: "Menu categories",
    all: "All",
    soldOut: "Sold out",
    showLess: "Show less",
    showMore: (n: number) => `Show ${n} more`,
    houseMade: (n: number, name: string) => `${n} house-made ${name.toLowerCase()}`,
    close: "Close",
    googleReviewsCount: (count: number) => `${count} Google reviews`,
    onGoogle: "On Google",
    reviewUs: "Review us",
    googleReview: "Google review",
    googleReviewTranslated: (language: string) =>
      `Google review, translated from ${language}`,
    readAllReviews: "Read all reviews on Google",
    follow: (handle: string) => `Follow ${handle}`,
    followInstagram: "Follow along on Instagram",
    instagramSub: "Specials, drops and menu news",
    openPhoto: (caption: string) => `Open photo: ${caption}`,
    galleryCaptions: [
      "Cheezzzy, mid-bite",
      "The lineup",
      "Friday night on Notara",
      "Truffle fries",
      "The full spread",
    ],
    galleryAlts: [
      "Hand holding a bitten smash burger with cheddar, pickles and sauce",
      "Row of Smasheat burgers and loaded fries on branded wrapping paper",
      "Friends sharing burgers and loaded fries at a wooden table",
      "Fries covered in truffle mayo and chives next to a burger",
      "Top-down spread of burgers and loaded fries on an orange table",
    ],
    address: "Address",
    callDirect: "Call direct",
    openingHours: "Opening hours",
    holidayHours: "Holiday & special hours",
    closed: "Closed",
    getDirections: "Get directions",
    callToOrder: "Call to order",
    mapTitle: (address: string) => `Map showing Smasheat at ${address}`,
    orderDelivery: "Order delivery",
    deliveryVia: (name: string) => `${name} delivery`,
    orderOn: (name: string) => `Order on ${name}`,
    orderInApp: (name: string) => `Order in the ${name} app or website.`,
    openPlatform: (name: string) => `Open ${name}`,
    footerBlurb:
      "Hand-smashed burgers, crispy buttermilk chicken and loaded fries, right on Notara Street.",
    findUs: "Find us",
    orderDeliveryOnline: "Order delivery online",
    explore: "Explore",
    visit: "Visit",
    backToTop: "Back to top",
    footerNav: "Footer",
    today: "Today",
    orderSmasheat: "Order Smasheat",
    howDoYouWantIt: "How do you want it tonight?",
    deliveryViaTitle: (name: string) => `Delivery via ${name}`,
    orderInAppDetail: (name: string) => `Order in the ${name} app or website`,
    callForPickup: "Call for pickup",
    dineIn: "Dine in",
    openSummary: (summary: string) => `Open ${summary}`,
    call: "Call",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    mobileNav: "Mobile",
    skipToContent: "Skip to content",
    language: "Language",
    photoViewer: "Photo viewer",
    closePhotoViewer: "Close photo viewer",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    readMore: "Read more",
    readLess: "Show less",
  },
};

export type SiteContent = typeof en;

const el: SiteContent = {
  brand: {
    tagline: "Χειροποίητα smash burgers, φρέσκα κάθε μέρα στην Πάτρα",
    eyebrow: "Smash Burger Joint · Πάτρα",
    heroHeadlineLines: ["Καλώς ήρθες στον", "Smashing It", "Κόσμο."],
    heroDescription:
      "Crispy άκρες. Αφράτα ψωμάκια. Τρελές σάλτσες. Burgers φτιαγμένα με αγάπη, για τις λιγούρες σου. Μοσχάρι Black Angus, τραγανισμένο στη σχάρα, μέσα σε αφράτα ψωμάκια με κρεμώδες τσένταρ και τη δική μας Smasheat sauce. Βούτα στον κόσμο του Smasheat για περισσότερα.",
    serviceTypes: "Στον χώρο · Παραλαβή · Delivery",
  },
  story: {
    smash: {
      title: "Το Smash",
      body: "Κάθε μπιφτέκι Smasheat ξεκινά ως μπάλα από μοσχάρι Black Angus Αργεντινής, από την αποκλειστική μας συνεργασία με τη Devesa, και πατιέται λεπτό σε καυτή πλάκα. Αυτό το δυνατό πάτημα είναι όλο το μυστικό: βαθιά καραμελωμένη κρούστα, τραγανή δαντέλα στις άκρες και ζουμερό κέντρο, με λιωμένο τσένταρ από πάνω.",
      overlayLabel: "Black Angus · Devesa",
      bullets: [
        {
          label: "Ψήνεται κατόπιν παραγγελίας",
          sub: "Κάθε μπιφτέκι μπαίνει στην πλάκα μόνο αφού παραγγείλεις.",
        },
        {
          label: "Δικές μας σάλτσες",
          sub: "Η χαρακτηριστική μας Smasheat sauce, και μια καυτερή BBQ για τους τολμηρούς.",
        },
      ],
    },
    table: {
      title: "Γεννηθήκαμε ως Ghost Kitchen",
      body: "Το Smasheat ξεκίνησε ως ghost kitchen — χωρίς τραπεζάκια, χωρίς ταμπέλα στον δρόμο, μόνο μια καυτή πλάκα και μια εμμονή να κάνουμε ένα πράγμα σωστά. Και ειλικρινά; Κατά βάθος παραμένουμε ένα ghost burger shop: μικρό, συγκεντρωμένο, και χτισμένο εξ ολοκλήρου γύρω από το burger. Το μοσχάρι μας είναι Black Angus από την Αργεντινή, από αποκλειστική συνεργασία με τη Devesa — επιλεγμένο για τη γεύση του, το λίπος του και τον τρόπο που τραγανίζει στην πλάκα. Πατάμε κάθε μπιφτέκι λεπτό μέχρι οι άκρες να γίνουν δαντελωτές και χρυσαφένιες, γιατί αυτές οι crispy άκρες είναι η υπογραφή μας. Το πάθος μας είναι απλό: crispy άκρες και μοναδικά burgers που δεν θα βρεις πουθενά αλλού στην Πάτρα. Χωρίς συντομεύσεις, χωρίς κατεψυγμένα μπιφτέκια — μόνο φωτιά, μοσχάρι και ιδέες για τις οποίες είμαστε περήφανοι να βάζουμε το όνομά μας.",
      overlayLabel: "Κουζίνα ανοιχτή έως 23:30",
      bullets: [
        { label: "Έξι βράδια την εβδομάδα", sub: "Κλειστά μόνο τις Δευτέρες." },
        { label: "Εννέα δικά μας dips", sub: "Ένα διαφορετικό ταίρι για κάθε πατάτα." },
      ],
    },
  },
  sectionCopy: {
    story: { eyebrow: "Η Ιστορία μας", lead: "Πατημένο λεπτό.", emphasis: "Τραγανισμένο γρήγορα." },
    menu: { eyebrow: "Το Μενού", lead: "Ποιο είναι το δικό σου", emphasis: "smash;" },
    reviews: { eyebrow: "Κριτικές", lead: "Κατευθείαν από", emphasis: "τους θαμώνες μας." },
    gallery: { eyebrow: "Γκαλερί", lead: "Φέρε χαρτοπετσέτες,", emphasis: "όχι τύψεις." },
    visit: { eyebrow: "Βρες μας", lead: "Στην καρδιά της", emphasis: "οδού Νοταρά." },
  },
  marqueeItems: [
    "Μπιφτέκια 100% μοσχάρι",
    "Ψήνονται κατόπιν παραγγελίας",
    "Buttermilk chicken burgers",
    "Loaded πατάτες",
    "Εννέα δικά μας dips",
    "Νοταρά 60, Πάτρα",
  ],
  menuCta: { heading: "Σου άνοιξε η όρεξη;" },
  dipsNote:
    "Εννέα dips φτιαγμένα από εμάς — υπέροχα με πατάτες, υπέροχα σε burger, και ειλικρινά μια χαρά και σκέτα με το κουτάλι. Δεν ξέρεις ποιο να διαλέξεις; Ρώτα την ομάδα μας.",
  allergenDisclaimer: "Ενημέρωσε την ομάδα μας για τυχόν αλλεργίες πριν παραγγείλεις.",
  nav: [
    { label: "Η Ιστορία μας", href: "#story" },
    { label: "Μενού", href: "#menu" },
    { label: "Κριτικές", href: "#reviews" },
    { label: "Γκαλερί", href: "#gallery" },
    { label: "Επίσκεψη", href: "#visit" },
  ],
  footerExplore: [
    { label: "Η Ιστορία μας", href: "#story" },
    { label: "Μενού", href: "#menu" },
    { label: "Κριτικές", href: "#reviews" },
    { label: "Γκαλερί", href: "#gallery" },
  ],
  ui: {
    orderNow: "Παράγγειλε τώρα",
    exploreMenu: "Δες το μενού",
    perPerson: "Ανά άτομο",
    openDays: (days) => `Ανοιχτά ${days}`,
    googleReviews: (count) => `Google · ${count} κριτικές`,
    googleRating: "Βαθμολογία Google",
    heroImageAlt: "Burgers και loaded πατάτες Smasheat στο τραπέζι",
    backToTopAria: "Smasheat, επιστροφή στην κορυφή",
    primaryNav: "Κύρια πλοήγηση",
    patras: "Πάτρα",
    googleScore: "Βαθμολογία Google",
    nightsAWeek: "Βράδια την εβδομάδα",
    houseDips: "Δικά μας dips",
    photoCaptions: ["Cheezzzy, στη μέση της μπουκιάς", "Πατάτες με τρούφα"],
    menuCategories: "Κατηγορίες μενού",
    all: "Όλα",
    soldOut: "Εξαντλήθηκε",
    showLess: "Λιγότερα",
    showMore: (n) => `Δες άλλα ${n}`,
    houseMade: (n, name) => `${n} δικά μας ${name.toLowerCase()}`,
    close: "Κλείσιμο",
    googleReviewsCount: (count) => `${count} κριτικές Google`,
    onGoogle: "Στην Google",
    reviewUs: "Γράψε κριτική",
    googleReview: "Κριτική Google",
    googleReviewTranslated: (language) => `Κριτική Google, μεταφρασμένη από ${language}`,
    readAllReviews: "Διάβασε όλες τις κριτικές στην Google",
    follow: (handle) => `Ακολούθησε ${handle}`,
    followInstagram: "Ακολούθησέ μας στο Instagram",
    instagramSub: "Specials, drops και νέα του μενού",
    openPhoto: (caption) => `Άνοιγμα φωτογραφίας: ${caption}`,
    galleryCaptions: [
      "Cheezzzy, στη μέση της μπουκιάς",
      "Η παρέα",
      "Παρασκευή βράδυ στη Νοταρά",
      "Πατάτες με τρούφα",
      "Όλο το τραπέζι",
    ],
    galleryAlts: [
      "Χέρι που κρατά δαγκωμένο smash burger με τσένταρ, πίκλες και σάλτσα",
      "Σειρά από burgers Smasheat και loaded πατάτες σε χαρτί περιτυλίγματος",
      "Φίλοι μοιράζονται burgers και loaded πατάτες σε ξύλινο τραπέζι",
      "Πατάτες με μαγιονέζα τρούφας και σχοινόπρασο δίπλα σε ένα burger",
      "Burgers και loaded πατάτες από ψηλά, πάνω σε πορτοκαλί τραπέζι",
    ],
    address: "Διεύθυνση",
    callDirect: "Κάλεσέ μας",
    openingHours: "Ωράριο λειτουργίας",
    holidayHours: "Αργίες & ειδικό ωράριο",
    closed: "Κλειστά",
    getDirections: "Οδηγίες",
    callToOrder: "Κάλεσε για παραγγελία",
    mapTitle: (address) => `Χάρτης με το Smasheat στη διεύθυνση ${address}`,
    orderDelivery: "Παράγγειλε delivery",
    deliveryVia: (name) => `Delivery μέσω ${name}`,
    orderOn: (name) => `Παράγγειλε στο ${name}`,
    orderInApp: (name) => `Παράγγειλε από την εφαρμογή ή το site του ${name}.`,
    openPlatform: (name) => `Άνοιξε ${name}`,
    footerBlurb:
      "Χειροποίητα smash burgers, τραγανό buttermilk κοτόπουλο και loaded πατάτες, στην οδό Νοταρά.",
    findUs: "Βρες μας",
    orderDeliveryOnline: "Παράγγειλε delivery online",
    explore: "Εξερεύνηση",
    visit: "Επίσκεψη",
    backToTop: "Επιστροφή στην κορυφή",
    footerNav: "Υποσέλιδο",
    today: "Σήμερα",
    orderSmasheat: "Παράγγειλε Smasheat",
    howDoYouWantIt: "Πώς το θες απόψε;",
    deliveryViaTitle: (name) => `Delivery μέσω ${name}`,
    orderInAppDetail: (name) => `Παράγγειλε από την εφαρμογή ή το site του ${name}`,
    callForPickup: "Κάλεσε για παραλαβή",
    dineIn: "Στον χώρο",
    openSummary: (summary) => `Ανοιχτά ${summary}`,
    call: "Κλήση",
    openMenu: "Άνοιγμα μενού",
    closeMenu: "Κλείσιμο μενού",
    menu: "Μενού",
    mobileNav: "Πλοήγηση κινητού",
    skipToContent: "Μετάβαση στο περιεχόμενο",
    language: "Γλώσσα",
    photoViewer: "Προβολή φωτογραφιών",
    closePhotoViewer: "Κλείσιμο προβολής φωτογραφιών",
    previousPhoto: "Προηγούμενη φωτογραφία",
    nextPhoto: "Επόμενη φωτογραφία",
    readMore: "Διάβασε περισσότερα",
    readLess: "Λιγότερα",
  },
};

export const content: Record<Lang, SiteContent> = { en, el };

/**
 * Picks the Greek version of a database text field when the site is in
 * Greek and the Greek field is filled in; otherwise the English one.
 */
export function localized<T extends string | null | undefined>(
  lang: Lang,
  en: T,
  el: string | null | undefined
): T | string {
  return lang === "el" && el?.trim() ? el : en;
}

const DAY_EL: Record<string, string> = {
  Sunday: "Κυριακή",
  Monday: "Δευτέρα",
  Tuesday: "Τρίτη",
  Wednesday: "Τετάρτη",
  Thursday: "Πέμπτη",
  Friday: "Παρασκευή",
  Saturday: "Σάββατο",
  Sun: "Κυρ",
  Mon: "Δευ",
  Tue: "Τρί",
  Wed: "Τετ",
  Thu: "Πέμ",
  Fri: "Παρ",
  Sat: "Σάβ",
};

/** Localises an English hours string like "Tue–Sun · 14:00–23:30" / "Monday · Closed". */
export function localizeHours(text: string, lang: Lang): string {
  if (lang === "en") return text;
  let out = text;
  for (const [enDay, elDay] of Object.entries(DAY_EL)) {
    out = out.replace(new RegExp(`\\b${enDay}\\b`, "g"), elDay);
  }
  return out
    .replace(/\bClosed\b/g, "Κλειστά")
    .replace(/\bDaily\b/g, "Καθημερινά")
    .replace(/\bTemporarily closed\b/g, "Προσωρινά κλειστά")
    .replace(/Open (\d+) days a week/g, "Ανοιχτά $1 μέρες την εβδομάδα");
}
