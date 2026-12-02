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
    serviceAreaShort: "Conroe • Spring • Humble • Greater Houston",
    serviceAreas: [
      "Conroe",
      "Spring",
      "Humble",
      "New Caney",
      "Katy",
      "Cypress",
      "Tomball",
      "The Woodlands",
    ],
    facebookUrl: "https://www.facebook.com/profile.php?id=61589097400718",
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
    { label: "Event Sizes", targetId: "tiers" },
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
    subhead: "Based in New Caney. Serving all of greater Houston.",
    primaryCtaLabel: "Book Your Party",
    secondaryCtaLabel: "See Packages",
    secondaryTargetId: "packages",
    stats: [
      { num: "100%", label: "Non-Toxic Foam" },
      { num: "All", label: "Ages Welcome" },
      { num: "Local", label: "North Houston" },
    ],
    // Hero media frame. If videoUrl is set it plays a video; otherwise it
    // shows the image; set both "" to show a styled placeholder.
    videoUrl: "",
    posterUrl: "",
    image: "/images/hero.jpg",
  },

  /* ---------- Social proof bar (only true, verifiable claims) ---------- */
  socialProof: [
    { icon: "medal", title: "Veteran-Owned", subtitle: "& proudly operated" },
    { icon: "shield", title: "Fully Insured", subtitle: "Safe & worry-free" },
    { icon: "sparkles", title: "Non-Toxic Foam", subtitle: "Safe for all ages" },
    { icon: "pin", title: "North Houston Local", subtitle: "Fast response time" },
  ],

  /* ---------- "What is a foam party?" ---------- */
  about: {
    eyebrow: "What Is A Foam Party",
    headingLine1: "Mountains of Foam.",
    headingLine2: "Memories For Days.",
    paragraphs: [
      "A foam party is exactly what it sounds like — we show up to your location and create mountains of clean, fluffy foam for everyone to play, dance, and party in.",
      "Our foam is non-toxic, biodegradable, and hypoallergenic. Safe for all ages. Just tell us when and where, and we handle everything else.",
    ],
    image1: "/images/about-1.jpg",
    image2: "/images/about-2.jpg",
    benefits: [
      {
        icon: "sparkles",
        title: "Safe & Non-Toxic",
        text: "Biodegradable, hypoallergenic foam that's gentle on skin and eyes — safe for kids, adults, and pets.",
      },
      {
        icon: "truck",
        title: "We Handle Everything",
        text: "Professional foam cannon operator, music, full setup and breakdown. We come directly to you.",
      },
      {
        icon: "confetti",
        title: "All Ages Welcome",
        text: "Birthdays, schools, corporate events, block parties — if there's a crowd, there's a foam party.",
      },
    ],
    ctaLabel: "Reserve Your Party",
  },

  /* ---------- Packages ---------- */
  packages: {
    eyebrow: "Packages",
    heading: "Choose Your Party!",
    intro:
      "Every event type. No exceptions. Whether it's a backyard birthday or a school field day — we've got you.",
    plans: [
      {
        name: "Standard Foam Party",
        image: "/images/pkg-standard.jpg",
        price: "$350",
        priceLabel: "First Hour",
        popular: true,
        bestFor: "Birthdays, backyard parties, smaller groups up to 30 guests.",
        includesLabel: "Every Party Includes",
        features: [
          "Professional HD foam cannon operator",
          "Non-toxic biodegradable foam solution",
          "Music for the full session",
          "Full setup and breakdown",
          "We come directly to you",
        ],
        ctaLabel: "Book This Party",
        ctaVariant: "primary",
      },
      {
        name: "Larger Groups & Custom Events",
        image: "/images/pkg-custom.jpg",
        price: "Need More Foam?",
        priceLabel: "Custom Quote",
        popular: false,
        bestFor:
          "Bigger crowds, schools, corporate events, or when you want to go all out. We build custom packages based on your headcount and event type.",
        includesLabel: "We Handle Events Like",
        features: [
          "Groups over 30 guests",
          "School and field day events",
          "Corporate and community events",
          "Block parties and festivals",
          "Multi-cannon setups",
          "Color foam and Glow UV foam events",
        ],
        ctaLabel: "Get A Custom Quote",
        ctaVariant: "secondary",
      },
    ],
    infoPills: [
      { icon: "clock", text: "+$150 per additional hour" },
      { icon: "palette", text: "Color or Glow UV foam available" },
      { icon: "route", text: "Travel fee 20+ miles from Conroe" },
    ],
  },

  /* ---------- Event sizing tiers ---------- */
  tiers: {
    eyebrow: "Event Sizing",
    heading: "How We Size Your Event",
    intro:
      "Tell us your headcount and we handle the rest. Pricing scales with your group size — fill out the booking form and we'll build your custom quote in minutes.",
    items: [
      { tier: "Tier 1", icon: "cannon", guests: "1–30 Guests", cannons: "1 Cannon", note: "Standard or Upgraded" },
      { tier: "Tier 2", icon: "cannon", guests: "31–50 Guests", cannons: "1 Cannon", note: "Upgraded Output" },
      { tier: "Tier 3", icon: "cannon", guests: "51–100 Guests", cannons: "2 Cannons", note: "Full Coverage" },
      { tier: "Tier 4", icon: "cannon", guests: "101–150 Guests", cannons: "3 Cannons", note: "Large Event" },
      { tier: "Tier 5", icon: "cannon", guests: "151–200 Guests", cannons: "4 Cannons", note: "Major Event" },
      { tier: "Tier 6", icon: "star", guests: "200+ Guests", cannons: "Full Custom", note: "Festival & Corporate" },
    ],
    ctaText: "Not sure which tier you need? We'll figure it out together.",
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
    image: "/images/glow-green-foam.jpg",
  },

  /* ---------- Gallery (real photos + lightbox) ---------- */
  gallery: {
    eyebrow: "Gallery",
    heading: "See The Foam In Action",
    intro: "Real moments from real events. Tap any photo to see it full size.",
    images: [
      { src: "/images/gallery-01.jpg", alt: "Girl running through a mountain of foam", tall: true },
      { src: "/images/gallery-02.jpg", alt: "Kid grinning covered in foam" },
      { src: "/images/gallery-03.jpg", alt: "Neighborhood block party packed with foam" },
      { src: "/images/gallery-04.jpg", alt: "Girl smiling in the foam" },
      { src: "/images/gallery-05.jpg", alt: "Foam cannon spraying an arc of foam", tall: true },
      { src: "/images/gallery-06.jpg", alt: "Child peeking out of the foam" },
      { src: "/images/gallery-07.jpg", alt: "Big crowd playing in a foam party" },
      { src: "/images/gallery-08.jpg", alt: "Two kids covered in foam" },
      { src: "/images/gallery-09.jpg", alt: "Foam shooting into the sky", tall: true },
      { src: "/images/gallery-10.jpg", alt: "Kids playing in a driveway full of foam" },
      { src: "/images/gallery-11.jpg", alt: "Kid close-up in the foam" },
      { src: "/images/gallery-12.jpg", alt: "Backyard driveway covered in foam" },
      { src: "/images/gallery-13.jpg", alt: "Large foam party event setup" },
      { src: "/images/gallery-14.jpg", alt: "Girl running through the foam" },
      { src: "/images/gallery-15.jpg", alt: "Girl with arms out in the foam" },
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
        text: "A water hose connection within 100 feet of the setup area — because foam needs water!",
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
        a: "Yes! Our foam is non-toxic, biodegradable, and hypoallergenic — safe for all ages. We recommend goggles for extra comfort and ask guests not to swallow the foam.",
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
        a: "We're North Houston local — Conroe, Spring, Humble, New Caney and across greater Houston. A travel fee applies beyond 20 miles from Conroe and is included in your quote.",
      },
      {
        q: "How big can my event be?",
        a: "Any size. We scale from backyard birthdays (1 cannon) up to 200+ guest festivals and corporate events with multi-cannon setups. See our Event Sizes section.",
      },
      {
        q: "Do you offer glow or color foam?",
        a: "Absolutely. UV glow foam (green & blue) and color foam are available as add-ons to any package — perfect for teen parties, graduations, and nighttime events.",
      },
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
      "Standard Foam Party (up to 30 guests)",
      "Larger Group or Custom Event",
      "School or Field Day",
      "Corporate or Community Event",
      "Glow or Color Foam Event",
      "Not Sure — Help Me Pick",
    ],
    perks: [
      { icon: "shield", text: "Veteran-Owned & Fully Insured" },
      { icon: "bolt", text: "Fast Response Time" },
      { icon: "pin", text: "North Houston Local" },
    ],
    submitLabel: "Send My Booking Request",
    note: "We typically respond within a few hours — usually faster!",
    successHeading: "Booking request sent! 🎉",
    successText:
      "Thanks! We've got your event details and will be in touch shortly with availability and your custom quote. Keep an eye on your email and phone.",
    formName: "booking",
  },

  /* ---------- Footer ---------- */
  footer: {
    blurb: "Non-toxic foam. Veteran-owned. Built for North Houston families.",
    copyrightName: "Get Foamed LLC",
  },
}

export default config
