const IMG = "https://framerusercontent.com/images";

export const nav = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const WHATSAPP_NUMBER = "917300490571"; // country code + number, digits only

export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20your%20dermatology%20services.`;

/** Base click-to-chat link (no message); the form appends ?text=... */
export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

export const hero = {
  image: `${IMG}/ly255zbfgo0N9hkySoubpVqqOHA.png?width=1952&height=900`,
  location: "Vapi - Gujarat,India",
  title: "Healthy skin starts with the right care.",
  text: "Expert dermatological treatments and personalized skincare solutions designed to restore your skin's health, confidence, and natural glow.",
  statement:
    "At Riddhi Clinic, we combine dermatological expertise with personalized treatments to address your skin concerns, improve skin health, and help you feel confident in your own skin.",
};

export const conditions = [
  { title: "Acne Scars & Texture", src: `${IMG}/NiDarfXOtdmrHAGVvHlzx84UHY.png?width=614&height=614` },
  { title: "Vitiligo & Pigmentation Loss", src: `${IMG}/842TSKze4jGgMSH27QehPG6MHU.png?width=667&height=1000` },
  { title: "Inflammatory Acne", src: `${IMG}/EtrBJGf3hnn0zNZ0e27VAQbjXc.png?width=736&height=1308` },
  { title: "Moderate Acne", src: `${IMG}/SojLh7mBGUOtQG0An6ihPelmFg.png?width=735&height=920` },
  { title: "Cystic Acne", src: `${IMG}/qfsDG3WEv9htRoW5naV1BlkeVJI.png?width=236&height=300` },
  { title: "Rosacea & Facial Redness", src: `${IMG}/kP9nOpYv56KnKJDKkLMpBffSpI.png?width=480&height=640` },
];

export const why = {
  title: "Better skin starts with better care.",
  text: "A thoughtful approach to dermatological care, designed to understand your skin, address your concerns, and create lasting results.",
  items: [
    { title: "Expert Dermatologists", text: "Professional skin care guided by dermatological knowledge and experience." },
    { title: "Personalized Treatments", text: "Every treatment is tailored to your unique skin type and individual concerns." },
    { title: "Advanced Technology", text: "Modern dermatological solutions designed for effective and precise care." },
    { title: "Science-Backed Care", text: "Evidence-based treatments focused on skin health and visible improvement." },
    { title: "Holistic Approach", text: "Care that considers your skin condition, lifestyle, and long-term skin goals." },
    { title: "Continued Support", text: "Ongoing guidance and follow-ups to help maintain healthy, radiant skin." },
  ],
};

// NOTE: the original Framer page still shows leftover template (fence company) reviews.
// These are placeholder skincare reviews — replace with real patient reviews.
export const reviews = [
  { quote: "The consultation was clear and unhurried, and my treatment plan finally made sense.", name: "Emily Carter", meta: "Acne Scars & Texture" },
  { quote: "Every detail felt intentional. My skin has never looked or felt healthier.", name: "Daniel Brooks", meta: "Inflammatory Acne" },
  { quote: "They never pushed the most expensive option. Honest advice and steady results.", name: "Maya Thompson", meta: "Rosacea & Redness" },
  { quote: "Follow-ups were thoughtful, and I always knew what to expect next.", name: "Chris Bennett", meta: "Moderate Acne" },
  { quote: "Professional, careful, and genuinely kind. I would go back without hesitation.", name: "Anna Rodriguez", meta: "Pigmentation" },
  { quote: "From the first visit to the final review, everything was organized and easy to understand.", name: "Nathan Cole", meta: "Cystic Acne" },
];

export const cta = {
  title: "Your healthiest skin starts with a clearer decision.",
  text: "Tell us what concerns you. We'll help identify the right questions, the most effective treatment path, and a practical plan tailored to your skin.",
  image: `${IMG}/RCcp6suaadhrjXkc39Wlo3hg.png?width=1672&height=941`,
};

export const footer = {
  tagline: "Clear priorities. Practical systems. Measurable progress.",
  explore: ["About", "Services", "Case Studies", "Insights"],
  contact: ["Contact", "Book a call", "FAQ"],
};

// Structure taken from the Framer contact page. The original still has template (CONSOLEV) emails/address,
// so only the phone (from the WhatsApp link) is real — replace the rest with the clinic's real details.
export const contact = {
  eyebrow: "Contact Riddhi Clinic",
  title: "Let\u2019s talk about what comes next.",
  text: "Tell us a little about your skin concerns and when you would like to visit. We\u2019ll review your request and get back to you.",
  details: [
    { label: "Phone", value: "+91 99297 02419", href: "tel:+919929702419" },
    { label: "Office hours", value: "Monday\u2013Friday,9:00 AM\u20135:00 PM" },
    { label: "Location", value: "Vapi - GIDC, Gujarat, India",},
  ],
  formTitle: "Book an appointment.",
  success: "Thank you for reaching out. The Riddhi Clinic team will confirm your appointment using the details you provided.",
  
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.5245104105506!2d72.96492107447679!3d20.319939411747907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0cc3e77eb52f5%3A0x32dba6565c367725!2sRiddhi%20homeopathy%20clinic%20dadra!5e0!3m2!1sen!2sin!4v1796803848297!5m2!1sen!2sin",

  
};

// Structure from the Framer About page. The original copy is consulting-template text, so the wording is adapted for the clinic.
export const about = {
  eyebrow: "About Riddhi Clinic",
  title: "Built to bring clarity to skin care decisions.",
  text: "We partner with patients who want to move forward with confidence, without unnecessary layers, jargon, or complexity.",
  image1: `${IMG}/UKFZW8JfqGOlt0ztpVduleqJnuI.jpg?width=2000&height=1125`,
  label: "How we measure progress",
  heading: "Success,\ndefined",
  headingItalic:"together.",
  body: "We define success around each patient\u2019s needs. Depending on the concern, that may mean clearer skin, fewer flare-ups, a treatment plan you understand, or steady progress over time. We agree on realistic goals with each patient rather than relying on generic promises.",
  image2: `${IMG}/7uF4RBgGJl5VEyY1TWYHrHkgo.jpg?width=2000&height=1330`,
  cta: {
    title: "Let\u2019s make skin care feel manageable.",
    text: "If you are ready for clearer direction and a care plan that fits your skin, we would welcome a conversation.",
    button: "Start a Conversation",
  },
};

export const faq = {
  eyebrow: "FAQ",
  title: "Answers to the questions we hear most.",
  text: "Everything you might want to know before your first visit. If your question isn\u2019t here, we\u2019re happy to help.",
  sideNote: "Still have a question? Message us on WhatsApp or request an introductory call.",
  sideButton: "Request a Call",
  items: [
    {
      q: "How do I know which treatment is right for my skin?",
      a: "Start with a consultation. We look at your skin, your history and your goals, then explain the options and why we recommend them, so you can choose what fits.",
    },
    {
      q: "What does a typical visit look like?",
      a: "A visit usually includes a conversation about your concerns, an examination of your skin, and a clear plan for what comes next, including any treatment and follow-ups.",
    },
    {
      q: "How long does treatment take?",
      a: "It depends on the condition and the treatment. Some concerns improve within weeks, while others need longer, steady care. We give you a realistic timeline at your consultation.",
    },
    {
      q: "Do you treat all ages and skin types?",
      a: "We see patients of different ages and skin types. Treatment is always tailored to the individual, and we will tell you honestly if another specialist would suit you better.",
    },
    {
      q: "Will you work with my current skincare routine or other doctors?",
      a: "Yes. Please bring details of the products you use and any treatments you are already having, so your plan works alongside them rather than against them.",
    },
    {
      q: "Do you provide follow-up support?",
      a: "Yes. Follow-up visits let us check your progress and adjust your plan, and you can contact the clinic if you have questions along the way.",
    },
    {
      q: "How are fees determined?",
      a: "Fees depend on the consultation and the treatment you need. We explain the costs clearly before you decide to go ahead.",
    },
    {
      q: "How do you measure results?",
      a: "We agree on goals with you at the start, then review your skin at follow-up visits. Progress is measured against those goals rather than generic promises.",
    },
    {
      q: "Is the first consultation a commitment?",
      a: "No. A first consultation is a chance to talk through your concerns and understand your options. There is no obligation to begin treatment.",
    },
    {
      q: "What should I prepare before my first visit?",
      a: "Bring a list of the products you use, any medicines you take, relevant medical history, and the questions you would like answered.",
    },
  ],
  cta: {
    title: "Still have a question?",
    text: "Message us on WhatsApp or request an introductory call.",
    primary: "Book a Consultation",
    secondary: "Message Us",
  },
};

