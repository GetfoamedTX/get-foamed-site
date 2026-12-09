/* ==================================================================
   GET FOAMED LLC — SITE CONFIG
   ------------------------------------------------------------------
   This is the ONE file to edit for copy, contact info, packages,
   tiers, gallery, FAQs, and media URLs.

   Tips:
   • Photos live in /public/images and are referenced like
     "/images/girls-foam-mountain.jpg".
   • Replace any "" (empty string) media URL with your real file.
   • Gallery / packages / tiers / faqs are arrays — add or remove
     items freely.
   ================================================================== */

export const config = {
  /* ---------- Business identity ---------- */
  business: {
    name: "Get Foamed LLC",
    shortName: "GET FOAMED",
    tagline: "Houston's Veteran-Owned Foam Party Experience",
    // Kept on the .com domain per your note (Netlify can forward it to gmail)
    email: "book@getfoamedtx.com",
    phone: "(832) 378-8764", // shown top-right in the nav (tappable) + footer
    baseLocation: "New Caney, TX",
    serviceAreaShort: "New Caney • Porter • Kingwood • Humble • Atascocita • Splendora • Conroe • Spring",
    serviceAreas: [
      "New Caney",
      "Porter",
      "Kingwood",
      "Humble",
      "Atascocita",
      "Splendora",
      "Conroe",
      "Spring",
    ],
    facebookUrl: "https://www.facebook.com/profile.php?id=61589097400718",
    instagramUrl: "https://www.instagram.com/getfoamedtx_/",
    tiktokUrl: "https://www.tiktok.com/@getfoamed.tx",
    // Drop your logo file in /public and set this to e.g. "/logo.png".
    // Leave "" to show the styled GET FOAMED text logo.
    logoUrl: "/logo.png",
  },

  /* ---------- Primary call-to-action (used site-wide) ---------- */
  cta: {
    label: "Book Your Party",
    shortLabel: "Book Now",
    targetId: "booking",
  },

  /* ---------- Sticky top navigation ---------- */
  nav: [
    { label: "About", targetId: "what-is" },
    { label: "Packages", targetId: "packages" },
    { label: "Group Size", targetId: "tiers" },
    { label: "Gallery", targetId: "gallery" },
    { label: "How It Works", targetId: "how" },
  ],

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Veteran-Owned Business",
    // headline renders as: {pre}{highlight}{post}, highlight in orange
    headlinePre: "Houston's ",
    headlineHighlight: "Foam",
    headlinePost: " Party Experience",
    subhead: "Based in New Caney. Serving Kingwood, Humble, Atascocita, Spring, Conroe, and nearby.",
    primaryCtaLabel: "Book Your Party",
    secondaryCtaLabel: "See Packages",
    secondaryTargetId: "packages",
    stats: [
      { num: "100%", label: "Non-Toxic Foam" },
      { num: "All", label: "Ages Welcome" },
      { num: "Local", label: "New Caney" },
    ],
    // Hero media frame. If videoUrl is set it plays a video; otherwise it
    // shows the image; set both "" to show a styled placeholder.
    videoUrl: "",
    posterUrl: "",
    image: "/images/hero.webp",
  },

  /* ---------- Social proof bar (only true, verifiable claims) ---------- */
  socialProof: [
    { icon: "medal", title: "Veteran-Owned", subtitle: "& proudly operated" },
    { icon: "shield", title: "Full Service", subtitle: "We run it and clean up" },
    { icon: "sparkles", title: "Non-Toxic Foam", subtitle: "Hypoallergenic and biodegradable" },
    { icon: "pin", title: "New Caney Local", subtitle: "Fast response time" },
  ],

  /* ---------- "What is a foam party?" ---------- */
  about: {
    eyebrow: "What Is A Foam Party",
    headingLine1: "Mountains of Foam.",
    headingLine2: "Memories For Days.",
    paragraphs: [
      "A foam party is exactly what it sounds like. We show up to your location and create mountains of clean, fluffy foam for everyone to play, dance, and party in.",
      "Our foam is non-toxic, biodegradable, and hypoallergenic. Just tell us when and where, and we handle everything else.",
    ],
    image1: "/images/about-1.webp",
    image2: "/images/about-2.webp",
    benefits: [
      {
        icon: "sparkles",
        title: "Non-Toxic Foam",
        text: "Non-toxic, biodegradable, hypoallergenic foam. We recommend goggles for little ones.",
      },
      {
        icon: "truck",
        title: "We Handle Everything",
        text: "Professional foam cannon operator, music, full setup and breakdown. We come directly to you.",
      },
      {
        icon: "confetti",
        title: "All Ages Welcome",
        text: "Birthdays, schools, daycares, churches, block parties. If there's a crowd, there's a foam party.",
      },
    ],
    ctaLabel: "Reserve Your Party",
  },

  /* ---------- Packages ---------- */
  packages: {
    eyebrow: "Packages",
    heading: "Choose Your Party!",
    intro:
      "Every event type. No exceptions. Whether it's a backyard birthday or a school field day, we've got you.",
    plans: [
      {
        name: "Standard Foam Party",
        image: "/images/pkg-standard.webp",
        price: "$395",
        priceLabel: "First Hour",
        popular: true,
        bestFor: "Birthdays, backyard parties, and neighborhood parties.",
        includesLabel: "Every Party Includes",
        features: [
          "Professional HD foam cannon operator",
          "Non-toxic, biodegradable foam solution",
          "Music for the full session",
          "Full setup and breakdown",
          "We come directly to you",
        ],
        ctaLabel: "Book This Party",
        ctaVariant: "primary",
      },
      {
        name: "Schools, Daycares, Churches & Big Events",
        image: "/images/pkg-custom.webp",
        price: "Custom Quote",
        priceLabel: "Priced By The Hour",
        popular: false,
        bestFor:
          "Field days, end-of-year parties, VBS, summer camp water days, HOAs, and festivals. One cannon keeps about 30 kids in the foam at once. Bigger groups rotate through in short rounds or add time, so every kid gets plenty of foam. Priced by the hour and the setup your event needs, never per kid.",
        includesLabel: "We Handle Events Like",
        features: [
          "School field days and end-of-year parties",
          "Daycare summer camp water days",
          "Church VBS and family events",
          "HOA and apartment community events",
          "Block parties and festivals",
          "Color foam and Glow UV foam events",
        ],
        ctaLabel: "Get A Custom Quote",
        ctaVariant: "secondary",
      },
    ],
    infoPills: [
      { icon: "clock", text: "+$150 per additional hour" },
      { icon: "palette", text: "Color or Glow UV foam available" },
      { icon: "route", text: "Free travel within 30 min of New Caney" },
      { icon: "route", text: "$25 for 30 to 45 min, $50 for 45 to 60 min" },
    ],
  },

  /* ---------- Event sizing tiers ---------- */
  tiers: {
    eyebrow: "Group Size",
    heading: "How We Handle Your Group Size",
    intro:
      "One foam cannon keeps about 30 kids playing in the foam at once. Got more? No problem, and no per-kid charges. Pricing is by the hour, never by headcount. For bigger groups we run short rotations so every kid gets a turn, or we add time so nobody's rushed.",
    items: [
      { icon: "cannon", title: "About 30 At Once", text: "The sweet spot for one cannon and a standard party." },
      { icon: "clock", title: "Bigger Groups Rotate", text: "Short rounds so every kid gets plenty of foam time." },
      { icon: "star", title: "Priced By The Hour", text: "Never per kid. More kids just means more time." },
    ],
    ctaText: "Tell us your headcount on the booking form and we'll size the plan to your group.",
    ctaLabel: "Request A Quote",
  },

  /* ---------- Glow add-on ---------- */
  glow: {
    eyebrow: "Premium Add-On",
    heading: "Glow In The Dark Foam",
    text: "Take your event to a whole new level. Our UV glow foam transforms a regular party into a full-on neon experience that lights up the night.",
    features: [
      "Vibrant UV-reactive foam in green and blue",
      "Perfect for teen parties and graduations",
      "Unforgettable photo moments",
      "Available as add-on to any package",
    ],
    ctaLabel: "Add Glow To My Party",
    image: "/images/glow-green-foam.webp",
  },

  /* ---------- Gallery (real photos + lightbox) ---------- */
  gallery: {
    eyebrow: "Gallery",
    heading: "See The Foam In Action",
    intro: "Real moments from real events. Tap any photo to see it full size.",
    images: [
      { src: "/images/gallery-01.webp", alt: "Girl running through a mountain of foam", tall: true },
      { src: "/images/gallery-02.webp", alt: "Kid grinning covered in foam" },
      { src: "/images/gallery-03.webp", alt: "Neighborhood block party packed with foam" },
      { src: "/images/gallery-04.webp", alt: "Girl smiling in the foam" },
      { src: "/images/gallery-05.webp", alt: "Foam cannon spraying an arc of foam", tall: true },
      { src: "/images/gallery-06.webp", alt: "Child peeking out of the foam" },
      { src: "/images/gallery-07.webp", alt: "Big crowd playing in a foam party" },
      { src: "/images/gallery-08.webp", alt: "Two kids covered in foam" },
      { src: "/images/gallery-09.webp", alt: "Foam shooting into the sky", tall: true },
      { src: "/images/gallery-10.webp", alt: "Kids playing in a driveway full of foam" },
      { src: "/images/gallery-11.webp", alt: "Kid close-up in the foam" },
      { src: "/images/gallery-12.webp", alt: "Backyard driveway covered in foam" },
      { src: "/images/gallery-13.webp", alt: "Large foam party event setup" },
      { src: "/images/gallery-14.webp", alt: "Girl running through the foam" },
      { src: "/images/gallery-15.webp", alt: "Girl with arms out in the foam" },
    ],
  },

  /* ---------- What you need (how it works) ---------- */
  how: {
    eyebrow: "What You Need",
    headingLine1: "We Bring The Foam.",
    headingLine2: "You Provide The:",
    items: [
      {
        icon: "expand",
        title: "SPACE",
        text: "A clear, flat area at least 20×20 feet free of any obstacles that could be hidden by the foam.",
      },
      {
        icon: "tint",
        title: "WATER",
        text: "A water hose connection within 100 feet of the setup area, because foam needs water!",
      },
      {
        icon: "plug",
        title: "POWER",
        text: "A standard 110V outlet within 100 feet of the setup area to run the foam cannon.",
      },
    ],
  },

  /* ---------- FAQ (answers drawn from your real policies) ---------- */
  faq: {
    eyebrow: "FAQ",
    heading: "Good Questions, Quick Answers",
    items: [
      {
        q: "Is the foam safe for kids?",
        a: "Our foam is non-toxic, biodegradable, and hypoallergenic. We recommend goggles for extra comfort and ask guests not to swallow the foam.",
      },
      {
        q: "Is it messy? What about my yard?",
        a: "The foam is mostly air and water. It dissolves on its own and won't harm grass or plants. We handle full setup and breakdown, so there's nothing for you to clean up.",
      },
      {
        q: "What do you need from me?",
        a: "Just three things: a clear, flat 20×20 ft space, a water hose connection within 100 ft, and a standard 110V outlet within 100 ft. We bring everything else.",
      },
      {
        q: "Do you travel? What areas do you serve?",
        a: "We're based in New Caney and serve Porter, Kingwood, Humble, Atascocita, Splendora, Conroe, Spring, and nearby communities. Travel is free within 30 minutes of New Caney. 30 to 45 minutes is $25, 45 to 60 minutes is $50, and anything past an hour is quoted with your party.",
      },
      {
        q: "How many kids can you handle?",
        a: "One cannon keeps about 30 kids in the foam at once. For bigger groups, schools, and field days, we run short rotations so every kid gets a turn, and we size the booking by time, not by headcount. There's no per-kid charge.",
      },
      {
        q: "Do you offer glow or color foam?",
        a: "Absolutely. UV glow foam (green & blue) and color foam are available as add-ons to any package. Perfect for teen parties, graduations, and nighttime events.",
      },
    ],
  },

  /* ---------- How booking works (terms) ---------- */
  bookingTerms: {
    eyebrow: "How Booking Works",
    heading: "Simple, No Surprises",
    steps: [
      "Send the form below with your date. We'll get back to you fast with availability and your firm total.",
      "A non-refundable reservation fee holds your date: $100 for birthday parties, 25% for school, daycare, church, and other organization events. If your plans change, the fee transfers to a new date within 12 months.",
      "The balance is due at the end of your party, by card in person. Organizations can be invoiced instead, just ask.",
      "You provide a clear, flat space (20×20 ft or bigger), a water hose connection within 100 feet, and a standard 110V outlet within 100 feet. We bring everything else, including music, run the party, and clean up.",
      "Photos and video: we sometimes share party photos and short clips on our website and social media. Want faces left out, or no photos at all? Tell us when you book or on the day, and we'll follow it. For school, daycare, church, and community events, we don't post children's faces without your organization's written OK. We never tag kids or share their names, and we'll take any photo down within 48 hours if you ask.",
    ],
  },

  /* ---------- Booking form ---------- */
  booking: {
    eyebrow: "Book Your Date",
    heading: "Ready To Reserve?",
    intro:
      "Fill out the form below and we'll get back to you fast with availability and pricing.",
    formHeading: "Send Us Your Event Details",
    formSub: "We'll respond within a few hours with availability and a custom quote.",
    partyTypes: [
      "Standard Foam Party (1 hour)",
      "Larger Group or Custom Event",
      "School, Daycare, or Field Day",
      "Church, HOA, or Community Event",
      "Glow or Color Foam Event",
      "Not Sure, Help Me Pick",
    ],
    perks: [
      { icon: "shield", text: "Veteran-Owned" },
      { icon: "bolt", text: "Fast Response Time" },
      { icon: "pin", text: "New Caney Local" },
    ],
    submitLabel: "Send My Booking Request",
    note: "We typically respond within a few hours, usually faster!",
    successHeading: "Booking request sent! 🎉",
    successText:
      "Thanks! We've got your event details and will be in touch shortly with availability and your custom quote. Keep an eye on your email and phone.",
    formName: "booking",
  },

  /* ---------- Footer ---------- */
  footer: {
    blurb: "Non-toxic foam. Veteran-owned. Built for Houston families.",
    copyrightName: "Get Foamed LLC",
  },
}

export default config
