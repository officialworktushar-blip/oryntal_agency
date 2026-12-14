// Dates are editable. Replace generic points with real project details when available. Do not add numbers or results unless verified.

export interface CaseFlowStep {
  id: string;
  label: string;
  detail: string;
}

export interface CaseSection {
  heading: string;
  body: string;
  points: string[];
}

export interface CaseStudy {
  slug: string;
  order: number;
  featured: boolean;
  dateISO: string;
  dateLabel: string;
  image: {
    src: string;
    alt: string;
  };
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  scope: string[];
  flow: CaseFlowStep[];
  sections: CaseSection[];
  cta: { label: string; href: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "dooh-advertising-platform",
    order: 1,
    featured: true,
    dateISO: "2026-09-15",
    dateLabel: "Sep 2026",
    image: {
      src: "/DOOH.webp",
      alt: "DOOH advertising platform dashboard for screen and campaign management",
    },
    category: "DOOH advertising platform",
    title: "A DOOH advertising platform for screen and campaign management",
    subtitle:
      "A platform to manage screens, book campaigns, and scale digital out-of-home advertising",
    summary:
      "A platform was needed to manage digital screens and run advertising campaigns without scattered tools. ORYNTAL planned and built a system for screen management, campaign booking, scheduling, and reporting so the business can run digital out-of-home advertising from one place.",
    metaTitle: "DOOH Advertising Platform | ORYNTAL",
    metaDescription:
      "A DOOH advertising platform to manage screens, book campaigns, schedule content, and review reports, built for how digital out-of-home advertising runs.",
    keywords: [
      "DOOH advertising platform",
      "digital out-of-home advertising software",
      "screen management system",
      "campaign booking platform",
      "digital signage management",
      "ad scheduling software",
      "campaign reporting dashboard",
    ],
    scope: [
      "Platform design",
      "Screen management",
      "Campaign booking",
      "Scheduling",
      "Reporting",
      "Admin panel",
    ],
    flow: [
      {
        id: "screens-added",
        label: "Screens added",
        detail: "Screens and their details are added to the platform.",
      },
      {
        id: "campaign-booked",
        label: "Campaign booked",
        detail:
          "An advertiser books a campaign and chooses where it should appear.",
      },
      {
        id: "schedule-set",
        label: "Schedule set",
        detail: "The campaign is placed on a schedule across the selected screens.",
      },
      {
        id: "content-plays",
        label: "Content plays",
        detail: "Approved content plays on screens according to the schedule.",
      },
      {
        id: "reports-reviewed",
        label: "Reports reviewed",
        detail: "Owners review activity and campaign progress in the dashboard.",
      },
    ],
    sections: [
      {
        heading: "The requirement",
        body: "The business needed one place to manage digital screens, take campaign bookings, and scale digital out-of-home advertising without juggling separate tools. Screens, advertisers, schedules, and reporting had to work together as a single operation.",
        points: [
          "Manage every screen and its details from one platform.",
          "Let advertisers book campaigns against available screens.",
          "Keep scheduling, content, and reporting connected.",
          "Support more screens and locations as the business grows.",
        ],
      },
      {
        heading: "How we approached it",
        body: "We started by understanding how screens are run, how campaigns are sold, and who needs access to what. Scope and priorities were defined together, then the structure was tested as a prototype before building in agreed steps. The platform was reviewed with the client throughout and refined as real scenarios came up.",
        points: [
          "Understand the screen and campaign workflow before any build.",
          "Define roles, access, and priorities in the agreed scope.",
          "Prototype the key screens and confirm the structure early.",
          "Build and test in steps, with the client reviewing as we go.",
        ],
      },
      {
        heading: "What we built",
        body: "The platform covers screen management, campaign booking, scheduling, and reporting inside one system. An admin panel handles users, roles, and access, while the advertiser side handles bookings and campaign details. Reports bring activity and campaign progress together for review.",
        points: [
          "A screen management area for adding and maintaining screens.",
          "A campaign booking flow with scheduling across selected screens.",
          "An admin panel for users, roles, and permissions.",
          "A reporting view for campaign and screen activity.",
        ],
      },
      {
        heading: "How it works day to day",
        body: "Advertisers book campaigns and see where they will appear, while the team manages screens and approves content. Schedules keep playback organised, and reports show how campaigns are progressing. The owner runs the operation from the dashboard instead of chasing updates across tools.",
        points: [
          "Advertisers book and track campaigns from their side.",
          "The team adds screens, approves content, and sets schedules.",
          "Playback follows the schedule on each screen.",
          "Owners review progress in the reporting dashboard.",
        ],
      },
      {
        heading: "Why this setup fits",
        body: "A platform built around screens and campaigns fits an advertising business better than a set of disconnected tools. Roles and access keep the team and advertisers working in the right areas, and the structure is ready to extend to more screens and locations later. Extra integrations are scoped as needs grow, and any third-party fees are handled separately.",
        points: [
          "Roles and access keep the operation organised as it grows.",
          "The structure can extend to more screens and locations later.",
          "Extra integrations are defined as scope grows.",
          "Third-party fees, where applicable, are handled separately.",
        ],
      },
    ],
    cta: {
      label: "Plan something similar",
      href: "/contact?interest=three-month-engagement&topic=dooh-advertising-platform",
    },
  },
  {
    slug: "ambulance-healthcare-booking-app",
    order: 2,
    featured: true,
    dateISO: "2026-08-12",
    dateLabel: "Aug 2026",
    image: {
      src: "/Serviceasy.webp",
      alt: "SERVICEASY website and mobile app for ambulance and healthcare bookings",
    },
    category: "Healthcare services",
    title: "Website and mobile app for ambulance and healthcare bookings",
    subtitle:
      "A fast, reliable booking experience for ambulance and healthcare services, built for quick customer response.",
    summary:
      "The business needed a website and mobile app where customers could book ambulance and healthcare services quickly. ORYNTAL planned and built a clear booking flow, with confirmations, team notifications, and status updates so requests do not get lost.",
    metaTitle: "Ambulance Booking App & Healthcare Website | ORYNTAL",
    metaDescription:
      "A healthcare booking website and mobile app for ambulance requests, with clear confirmations, team notifications, and status updates for fast response.",
    keywords: [
      "ambulance booking app",
      "healthcare booking website",
      "mobile app development for healthcare",
      "emergency booking system",
      "ambulance service website",
      "healthcare app with notifications",
      "medical booking platform",
    ],
    scope: [
      "Website",
      "Mobile app",
      "Booking flow",
      "Notifications",
      "Admin panel",
      "User management",
    ],
    flow: [
      {
        id: "request-made",
        label: "Request made",
        detail: "A customer requests an ambulance or healthcare service.",
      },
      {
        id: "booking-confirmed",
        label: "Booking confirmed",
        detail: "The request is confirmed and turned into a booking.",
      },
      {
        id: "team-notified",
        label: "Team notified",
        detail: "The right team is notified to respond.",
      },
      {
        id: "customer-updated",
        label: "Customer updated",
        detail: "The customer receives status updates along the way.",
      },
      {
        id: "service-completed",
        label: "Service completed",
        detail: "The booking is marked complete once the service is done.",
      },
    ],
    sections: [
      {
        heading: "The requirement",
        body: "The business needed a website and mobile app where customers could book ambulance and healthcare services without friction. Requests had to reach the team quickly and customers needed a clear, reliable experience from booking to completion.",
        points: [
          "A clear booking path for ambulance and healthcare services.",
          "Fast delivery of requests to the right team.",
          "Status updates that keep customers informed.",
          "One place to manage bookings and users.",
        ],
      },
      {
        heading: "How we approached it",
        body: "We began by understanding how requests are received, who responds, and where delays usually happen. Scope and priorities were agreed early, and the main booking journey was prototyped before development started. The work was built in steps and tested with the client against real service scenarios.",
        points: [
          "Map how requests and responses actually happen.",
          "Agree the booking scope and priorities first.",
          "Prototype the customer journey and confirm it early.",
          "Build and test in steps with the client involved.",
        ],
      },
      {
        heading: "What we built",
        body: "The build covers a website and mobile app with a shared booking flow for ambulance and healthcare services. Requests trigger notifications to the team, and customers receive status updates as the booking moves forward. An admin panel lets the team manage bookings, services, and user access.",
        points: [
          "A website and mobile app with one booking experience.",
          "A booking flow for ambulance and healthcare services.",
          "Team notifications and customer status updates.",
          "An admin panel for bookings, services, and users.",
        ],
      },
      {
        heading: "How it works day to day",
        body: "Customers make a request and get confirmation, while the team is notified and can act quickly. Customers receive updates as the service progresses, so they are not left guessing. The team manages everything from one panel instead of piecing updates together.",
        points: [
          "Customers book and receive confirmation quickly.",
          "The team is notified and can respond.",
          "Customers see updates as the service moves forward.",
          "The team manages bookings from a single panel.",
        ],
      },
      {
        heading: "Why this setup fits",
        body: "A shared website and app booking flow fits a healthcare service where speed and reliability matter. Roles and access keep the team working in the right areas, and the structure can extend to more services and locations later. Additional integrations are scoped as needs grow, and third-party fees are handled separately.",
        points: [
          "One shared booking flow keeps the experience consistent.",
          "An admin panel keeps bookings and users organised.",
          "The structure can extend to more services and locations.",
          "Extra integrations are scoped as needs grow, with third-party fees separate.",
        ],
      },
    ],
    cta: {
      label: "Plan something similar",
      href: "/contact?interest=three-month-engagement&topic=ambulance-healthcare-booking-app",
    },
  },
  {
    slug: "retail-online-store-whatsapp",
    order: 3,
    featured: false,
    dateISO: "2025-06-10",
    dateLabel: "Jun 2025",
    image: {
      src: "/cs1.webp",
      alt: "Online store with payments and WhatsApp order updates",
    },
    category: "Retail business",
    title: "An online store with payments and WhatsApp order updates",
    subtitle:
      "From a simple requirement to a working store, built around how the business sells.",
    summary:
      "A retail business needed an online store that matched how it actually sells, with payments and order updates customers could trust. ORYNTAL planned and built the store, connected payments, and set up WhatsApp order updates and delivery coordination.",
    metaTitle: "Online Store with Payments & WhatsApp | ORYNTAL",
    metaDescription:
      "An online store built around how a retail business sells, with payment gateway integration, WhatsApp order updates, and delivery coordination.",
    keywords: [
      "e-commerce website development",
      "payment gateway integration",
      "WhatsApp order updates",
      "online store for small business",
      "retail website design",
      "order notification automation",
      "delivery coordination",
    ],
    scope: [
      "Online store",
      "Payments",
      "WhatsApp updates",
      "Product catalogue",
      "Admin panel",
    ],
    flow: [
      {
        id: "customer-orders",
        label: "Customer orders",
        detail: "A customer places an order from the online store.",
      },
      {
        id: "payment-confirmed",
        label: "Payment confirmed",
        detail: "Payment is confirmed through the connected gateway.",
      },
      {
        id: "order-created",
        label: "Order created",
        detail: "The order appears in the admin panel for the team.",
      },
      {
        id: "whatsapp-update-sent",
        label: "WhatsApp update sent",
        detail: "The customer receives an order update on WhatsApp.",
      },
      {
        id: "delivery-arranged",
        label: "Delivery arranged",
        detail: "The team arranges delivery and shares the next update.",
      },
    ],
    sections: [
      {
        heading: "The requirement",
        body: "The business wanted a straightforward online store that matched how it sells, not a generic template. It needed working payments, clear order updates, and a simple way to handle delivery.",
        points: [
          "An online store shaped around the business's products.",
          "Payments that customers can complete with confidence.",
          "Order updates customers can follow.",
          "A simple way for the team to handle delivery.",
        ],
      },
      {
        heading: "How we approached it",
        body: "We started by understanding the products, how sales happen, and what customers ask most often. Scope and priorities were agreed, then the store structure and checkout were prototyped before building. The store was built in steps and tested with the client before launch.",
        points: [
          "Understand the products and how the business sells.",
          "Define the store scope and checkout priorities.",
          "Prototype the store and checkout before building.",
          "Build and test in steps before launch.",
        ],
      },
      {
        heading: "What we built",
        body: "The build covers an online store with a product catalogue, cart, and checkout connected to a payment gateway. Orders flow into an admin panel with order status, and WhatsApp updates keep customers informed. Delivery steps are coordinated from the same place.",
        points: [
          "A product catalogue and cart built around the range.",
          "A checkout connected to a payment gateway.",
          "Order management in an admin panel.",
          "WhatsApp order updates and delivery coordination.",
        ],
      },
      {
        heading: "How it works day to day",
        body: "Customers browse, order, and pay, then receive a WhatsApp update when the order is confirmed. The team sees new orders in the admin panel and moves them through delivery. Status updates keep customers informed without manual follow-ups.",
        points: [
          "Customers browse, order, and pay in one flow.",
          "The team receives orders in the admin panel.",
          "WhatsApp updates keep customers informed.",
          "Delivery is arranged and tracked from the same system.",
        ],
      },
      {
        heading: "Why this setup fits",
        body: "A store built around how the business sells fits a retail operation better than a fixed template. Payments, WhatsApp updates, and delivery sit in one connected flow, and the store can be extended with more products or integrations later. Third-party gateway and messaging fees are handled separately.",
        points: [
          "The store follows the real selling process.",
          "Payments, updates, and delivery stay connected.",
          "More products and features can be added later.",
          "Third-party fees are handled separately.",
        ],
      },
    ],
    cta: {
      label: "Plan something similar",
      href: "/contact?interest=three-month-engagement&topic=retail-online-store-whatsapp",
    },
  },
  {
    slug: "clinic-bookings-reminders",
    order: 4,
    featured: false,
    dateISO: "2025-03-18",
    dateLabel: "Mar 2025",
    image: {
      src: "/cs2.webp",
      alt: "Clinic booking website with automatic appointment reminders",
    },
    category: "Clinic",
    title: "Clinic bookings and automatic reminders",
    subtitle: "Fewer missed appointments and faster replies to patient enquiries.",
    summary:
      "A clinic needed a simpler way to take appointments and keep patients informed. ORYNTAL planned and built online booking with automatic reminders and enquiry replies, so the front desk spends less time on back-and-forth messages.",
    metaTitle: "Clinic Booking System with Automatic Reminders | ORYNTAL",
    metaDescription:
      "A clinic booking system with automatic reminders and faster replies to patient enquiries, built to reduce missed appointments and front-desk effort.",
    keywords: [
      "clinic appointment booking system",
      "automatic appointment reminders",
      "WhatsApp reminders for clinics",
      "patient enquiry automation",
      "clinic booking website",
      "appointment scheduling software",
      "patient communication automation",
    ],
    scope: [
      "Booking",
      "Reminders",
      "Enquiry automation",
      "Patient records",
      "Admin panel",
    ],
    flow: [
      {
        id: "patient-books",
        label: "Patient books",
        detail: "A patient books an appointment through the website.",
      },
      {
        id: "slot-confirmed",
        label: "Slot confirmed",
        detail: "The appointment is confirmed in the clinic's schedule.",
      },
      {
        id: "reminder-sent",
        label: "Reminder sent",
        detail: "A reminder is sent to the patient before the visit.",
      },
      {
        id: "patient-responds",
        label: "Patient confirms or reschedules",
        detail: "The patient confirms, or reschedules if plans change.",
      },
      {
        id: "clinic-prepared",
        label: "Clinic prepared",
        detail: "The clinic sees the final schedule and is ready.",
      },
    ],
    sections: [
      {
        heading: "The requirement",
        body: "The clinic wanted to reduce missed appointments and respond to patient enquiries faster. Booking, reminders, and replies were scattered, which made the front desk hard to keep on top of.",
        points: [
          "A simple way for patients to book appointments.",
          "Reminders that help patients remember their visit.",
          "Faster replies to common patient enquiries.",
          "A clear view of the clinic's schedule.",
        ],
      },
      {
        heading: "How we approached it",
        body: "We began by understanding how appointments are booked and where enquiries usually come from. Scope and priorities were agreed, then the booking and reminder flow was prototyped before building. The system was built in steps and tested with the clinic team before launch.",
        points: [
          "Map how appointments and enquiries are handled.",
          "Agree the booking and reminder priorities.",
          "Prototype the patient journey before building.",
          "Test with the clinic team before launch.",
        ],
      },
      {
        heading: "What we built",
        body: "The build covers an online booking flow with a clear schedule that the clinic can manage. Automatic reminders go out before appointments, and common enquiries get quick automatic replies. An admin panel keeps bookings, patients, and clinic staff organised.",
        points: [
          "An online booking flow for patients.",
          "Automatic reminders before appointments.",
          "Automatic replies to common enquiries.",
          "An admin panel for bookings, patients, and staff.",
        ],
      },
      {
        heading: "How it works day to day",
        body: "Patients book a slot and get confirmation, then receive a reminder before their visit. They can confirm or reschedule without calling, and the clinic sees the updated schedule in one place. The front desk handles fewer repetitive messages.",
        points: [
          "Patients book and receive confirmation.",
          "Reminders go out before each appointment.",
          "Patients confirm or reschedule without calling.",
          "The clinic runs the day from one schedule.",
        ],
      },
      {
        heading: "Why this setup fits",
        body: "A booking and reminder system fits a clinic where time and attention are limited. Automation handles routine reminders and enquiries, so staff can focus on patients, and the setup can extend to more services or locations later. Extra integrations are scoped as needs grow, and third-party messaging fees are handled separately.",
        points: [
          "Automation reduces repetitive front-desk work.",
          "One schedule keeps the clinic organised.",
          "The setup can extend to more services later.",
          "Third-party messaging fees are handled separately.",
        ],
      },
    ],
    cta: {
      label: "Plan something similar",
      href: "/contact?interest=three-month-engagement&topic=clinic-bookings-reminders",
    },
  },
  {
    slug: "wholesale-order-tracking-sourcing",
    order: 5,
    featured: false,
    dateISO: "2024-09-20",
    dateLabel: "Sep 2024",
    image: {
      src: "/cs3.webp",
      alt: "Wholesale order tracking and supplier sourcing system",
    },
    category: "Wholesale business",
    title: "Order tracking and supplier sourcing for a wholesale business",
    subtitle:
      "One place to track orders, chase payments and find the right suppliers.",
    summary:
      "A wholesale business needed one place to track orders, follow up on payments, and find the right suppliers. ORYNTAL planned and built an order system with payment tracking and supplier sourcing support, so the team works from one view instead of spreadsheets.",
    metaTitle: "Wholesale Order Tracking & Sourcing | ORYNTAL",
    metaDescription:
      "A wholesale order tracking system with payment follow-up and supplier sourcing support, built so orders, payments, and suppliers live in one place.",
    keywords: [
      "wholesale order tracking system",
      "supplier sourcing support",
      "payment follow-up automation",
      "B2B order management",
      "wholesale management platform",
      "order and payment tracking",
      "supplier database management",
    ],
    scope: [
      "Order tracking",
      "Payments",
      "Supplier sourcing",
      "Database",
      "Admin panel",
    ],
    flow: [
      {
        id: "order-received",
        label: "Order received",
        detail: "A wholesale order is added to the system.",
      },
      {
        id: "payment-tracked",
        label: "Payment tracked",
        detail: "The team tracks payment status for each order.",
      },
      {
        id: "stock-and-supplier-checked",
        label: "Stock and supplier checked",
        detail: "Stock and supplier options are checked against the order.",
      },
      {
        id: "supplier-sourced",
        label: "Supplier sourced if needed",
        detail: "A suitable supplier is sourced when stock or terms require it.",
      },
      {
        id: "dispatch-arranged",
        label: "Dispatch arranged",
        detail: "The order is prepared and dispatch is arranged.",
      },
    ],
    sections: [
      {
        heading: "The requirement",
        body: "The wholesale business needed one place to track orders, follow up on payments, and find the right suppliers. Details were spread across spreadsheets and messages, which made chasing orders and payments harder than it should be.",
        points: [
          "One view of every order and its status.",
          "Clear tracking of payments and follow-ups.",
          "A reliable way to find suitable suppliers.",
          "Less reliance on scattered spreadsheets.",
        ],
      },
      {
        heading: "How we approached it",
        body: "We started by understanding how orders arrive, how payments are tracked, and how suppliers are found today. Scope and priorities were agreed, then the order and sourcing flow was prototyped before building. The system was built in steps and tested with the client against real order scenarios.",
        points: [
          "Understand the order and payment process first.",
          "Agree the tracking and sourcing priorities.",
          "Prototype the order flow before building.",
          "Test with the client using real scenarios.",
        ],
      },
      {
        heading: "What we built",
        body: "The build covers order tracking with payment status and supplier sourcing support in one system. Orders, payments, and supplier records sit in a connected database instead of separate sheets, and an admin panel lets the team update status as work moves. Payment follow-ups and supplier checks are part of the same flow.",
        points: [
          "Order tracking with clear payment status.",
          "Supplier records kept in a connected database.",
          "An admin panel for updating order status.",
          "Payment follow-up and supplier checks in one flow.",
        ],
      },
      {
        heading: "How it works day to day",
        body: "The team adds or receives an order, tracks payment, and checks stock and suppliers in the same view. When a supplier is needed, the sourcing details are recorded against the order. Dispatch is arranged once payment and supply are clear, so nothing is missed.",
        points: [
          "Orders and payments are reviewed in one view.",
          "Stock and supplier options are checked per order.",
          "Supplier details are recorded against the order.",
          "Dispatch is arranged once payment and supply are clear.",
        ],
      },
      {
        heading: "Why this setup fits",
        body: "One system for orders, payments, and suppliers fits a wholesale business that runs on many moving parts. It reduces duplicate updates and keeps the team working from the same information, and it can be extended to more products or supplier relationships later. Extra integrations are scoped as needs grow, and third-party fees are handled separately.",
        points: [
          "One shared view reduces duplicate updates.",
          "Supplier sourcing sits alongside order tracking.",
          "The system can extend to more products and suppliers.",
          "Third-party fees, where applicable, are separate.",
        ],
      },
    ],
    cta: {
      label: "Plan something similar",
      href: "/contact?interest=three-month-engagement&topic=wholesale-order-tracking-sourcing",
    },
  },
];

export const caseStudyBySlug = (slug: string): CaseStudy | undefined =>
  caseStudies.find((study) => study.slug === slug);

export const sortedCaseStudies = (): CaseStudy[] =>
  [...caseStudies].sort((a, b) => a.order - b.order);
