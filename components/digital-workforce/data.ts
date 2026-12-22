export type Mode = "full" | "voice";

/* ------------------------------ Mockup specs ------------------------------ */

export type MockupBlock =
  | { t: "in"; label: string; text: string }
  | { t: "out"; label: string; text: string }
  | { t: "call"; label: string; text: string; tone?: "green" | "amber" }
  | { t: "ok"; text: string }
  | { t: "warn"; text: string }
  | { t: "pill"; text: string; tone?: "green" | "amber" | "brand" }
  | { t: "cal"; text: string }
  | { t: "wave" }
  | { t: "stat"; label: string; value: string };

export type Mockup = {
  title: string;
  status: string;
  blocks: MockupBlock[];
};

/* --------------------------------- Plans --------------------------------- */

export type PlanTier = "entry" | "flagship" | "mid";

export type DeskPlan = {
  id: string;
  image?: string;
  name: string;
  tier: PlanTier;
  bestFor: string;
  setup: number;
  monthly: number;
  setupUsd?: string;
  monthlyUsd?: string;
  channels: string[];
  roles: string[];
  mockup: Mockup;
};

export type VoicePlan = {
  id: string;
  name: string;
  setup: number;
  monthly: number;
  setupUsd?: string;
  monthlyUsd?: string;
  minutes: number;
  inbound: string;
  outbound: string;
  roles: string[];
  mockup: Mockup;
};

export type Industry = {
  id: string;
  label: string;
  short: string;
  desk: DeskPlan[];
  voice: VoicePlan;
};

export const INCLUDED_ITEMS = [
  "Monthly Performance Dashboard",
  "Smart Response & Engine Management",
  "Frequent Data & Offer Updates",
  "API Charges Included",
  "Cloud & Hosting Charges Included",
  "24/7 Uptime Monitoring & Instant Fixes",
  "Monthly Conversion Audit & Script Optimization",
];

export const INDUSTRIES: Industry[] = [
  /* ------------------------------- Clinics ------------------------------- */
  {
    id: "clinics",
    label: "Healthcare Clinics",
    short: "Clinics",
    desk: [
      {
        id: "patientpulse",
        image: "/Health_Entry.webp",
        name: "PatientPulse Social Desk",
        tier: "entry",
        bestFor: "Clinics that live on Instagram & WhatsApp enquiries",
        setup: 19999,
        monthly: 7999,
        setupUsd: "$599",
        monthlyUsd: "$349 / mo",
        channels: ["WhatsApp", "IG Comments/DM", "FB Messenger", "Reddit Listener"],
        roles: ["Price & Location Responder", "Pre-Consultation Collector"],
        mockup: {
          title: "PatientPulse Social Desk",
          status: "Live · replying now",
          blocks: [
            { t: "in", label: "Instagram Comment", text: "Implant cost?" },
            {
              t: "out",
              label: "Instant DM Reply",
              text: "Hi! Dental implants start from ₹25k. Share your preferred day for a Bandra consultation?",
            },
            { t: "ok", text: "Consultation details synced to front-desk sheet" },
          ],
        },
      },
      {
        id: "cliniccare",
        image: "/Health_Flagship.webp",
        name: "ClinicCare FrontDesk Pro",
        tier: "flagship",
        bestFor: "Multi-specialty clinics losing calls during peak hours",
        setup: 40000,
        monthly: 17000,
        setupUsd: "$2,499",
        monthlyUsd: "$999 / mo",
        channels: ["Voice Calls", "WhatsApp", "IG DM", "FB Messenger", "Google Chat"],
        roles: ["Patient Triage Specialist", "Slot Booker", "Follow-Up Coordinator"],
        mockup: {
          title: "ClinicCare FrontDesk Pro",
          status: "Live · on a call now",
          blocks: [
            { t: "call", label: "Missed Call", text: "8:42 PM · picked up in 2 rings" },
            { t: "ok", text: "Symptoms noted · Dr. Mehta slot locked" },
            { t: "cal", text: "Tomorrow · 11:30 AM · Consultation confirmed" },
          ],
        },
      },
      {
        id: "treattrack",
        image: "/Health_Growth.webp",
        name: "TreatTrack Quote & Stock Manager",
        tier: "mid",
        bestFor: "Clinics with pending treatment quotes & inventory",
        setup: 28000,
        monthly: 11999,
        setupUsd: "$1,199",
        monthlyUsd: "$549 / mo",
        channels: ["WhatsApp", "IG DM", "Reminder Calls", "Inventory Sync"],
        roles: ["Quote-Chaser", "No-Show Preventer", "Stock Watcher"],
        mockup: {
          title: "TreatTrack Quote & Stock Manager",
          status: "Live · follow-ups running",
          blocks: [
            { t: "ok", text: "₹65,000 Aligner Quote: 48h Follow-Up Sent ✓" },
            { t: "warn", text: "Stock Alert: Hyaluronic Gel below 5 units" },
            { t: "pill", text: "2 no-show reminders scheduled today", tone: "amber" },
          ],
        },
      },
    ],
    voice: {
      id: "clinicring",
      name: "ClinicRing VoiceDesk",
      setup: 30000,
      monthly: 12999,
      setupUsd: "$1,499",
      monthlyUsd: "$649 / mo",
      minutes: 1200,
      inbound:
        "2-ring call pickup, symptom capture & slot booking — even when your front desk is busy",
      outbound:
        "24h confirmation calls + 48h pending-quote follow-up calls, fully automated",
      roles: ["Instant Call Handler", "Slot Booker", "Reminder Caller"],
      mockup: {
        title: "ClinicRing VoiceDesk",
        status: "On a call · 01:12",
        blocks: [
          { t: "wave" },
          { t: "ok", text: "Inbound call answered in 2 rings" },
          { t: "cal", text: "Consultation booked · 24h reminder call scheduled" },
        ],
      },
    },
  },

  /* ----------------------------- Real Estate ----------------------------- */
  {
    id: "real-estate",
    label: "Real Estate",
    short: "Real Estate",
    desk: [
      {
        id: "propdesk",
        image: "/RS_Entry.webp",
        name: "PropDesk 24x7 Desk",
        tier: "entry",
        bestFor: "Brokers & builders fielding portal & social enquiries",
        setup: 19999,
        monthly: 7999,
        setupUsd: "$699",
        monthlyUsd: "$399 / mo",
        channels: ["WhatsApp", "IG DM", "FB Messenger"],
        roles: ["Budget Property Matcher", "Callback Scheduler"],
        mockup: {
          title: "PropDesk 24x7 Desk",
          status: "Live · matching properties",
          blocks: [
            { t: "in", label: "WhatsApp", text: "3BHK under ₹2.5 Cr in Whitefield?" },
            {
              t: "out",
              label: "Instant Reply",
              text: "Here are 2 matching floor plans + RERA PDF — want a site visit slot?",
            },
            { t: "ok", text: "Callback time noted for your team" },
          ],
        },
      },
      {
        id: "sitevisit",
        image: "/RS_Flagship.webp",
        name: "SiteVisit Closer Pro",
        tier: "flagship",
        bestFor: "Developers & brokers who live on site visits",
        setup: 40000,
        monthly: 17000,
        setupUsd: "$2,799",
        monthlyUsd: "$1,199 / mo",
        channels: ["Voice Calls", "WhatsApp", "IG DM", "FB", "99acres/Meta Sync"],
        roles: ["Speed Caller", "Budget Qualifier", "Site-Visit Coordinator"],
        mockup: {
          title: "SiteVisit Closer Pro",
          status: "Live · speed-to-lead active",
          blocks: [
            { t: "call", label: "99acres Lead", text: "Received 9:15 PM · called in 18s" },
            { t: "ok", text: "Qualified: ₹3 Cr buyer · serious intent" },
            { t: "cal", text: "Site Visit locked · Sat 11:00 AM" },
          ],
        },
      },
      {
        id: "brokerbridge",
        image: "/RS_Growth.webp",
        name: "BrokerBridge Nurture Desk",
        tier: "mid",
        bestFor: "Long-cycle property sales & EOI follow-ups",
        setup: 28000,
        monthly: 11999,
        setupUsd: "$1,299",
        monthlyUsd: "$599 / mo",
        channels: ["WhatsApp", "IG", "FB", "Reddit Housing Queries", "CRM"],
        roles: ["Brochure & RERA Sender", "Follow-Up Coordinator", "Hot-Lead Handoff"],
        mockup: {
          title: "BrokerBridge Nurture Desk",
          status: "Live · nurture running",
          blocks: [
            { t: "ok", text: "Day 1: Brochure & RERA sent" },
            { t: "ok", text: "Day 14: New Tower EOI alert triggered" },
            { t: "pill", text: "Re-engaged & assigned to Senior Closer", tone: "green" },
          ],
        },
      },
    ],
    voice: {
      id: "realtydial",
      name: "RealtyDial Speed-Caller",
      setup: 35000,
      monthly: 14999,
      setupUsd: "$1,799",
      monthlyUsd: "$749 / mo",
      minutes: 1500,
      inbound:
        "24/7 portal call qualification — budget, BHK & location captured every time",
      outbound:
        "15-sec instant call on every new lead + auto-retry + visit-day confirmation calls",
      roles: ["Instant Call Handler", "Lead Qualifier", "Visit Confirmer"],
      mockup: {
        title: "RealtyDial Speed-Caller",
        status: "Dialing · speed-to-lead",
        blocks: [
          { t: "call", label: "Meta Form Filled", text: "Auto-called in 15s" },
          { t: "ok", text: "Budget verified: ₹2.2 Cr" },
          { t: "cal", text: "Site visit confirmed · morning slot" },
        ],
      },
    },
  },

  /* --------------------------- Auto & Workshops -------------------------- */
  {
    id: "auto",
    label: "Auto Detailing & Workshops",
    short: "Auto",
    desk: [
      {
        id: "detaildesk",
        image: "/AD_Entry.webp",
        name: "DetailDesk Insta-to-Bay",
        tier: "entry",
        bestFor: "Detailing studios growing on Instagram reels",
        setup: 19999,
        monthly: 7999,
        setupUsd: "$499",
        monthlyUsd: "$279 / mo",
        channels: ["IG Reel Comments/DM", "WhatsApp", "FB", "Reddit (CarsIndia)"],
        roles: ["Reel Price-Catcher", "Quote & Inspection Booker"],
        mockup: {
          title: "DetailDesk Insta-to-Bay",
          status: "Live · catching reel comments",
          blocks: [
            { t: "in", label: "Reel Comment", text: "PPF cost for Creta?" },
            {
              t: "out",
              label: "DM Sent",
              text: "Packages + Free Inspection Slot Tomorrow 12 PM — confirm?",
            },
            { t: "ok", text: "Inspection slot reserved in bay calendar" },
          ],
        },
      },
      {
        id: "baymaster",
        image: "/AD_Flagship.webp",
        name: "BayMaster Workshop Desk",
        tier: "flagship",
        bestFor: "Workshops juggling calls, bays & parts inventory",
        setup: 40000,
        monthly: 17000,
        setupUsd: "$1,999",
        monthlyUsd: "$799 / mo",
        channels: ["Voice Calls", "WhatsApp", "IG DM", "FB", "Parts/PPF Inventory"],
        roles: ["Service Estimator", "Bay-Slot Scheduler", "Stock Tracker"],
        mockup: {
          title: "BayMaster Workshop Desk",
          status: "Live · bays being booked",
          blocks: [
            { t: "ok", text: "BMW X5 Ceramic Inquiry → Bay 2 Reserved 3 PM" },
            { t: "warn", text: "PPF Roll #4: 18% remaining" },
            { t: "pill", text: "3 jobs queued · next free bay 5:30 PM", tone: "brand" },
          ],
        },
      },
      {
        id: "garageguard",
        image: "/AD_Growth.webp",
        name: "GarageGuard Retention Desk",
        tier: "mid",
        bestFor: "Garages losing customers between service visits",
        setup: 25000,
        monthly: 10999,
        setupUsd: "$899",
        monthlyUsd: "$449 / mo",
        channels: ["WhatsApp", "Reminder Calls", "IG DM"],
        roles: ["Job-Card Updater", "Renewal Reminder", "Review Booster"],
        mockup: {
          title: "GarageGuard Retention Desk",
          status: "Live · retention running",
          blocks: [
            {
              t: "out",
              label: "WhatsApp Status",
              text: "Your Audi Q7 Ceramic Coat is curing & ready for pickup at 6 PM ✓",
            },
            { t: "pill", text: "6-month service renewal reminders queued", tone: "green" },
          ],
        },
      },
    ],
    voice: {
      id: "garagevoice",
      name: "GarageVoice Call-Bay",
      setup: 25000,
      monthly: 10999,
      setupUsd: "$1,199",
      monthlyUsd: "$499 / mo",
      minutes: 1000,
      inbound:
        "Floor-busy call pickup & bay booking — captures car model & service need every call",
      outbound:
        "Car-ready pickup alerts + 6-month service renewal calls, on schedule",
      roles: ["Instant Call Handler", "Bay Booker", "Renewal Caller"],
      mockup: {
        title: "GarageVoice Call-Bay",
        status: "Call handled · 02:04",
        blocks: [
          { t: "wave" },
          { t: "ok", text: "Incoming call handled while floor was busy" },
          { t: "cal", text: "Mercedes C-Class Service booked · Fri 10:30 AM" },
        ],
      },
    },
  },

  /* ---------------------------- Study Abroad ----------------------------- */
  {
    id: "study-abroad",
    label: "Study Abroad & Education",
    short: "Study Abroad",
    desk: [
      {
        id: "edulead",
        image: "/SA_Entry.webp",
        name: "EduLead Smart Qualifier",
        tier: "entry",
        bestFor: "Education consultancies on Instagram & Facebook",
        setup: 19999,
        monthly: 7999,
        setupUsd: "$549",
        monthlyUsd: "$299 / mo",
        channels: ["IG Comments/DM", "FB Messenger", "WhatsApp"],
        roles: ["Brochure Matcher", "Callback Scheduler"],
        mockup: {
          title: "EduLead Smart Qualifier",
          status: "Live · qualifying students",
          blocks: [
            {
              t: "in",
              label: "Student DM",
              text: "7.8 CGPA, Budget ₹25L, Germany MS",
            },
            {
              t: "out",
              label: "Instant Reply",
              text: "Shortlist Sent + Counselor Callback Booked — check your WhatsApp!",
            },
            { t: "ok", text: "Parent-friendly summary shared" },
          ],
        },
      },
      {
        id: "admitpilot",
        image: "/SA_Flagship.webp",
        name: "AdmitPilot Counselor Desk",
        tier: "flagship",
        bestFor: "High-ticket consultancies chasing intakes & SOPs",
        setup: 40000,
        monthly: 17000,
        setupUsd: "$2,199",
        monthlyUsd: "$899 / mo",
        channels: ["Voice Calls", "WhatsApp", "IG DM", "FB", "Reddit Study Monitor"],
        roles: ["Profile Qualifier", "Counselor Slot Booker", "SOP & Visa Chaser"],
        mockup: {
          title: "AdmitPilot Counselor Desk",
          status: "Live · intakes being qualified",
          blocks: [
            { t: "ok", text: "Qualified Profile: IELTS 7.5 · MS CS · UK" },
            { t: "cal", text: "Booked with UK Counselor · Tue 5:00 PM" },
            { t: "pill", text: "SOP reminder sequence active", tone: "green" },
          ],
        },
      },
      {
        id: "intakenurturer",
        image: "/SA_Growth.webp",
        name: "IntakeNurturer Suite",
        tier: "mid",
        bestFor: "Consultancies with webinar & fair lead drop-offs",
        setup: 26000,
        monthly: 11499,
        setupUsd: "$999",
        monthlyUsd: "$499 / mo",
        channels: ["WhatsApp", "IG", "FB", "Reminder Calls", "CRM"],
        roles: ["FAQ Desk", "Event Attendance Booster", "Drop-Off Re-Activator"],
        mockup: {
          title: "IntakeNurturer Suite",
          status: "Live · event reminders running",
          blocks: [
            { t: "stat", label: "UK Spot Admission Fair", value: "142 students confirmed" },
            { t: "ok", text: "Auto-reminders sent · attendance up 38%" },
            { t: "pill", text: "12 drop-offs re-activated this week", tone: "brand" },
          ],
        },
      },
    ],
    voice: {
      id: "admitcall",
      name: "AdmitCall Tele-Counselor",
      setup: 30000,
      monthly: 12999,
      setupUsd: "$1,399",
      monthlyUsd: "$599 / mo",
      minutes: 1200,
      inbound:
        "Peak-intake overflow handling & profiling — CGPA, IELTS & budget captured on every call",
      outbound:
        "Incomplete document chaser calls + webinar & fair reminder calls",
      roles: ["Instant Call Handler", "Profile Qualifier", "Document Chaser"],
      mockup: {
        title: "AdmitCall Tele-Counselor",
        status: "Call handled · intake peak",
        blocks: [
          { t: "wave" },
          { t: "ok", text: "Intake call answered · IELTS 7.0 verified" },
          { t: "cal", text: "1-on-1 session scheduled · Thu 6:30 PM" },
        ],
      },
    },
  },

  /* -------------------------- Salons, Spas & Fitness ---------------------- */
  {
    id: "salons",
    label: "Salons, Spas & Fitness",
    short: "Salons",
    desk: [
      {
        id: "studiobook",
        image: "/Salon_Entry.webp",
        name: "StudioBook Social Desk",
        tier: "entry",
        bestFor: "Salons & studios living on Instagram DMs",
        setup: 19999,
        monthly: 7999,
        setupUsd: "$499",
        monthlyUsd: "$249 / mo",
        channels: ["IG DM", "FB Messenger", "WhatsApp"],
        roles: ["Package Guide", "Slot Booker & Rescheduler"],
        mockup: {
          title: "StudioBook Social Desk",
          status: "Live · booking slots",
          blocks: [
            { t: "in", label: "IG DM", text: "Keratin + Haircut available today 4 PM?" },
            {
              t: "out",
              label: "Instant Reply",
              text: "Confirmed with Senior Stylist Kabir — see you at 4 PM!",
            },
            { t: "cal", text: "Today · 4:00 PM · Keratin + Haircut" },
          ],
        },
      },
      {
        id: "luxechair",
        image: "/Salon_Flagship.webp",
        name: "LuxeChair Concierge Desk",
        tier: "flagship",
        bestFor: "Premium salons & boutique fitness studios",
        setup: 40000,
        monthly: 17000,
        setupUsd: "$1,799",
        monthlyUsd: "$749 / mo",
        channels: ["Voice Calls", "WhatsApp", "IG DM", "FB", "Retail/Backbar Stock"],
        roles: ["Stylist Booker", "Cancellation Refill", "Stock Watcher"],
        mockup: {
          title: "LuxeChair Concierge Desk",
          status: "Live · concierge on duty",
          blocks: [
            { t: "warn", text: "4 PM slot cancelled → waitlist checked" },
            { t: "ok", text: "Refilled in 8 mins · zero revenue lost" },
            { t: "warn", text: "Olaplex retail stock running low" },
          ],
        },
      },
      {
        id: "glowloop",
        image: "/Salon_Growth.webp",
        name: "GlowLoop Membership Desk",
        tier: "mid",
        bestFor: "Studios with memberships & retail backbar",
        setup: 25000,
        monthly: 10499,
        setupUsd: "$799",
        monthlyUsd: "$399 / mo",
        channels: ["WhatsApp", "IG DM", "Reminder Calls"],
        roles: ["Dead-Slot Filler", "Refill Reminders", "Feedback Escalation"],
        mockup: {
          title: "GlowLoop Membership Desk",
          status: "Live · filling quiet slots",
          blocks: [
            { t: "out", label: "VIP Offer Sent", text: "Tue 2 PM glow session @ 20% off — 40 members" },
            { t: "stat", label: "Result", value: "9 afternoon slots filled" },
            { t: "pill", text: "Membership renewals reminded this week", tone: "green" },
          ],
        },
      },
    ],
    voice: {
      id: "salonline",
      name: "SalonLine Voice Concierge",
      setup: 24999,
      monthly: 9999,
      setupUsd: "$999",
      monthlyUsd: "$449 / mo",
      minutes: 800,
      inbound:
        "Peak-hour booking call handling — service pricing & stylist slots locked every call",
      outbound:
        "3-hr prior no-show confirmation calls + membership renewal calls before expiry",
      roles: ["Instant Call Handler", "Slot Booker", "No-Show Confirmer"],
      mockup: {
        title: "SalonLine Voice Concierge",
        status: "Reminder call · confirmed",
        blocks: [
          { t: "wave" },
          { t: "ok", text: "3-hr reminder call confirmed" },
          { t: "cal", text: "Ms. Riya arriving at 5:00 PM · facial with Aisha" },
        ],
      },
    },
  },
];

/* ---------------------------------- FAQs ---------------------------------- */

export const FAQS = [
  {
    q: "Will the desk sound robotic or handle Indian English & Hinglish?",
    a: "No. Every desk is tuned on Indian English and Hinglish conversation patterns, with a tone you approve — formal, warm, or sales-focused. You listen to a live test call before go-live, and the greeting, voice, and scripts are built around your brand, not a generic template.",
  },
  {
    q: "What if I don't want WhatsApp or Instagram and only want phone call handling?",
    a: "Switch to the Voice-Only setup for your industry. It handles 100% of inbound and outbound phone calls with bundled calling minutes, needs zero WhatsApp setup, and is the fastest to deploy — often live in under a week.",
  },
  {
    q: "How is the monthly maintenance fee justified?",
    a: "The monthly fee covers 24/7 hosting, continuous response tuning, conversation-script updates, calendar & CRM sync monitoring, and priority support. It replaces at least one front-desk employee or telecaller — and unlike staff, it never takes leave, never sleeps, and never needs re-training.",
  },
  {
    q: "Are calling minutes or messaging charges included in the monthly fee?",
    a: "Voice plans include a bundled calling-minutes quota; extra minutes are billed transparently at actuals. Third-party usage charges — like messaging conversation fees on official business APIs — are billed by their providers. Everything else, including hosting, API and cloud charges, is covered by your monthly plan.",
  },
  {
    q: "How long does setup take and what do you need from us?",
    a: "Most desks go live in 5–7 days. We need your service/menu/pricing sheet, FAQs, brand tone, calendar or CRM access, and one kickoff call. Our team handles training, integrations, and testing end-to-end.",
  },
  {
    q: "Can we start with the Entry plan and upgrade later?",
    a: "Yes. Entry desks are designed as a low-risk start. When call volume or deal value grows, you can upgrade to the Flagship desk — your data, calendar sync, and tuned scripts carry over, so there's no starting from scratch.",
  },
];

/* ------------------------------- Maintenance ------------------------------ */

export const MAINTENANCE_ITEMS = [
  {
    title: "A Monthly Dashboard",
    text: "A clear owner-friendly report on total calls, inquiries, bookings, and pending follow-ups — right on your phone.",
  },
  {
    title: "Smart Language & Engine Management",
    text: "Continuous tuning so replies stay natural, accurate, and aligned with your brand tone — handled by our team, not your staff.",
  },
  {
    title: "Frequent Data Updates",
    text: "Unlimited routine updates to your pricing, doctor/stylist schedules, new projects, intake dates, and offers.",
  },
  {
    title: "API Charges Covered",
    text: "Official integration & platform connectivity charges handled under your monthly plan.",
  },
  {
    title: "Cloud Charges Covered",
    text: "High-speed, secure cloud servers and database uptime included — zero separate server bills.",
  },
  {
    title: "24/7 Uptime Monitoring & Instant Fixes",
    text: "Proactive monitoring so if any third-party app updates, our team fixes it before your desk feels any interruption.",
  },
  {
    title: "Monthly Conversion Audit & Flow Optimization",
    text: "We review missed-opportunity patterns every month and refine your follow-up flows to increase actual bookings.",
  },
];

export const ROI_ROWS: [string, string, string][] = [
  ["Monthly Cost", "₹18,000 – ₹25,000 / person", "₹7,999 – ₹17,000 / full desk"],
  ["Working Hours", "9 AM – 6 PM (misses evenings & Sundays)", "24/7/365 always on"],
  ["Response Time", "15 mins – 4 hours", "Under 15 seconds"],
  ["Attrition & Re-training", "Leaves every 3–6 months", "Zero attrition, consistent tone"],
  ["Channels at Once", "1 call at a time", "Calls + WhatsApp + Instagram + Facebook together"],
];

export function formatINR(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function allVoicePlans(): { industry: Industry; plan: VoicePlan }[] {
  return INDUSTRIES.map((industry) => ({ industry, plan: industry.voice }));
}
