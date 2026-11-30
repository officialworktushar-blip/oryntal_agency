export type Mode = "omnichannel" | "voice";

export type OmniAgent = {
  id: string;
  name: string;
  tier: "entry" | "flagship" | "mid";
  bestFor: string;
  setup: number;
  monthly: number;
  badge: string;
  channels: string[];
  features: string[];
};

export type VoiceAgent = {
  id: string;
  name: string;
  setup: number;
  monthly: number;
  minutes: number;
  inbound: string;
  outbound: string;
  features: string[];
};

export type Industry = {
  id: string;
  label: string;
  short: string;
  omni: OmniAgent[];
  voice: VoiceAgent;
};

const omniChannels = {
  social: ["WhatsApp", "Instagram DM", "FB Messenger", "Reddit Listener"],
};

export const INDUSTRIES: Industry[] = [
  {
    id: "clinics",
    label: "Healthcare Clinics",
    short: "Clinics",
    omni: [
      {
        id: "patientpulse",
        name: "PatientPulse Social Desk",
        tier: "entry",
        bestFor: "Clinics that live on Instagram & WhatsApp enquiries",
        setup: 19999,
        monthly: 7999,
        badge: "Less than 1 Receptionist's Salary",
        channels: omniChannels.social,
        features: [
          "24/7 Inquiry Responder (shares price range & location)",
          "Pre-Consultation Collector (name, age, issue synced to CRM)",
        ],
      },
      {
        id: "cliniccare",
        name: "ClinicCare FrontDesk AI",
        tier: "flagship",
        bestFor: "Multi-specialty clinics losing calls during peak hours",
        setup: 40000,
        monthly: 17000,
        badge: "Replaces a full front-desk + telecaller team",
        channels: ["AI Voice Calls", "WhatsApp", "IG DM", "FB Messenger", "Google Business Chat"],
        features: [
          "Patient Triage Agent (routes to right specialist)",
          "Real-Time Calendar Slot-Booking Agent",
          "Post-Visit Care & Review Agent",
        ],
      },
      {
        id: "treattrack",
        name: "TreatTrack Quote & Stock AI",
        tier: "mid",
        bestFor: "Clinics with pending treatment quotes & inventory",
        setup: 28000,
        monthly: 11999,
        badge: "Recovers stuck ₹30k–₹1.5L quotes",
        channels: ["WhatsApp", "IG DM", "Outbound Reminder Calls", "Inventory Sync"],
        features: [
          "Treatment Quote-Chaser (₹30k–₹1.5L pending quotes)",
          "24h/2h No-Show Prevention Agent",
          "Consumable Stock & Expiry Alert Agent",
        ],
      },
    ],
    voice: {
      id: "clinicring",
      name: "ClinicRing VoiceDesk AI",
      setup: 30000,
      monthly: 12999,
      minutes: 1200,
      inbound:
        "Picks up busy/after-hours calls in 2 rings, captures symptoms & books doctor slots",
      outbound:
        "24-hr prior appointment confirmation calls + 48-hr follow-up calls on unbooked treatment quotes",
      features: [
        "Zero WhatsApp/Meta API needed — pure telephony",
        "Hindi + English voice, clinic-branded greeting",
        "Books directly into your doctor calendar",
        "Call recordings & transcripts to your dashboard",
      ],
    },
  },
  {
    id: "real-estate",
    label: "Real Estate",
    short: "Real Estate",
    omni: [
      {
        id: "propdesk",
        name: "PropDesk 24x7 Chat AI",
        tier: "entry",
        bestFor: "Brokers & builders fielding portal & social enquiries",
        setup: 19999,
        monthly: 7999,
        badge: "Less than 1 Receptionist's Salary",
        channels: ["WhatsApp", "Instagram DM", "Facebook Messenger"],
        features: [
          "Budget Inventory Matcher (shows 2–3 best options)",
          "Preferred Callback Scheduler synced to CRM",
        ],
      },
      {
        id: "sitevisit",
        name: "SiteVisit Closer AI",
        tier: "flagship",
        bestFor: "Developers & brokers who live on site visits",
        setup: 40000,
        monthly: 17000,
        badge: "Never lose a hot portal lead again",
        channels: ["AI Voice Calling", "WhatsApp", "IG DM", "FB Messenger", "99acres/Meta Lead Sync"],
        features: [
          "30-Second Speed Caller (instant qualification)",
          "Junk-Filter Agent (filters non-serious budgets)",
          "Site-Visit Coordinator (Google Maps pin, brochure & slot)",
        ],
      },
      {
        id: "brokerbridge",
        name: "BrokerBridge Nurture AI",
        tier: "mid",
        bestFor: "Long-cycle property sales & EOI follow-ups",
        setup: 28000,
        monthly: 11999,
        badge: "Nurtures leads for months, automatically",
        channels: ["WhatsApp", "IG", "FB", "Reddit Housing Queries", "CRM"],
        features: [
          "Brochure, RERA & Floor-Plan Agent",
          "Long-Cycle Price/EOI Drip Agent",
          "Hot-Lead Closer Handoff with call summary",
        ],
      },
    ],
    voice: {
      id: "realtydial",
      name: "RealtyDial Speed-Caller AI",
      setup: 35000,
      monthly: 14999,
      minutes: 1500,
      inbound:
        "Answers portal/ad calls 24/7, qualifies budget/BHK/location & routes hot buyers",
      outbound:
        "15-sec instant call on new portal/Meta leads + auto-retry + visit-day morning confirmation calls",
      features: [
        "Zero WhatsApp/Meta API needed — pure telephony",
        "Hindi + English + regional voice options",
        "Instant speed-to-lead on every portal enquiry",
        "Call recordings & transcripts to your dashboard",
      ],
    },
  },
  {
    id: "auto",
    label: "Auto & Detailing",
    short: "Auto",
    omni: [
      {
        id: "detaildesk",
        name: "DetailDesk Insta-to-Bay AI",
        tier: "entry",
        bestFor: "Detailing studios & garages growing on Instagram",
        setup: 19999,
        monthly: 7999,
        badge: "Less than 1 Receptionist's Salary",
        channels: ["Instagram (Reels Comments + DM)", "WhatsApp", "FB Messenger", "Reddit (CarsIndia)"],
        features: [
          "Reel \"Price?\" Comment Catcher",
          "Car-Segment Quote Agent (Hatchback/SUV/Luxury) & Studio Visit Booker",
        ],
      },
      {
        id: "baymaster",
        name: "BayMaster Workshop AI",
        tier: "flagship",
        bestFor: "Workshops juggling calls, bays & parts inventory",
        setup: 40000,
        monthly: 17000,
        badge: "Books bays while you work under a car",
        channels: ["AI Voice Calls", "WhatsApp", "IG DM", "FB", "Spare-Parts/PPF Inventory Sync"],
        features: [
          "Car & Service Estimator Agent",
          "Bay-Slot Scheduler",
          "Spare Parts & PPF Roll Stock Leakage Tracker",
        ],
      },
      {
        id: "garageguard",
        name: "GarageGuard Retention AI",
        tier: "mid",
        bestFor: "Garages losing customers between service visits",
        setup: 25000,
        monthly: 10999,
        badge: "Turns one-time jobs into repeat revenue",
        channels: ["WhatsApp", "Outbound AI Reminder Calls", "Instagram DM"],
        features: [
          "Live Job-Card Status Updater",
          "6-Month Ceramic/Service Renewal Agent",
          "Google Review & Referral Agent",
        ],
      },
    ],
    voice: {
      id: "garagevoice",
      name: "GarageVoice Call-Bay AI",
      setup: 25000,
      monthly: 10999,
      minutes: 1000,
      inbound:
        "Handles calls when floor is noisy/busy, captures car model & PPF/service need, books bay slot",
      outbound:
        "Car-ready pickup voice alerts + 6-month ceramic/periodic service renewal calls",
      features: [
        "Zero WhatsApp/Meta API needed — pure telephony",
        "Hindi + English voice, workshop-branded greeting",
        "Books directly into your bay calendar",
        "Call recordings & transcripts to your dashboard",
      ],
    },
  },
  {
    id: "study-abroad",
    label: "Study Abroad",
    short: "Study Abroad",
    omni: [
      {
        id: "edulead",
        name: "EduLead Smart Qualifier",
        tier: "entry",
        bestFor: "Education consultancies on Instagram & Facebook",
        setup: 19999,
        monthly: 7999,
        badge: "Less than 1 Receptionist's Salary",
        channels: ["Instagram (Comments + DM)", "Facebook Messenger", "WhatsApp"],
        features: [
          "Stream-Wise Brochure & Scholarship Matcher",
          "Parent-Friendly Inquiry Summary & Callback Booker",
        ],
      },
      {
        id: "admitpilot",
        name: "AdmitPilot Counselor AI",
        tier: "flagship",
        bestFor: "High-ticket consultancies chasing intakes & SOPs",
        setup: 40000,
        monthly: 17000,
        badge: "Qualifies leads like a senior counselor",
        channels: ["AI Voice Calls", "WhatsApp", "IG DM", "FB", "Reddit Study Intent Monitor"],
        features: [
          "Eligibility Profiler (CGPA, IELTS/GRE, budget & country)",
          "Senior Counselor Slot Booker",
          "6-Month SOP, Loan & Visa Chaser",
        ],
      },
      {
        id: "intakenurturer",
        name: "IntakeNurturer Multi-Agent",
        tier: "mid",
        bestFor: "Consultancies with webinar & fair lead drop-offs",
        setup: 26000,
        monthly: 11499,
        badge: "Reactivates dead intakes on autopilot",
        channels: ["WhatsApp", "IG", "FB", "Outbound Reminder Calls", "CRM"],
        features: [
          "24/7 Country & Loan FAQ Agent",
          "Webinar/Admission Fair Attendance Booster",
          "Drop-Off Intake Re-Activator",
        ],
      },
    ],
    voice: {
      id: "admitcall",
      name: "AdmitCall Tele-Counselor AI",
      setup: 30000,
      monthly: 12999,
      minutes: 1200,
      inbound:
        "Handles peak-intake call overflow, captures CGPA/IELTS/budget & schedules counselor callbacks",
      outbound:
        "Incomplete application/document chaser calls + webinar/fair 3-hr prior reminder calls",
      features: [
        "Zero WhatsApp/Meta API needed — pure telephony",
        "Hindi + English voice, consultancy-branded greeting",
        "Qualifies and books counselor slots automatically",
        "Call recordings & transcripts to your dashboard",
      ],
    },
  },
  {
    id: "salons",
    label: "Salons & Fitness",
    short: "Salons",
    omni: [
      {
        id: "studiobook",
        name: "StudioBook Social Desk",
        tier: "entry",
        bestFor: "Salons, spas & studios living on DMs",
        setup: 19999,
        monthly: 7999,
        badge: "Less than 1 Receptionist's Salary",
        channels: ["Instagram DM", "Facebook Messenger", "WhatsApp"],
        features: [
          "Visual Service & Package Menu Guide",
          "Instant Slot Booking & Rescheduling Agent",
        ],
      },
      {
        id: "luxechair",
        name: "LuxeChair Concierge AI",
        tier: "flagship",
        bestFor: "Premium salons & boutique fitness studios",
        setup: 40000,
        monthly: 17000,
        badge: "Concierge-grade booking, 24/7",
        channels: ["AI Voice Calls", "WhatsApp", "IG DM", "FB", "Retail/Backbar Inventory Sync"],
        features: [
          "Stylist/Trial-Class Booker",
          "Rush-Hour Call & Cancellation Refill Agent",
          "Backbar & Retail Stock Leakage Alerts",
        ],
      },
      {
        id: "glowloop",
        name: "GlowLoop Membership AI",
        tier: "mid",
        bestFor: "Studios with memberships & retail backbar",
        setup: 25000,
        monthly: 10499,
        badge: "Fills dead slots before they stay empty",
        channels: ["WhatsApp", "IG DM", "Outbound Reminder Calls"],
        features: [
          "Dead-Slot Filler (Tue–Thu afternoons)",
          "Membership & Serum/Shampoo Refill Reminder",
          "Private Feedback Escalation (prevents 1-star reviews)",
        ],
      },
    ],
    voice: {
      id: "salonline",
      name: "SalonLine Voice Concierge",
      setup: 24999,
      monthly: 9999,
      minutes: 800,
      inbound:
        "Answers peak-hour booking calls, shares service pricing & locks stylist/trial-class slots",
      outbound:
        "3-hr prior no-show confirmation calls + membership renewal calls 7 days before expiry",
      features: [
        "Zero WhatsApp/Meta API needed — pure telephony",
        "Hindi + English voice, studio-branded greeting",
        "Books directly into your stylist calendar",
        "Call recordings & transcripts to your dashboard",
      ],
    },
  },
];

export const FAQS = [
  {
    q: "Will the AI sound robotic or handle Indian English & Hinglish?",
    a: "No. Every agent is voice-trained on Indian English and Hinglish conversation patterns, with configurable tone (formal, warm, or sales-y). You approve a live test call before go-live, and the voice, greeting, and scripts are tuned to your brand — not a generic bot.",
  },
  {
    q: "What if I don't want WhatsApp or Instagram and only want phone call handling?",
    a: "Choose the Pure Voice-Only mode for your industry. It handles 100% of inbound and outbound phone calls with bundled calling minutes, requires zero WhatsApp/Meta API setup, and is the fastest to deploy — often live in under a week.",
  },
  {
    q: "How is the monthly maintenance fee justified?",
    a: "The monthly fee covers 24/7 hosting, continuous model improvements, conversation-script updates, CRM sync monitoring, and priority support. It replaces at least one front-desk employee or telecaller — and unlike staff, it never takes leave, never sleeps, and never needs re-training.",
  },
  {
    q: "Are WhatsApp API or calling minute charges included?",
    a: "Official Meta WhatsApp API conversation charges, voice minutes beyond your bundled quota (billed at actuals, typically ₹5–₹6/min), and external CRM subscriptions are billed separately by their providers. Everything else — hosting, AI training, integrations, and dashboard access — is covered by the monthly fee.",
  },
  {
    q: "How long does setup take and what do you need from us?",
    a: "Most teams go live in 5–7 days. We need your service/menu/pricing sheet, FAQs, brand tone, calendar or CRM access, and one kickoff call. Our team handles the AI training, integrations, and testing end-to-end.",
  },
  {
    q: "Can we start with the Entry Social Desk and upgrade to Flagship later?",
    a: "Yes. Entry plans are designed as a low-risk on-ramp. When call volume or lead value grows, you can upgrade to the Flagship team — your data, CRM sync, and trained knowledge carry over, so there's no re-onboarding from scratch.",
  },
];

export function formatINR(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function allOmniAgents(): OmniAgent[] {
  return INDUSTRIES.flatMap((i) => i.omni);
}

export function allVoiceAgents(): VoiceAgent[] {
  return INDUSTRIES.map((i) => i.voice);
}
