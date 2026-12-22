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
    tagline: "Smash burgers με το χέρι, φρέσκα κάθε μέρα στην Πάτρα",
    eyebrow: "Smash Burger Joint · Πάτρα",
    heroHeadlineLines: ["Καλώς ήρθες", "στον κόσμο του", "Smashing It."],
    heroDescription:
      "Τραγανές άκρες. Αφράτα ψωμάκια. Τρελές σάλτσες. Burgers φτιαγμένα με αγάπη, για κάθε λιγούρα. Μοσχάρι Black Angus, smash στην καυτή πλάκα, μέσα σε αφράτα ψωμάκια με κρεμώδες τσένταρ και τη δική μας Smasheat sauce. Μπες στον κόσμο του Smasheat για περισσότερα.",
    serviceTypes: "Στο μαγαζί · Παραλαβή · Delivery",
  },
  story: {
    smash: {
      title: "Το Smash",
      body: "Κάθε μπιφτέκι Smasheat ξεκινά σαν μπαλάκι από μοσχάρι Black Angus Αργεντινής, από την αποκλειστική μας συνεργασία με τη Devesa, και πάνω στην καυτή πλάκα γίνεται smash: λεπτό, με βαθιά καραμελωμένη κρούστα και λεπτές, τραγανές άκρες σαν δαντέλα, ενώ το κέντρο μένει ζουμερό, με λιωμένο τσένταρ να το αγκαλιάζει.",
      overlayLabel: "Black Angus · Devesa",
      bullets: [
        {
          label: "Ψήνεται όταν παραγγείλεις",
          sub: "Μπαίνει στην πλάκα μόνο μόλις δώσεις την παραγγελία σου.",
        },
        {
          label: "Σάλτσες δικής μας συνταγής",
          sub: "Η χαρακτηριστική μας Smasheat sauce και μια πικάντικη BBQ για τους τολμηρούς.",
        },
      ],
    },
    table: {
      title: "Ξεκινήσαμε σαν Ghost Kitchen",
      body: "Το Smasheat ξεκίνησε σαν ghost kitchen — χωρίς σάλα, χωρίς ταμπέλα στον δρόμο, μόνο μια καυτή πλάκα και μια εμμονή να κάνουμε ένα πράγμα σωστά. Και, μεταξύ μας, κατά βάθος παραμένουμε ghost burger shop: μικρό και απόλυτα προσηλωμένο σε αυτό που ξέρουμε να κάνουμε, το burger. Το μοσχάρι μας είναι Black Angus από την Αργεντινή, από αποκλειστική συνεργασία με τη Devesa — επιλεγμένο για τη γεύση του, το λίπος του και το πόσο ωραία τραγανίζει στην πλάκα. Κάνουμε smash κάθε μπιφτέκι, λεπτό, μέχρι οι άκρες να γίνουν τραγανές και χρυσοψημένες, γιατί αυτές οι άκρες είναι η υπογραφή μας. Το πάθος μας είναι απλό: τραγανές άκρες και μοναδικά burgers που δεν θα βρεις πουθενά αλλού στην Πάτρα. Χωρίς συντομεύσεις, χωρίς κατεψυγμένα μπιφτέκια — μόνο φωτιά, μοσχάρι και ιδέες που φέρουν περήφανα το όνομά μας.",
      overlayLabel: "Η κουζίνα σερβίρει έως τις 23:30",
      bullets: [
        { label: "Έξι μέρες την εβδομάδα", sub: "Κλειστά μόνο κάθε Δευτέρα." },
        { label: "Εννέα dips δικής μας συνταγής", sub: "Ένα για κάθε γούστο — και για κάθε πατάτα." },
      ],
    },
  },
  sectionCopy: {
    story: { eyebrow: "Η Ιστορία μας", lead: "Λεπτό smash.", emphasis: "Τραγανές άκρες." },
    menu: { eyebrow: "Το Μενού", lead: "Ποιο smash", emphasis: "θα διαλέξεις;" },
    reviews: { eyebrow: "Κριτικές", lead: "Από τους ίδιους", emphasis: "τους πελάτες μας." },
    gallery: { eyebrow: "Φωτογραφίες", lead: "Φέρε χαρτοπετσέτες,", emphasis: "όχι τύψεις." },
    visit: { eyebrow: "Επίσκεψη", lead: "Στην οδό", emphasis: "Νοταρά." },
  },
  marqueeItems: [
    "100% μοσχαρίσια μπιφτέκια",
    "Ψήνονται μόλις παραγγείλεις",
    "Buttermilk chicken burgers",
    "Πατάτες loaded",
    "Εννέα dips δικής μας συνταγής",
    "Νοταρά 60, Πάτρα",
  ],
  menuCta: { heading: "Λιγουρεύτηκες ήδη;" },
  dipsNote:
    "Εννέα dips δικής μας συνταγής — ταιριάζουν τέλεια με πατάτες, απογειώνουν το burger και, μεταξύ μας, τρώγονται άνετα και σκέτα, με το κουτάλι. Δεν ξέρεις ποιο να διαλέξεις πρώτο; Ρώτα μας.",
  allergenDisclaimer: "Πες μας για τυχόν αλλεργίες πριν παραγγείλεις.",
  nav: [
    { label: "Η Ιστορία μας", href: "#story" },
    { label: "Μενού", href: "#menu" },
    { label: "Κριτικές", href: "#reviews" },
    { label: "Φωτογραφίες", href: "#gallery" },
    { label: "Βρες μας", href: "#visit" },
  ],
  footerExplore: [
    { label: "Η Ιστορία μας", href: "#story" },
    { label: "Μενού", href: "#menu" },
    { label: "Κριτικές", href: "#reviews" },
    { label: "Φωτογραφίες", href: "#gallery" },
  ],
  ui: {
    orderNow: "Παράγγειλε τώρα",
    exploreMenu: "Δες το μενού",
    perPerson: "Το άτομο",
    openDays: (days) => `Ανοιχτά ${days}`,
    googleReviews: (count) => `Google · ${count} κριτικές`,
    googleRating: "Βαθμολογία Google",
    heroImageAlt: "Burgers Smasheat και πατάτες loaded στο τραπέζι",
    backToTopAria: "Smasheat, επιστροφή στην κορυφή",
    primaryNav: "Κύρια πλοήγηση",
    patras: "Πάτρα",
    googleScore: "Βαθμολογία Google",
    nightsAWeek: "Μέρες την εβδομάδα",
    houseDips: "Δικά μας dips",
    photoCaptions: ["Cheezzzy, μετά την πρώτη μπουκιά", "Πατάτες με τρούφα"],
    menuCategories: "Κατηγορίες μενού",
    all: "Όλα",
    soldOut: "Μη διαθέσιμο",
    showLess: "Δες λιγότερα",
    showMore: (n) => `Δες άλλα ${n}`,
    houseMade: (n, name) => `${n} ${name.toLowerCase()} δικής μας συνταγής`,
    close: "Κλείσιμο",
    googleReviewsCount: (count) => `${count} κριτικές Google`,
    onGoogle: "Στο Google",
    reviewUs: "Γράψε κριτική",
    googleReview: "Κριτική Google",
    googleReviewTranslated: (language) => `Κριτική Google, μεταφρασμένη από ${language}`,
    readAllReviews: "Διάβασε όλες τις κριτικές στο Google",
    follow: (handle) => `Ακολούθησέ μας: ${handle}`,
    followInstagram: "Ακολούθησέ μας στο Instagram",
    instagramSub: "Νέα πιάτα, specials και ό,τι νέο μπαίνει στο μενού",
    openPhoto: (caption) => `Άνοιγμα φωτογραφίας: ${caption}`,
    galleryCaptions: [
      "Cheezzzy, μετά την πρώτη μπουκιά",
      "Η σειρά των burgers",
      "Παρασκευή βράδυ στη Νοταρά",
      "Πατάτες με τρούφα",
      "Τραπέζι γεμάτο",
    ],
    galleryAlts: [
      "Χέρι που κρατά δαγκωμένο smash burger με τσένταρ, πίκλες και σάλτσα",
      "Σειρά από burgers Smasheat και πατάτες loaded πάνω σε χαρτί με το λογότυπό μας",
      "Παρέα μοιράζεται burgers και πατάτες loaded σε ξύλινο τραπέζι",
      "Πατάτες με μαγιονέζα τρούφας και σχοινόπρασο δίπλα σε ένα burger",
      "Burgers και πατάτες loaded από πάνω, σε πορτοκαλί τραπέζι",
    ],
    address: "Διεύθυνση",
    callDirect: "Κάλεσέ μας",
    openingHours: "Ωράριο λειτουργίας",
    holidayHours: "Αργίες & ειδικό ωράριο",
    closed: "Κλειστά",
    getDirections: "Οδηγίες διαδρομής",
    callToOrder: "Κάλεσε για παραγγελία",
    mapTitle: (address) => `Χάρτης με το Smasheat στη διεύθυνση ${address}`,
    orderDelivery: "Παράγγειλε delivery",
    deliveryVia: (name) => `Delivery μέσω ${name}`,
    orderOn: (name) => `Παράγγειλε στο ${name}`,
    orderInApp: (name) => `Παράγγειλε μέσω ${name}, από την εφαρμογή ή το site.`,
    openPlatform: (name) => `Πήγαινε στο ${name}`,
    footerBlurb:
      "Smash burgers με το χέρι, τραγανό κοτόπουλο buttermilk και πατάτες loaded, στην οδό Νοταρά.",
    findUs: "Βρες μας",
    orderDeliveryOnline: "Παράγγειλε delivery online",
    explore: "Πλοήγηση",
    visit: "Βρες μας",
    backToTop: "Επιστροφή στην κορυφή",
    footerNav: "Υποσέλιδο",
    today: "Σήμερα",
    orderSmasheat: "Παράγγειλε από το Smasheat",
    howDoYouWantIt: "Πώς θέλεις να παραγγείλεις;",
    deliveryViaTitle: (name) => `Delivery μέσω ${name}`,
    orderInAppDetail: (name) => `Παράγγειλε μέσω ${name}, από την εφαρμογή ή το site`,
    callForPickup: "Κάλεσε για παραλαβή",
    dineIn: "Στο μαγαζί",
    openSummary: (summary) => `Ανοιχτά ${summary}`,
    call: "Κάλεσε",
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
    readMore: "Περισσότερα",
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
