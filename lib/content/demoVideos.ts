export interface DemoVideoItem {
  id: string;
  title: string;
  caption: string;
  src: string;
}

export interface DemoVideosContent {
  eyebrow: string;
  heading: string;
  sub: string;
  items: DemoVideoItem[];
  ctaLabel: string;
  ctaHref: string;
  note: string;
}

export const demoVideos: DemoVideosContent = {
  eyebrow: "SEE IT IN ACTION",
  heading: "Watch it work, right now",
  sub: "Three real examples of what we build. Press play, no waiting and no sign-up.",
  items: [
    {
      id: "multi-agent",
      title: "Multi-Agent System in action",
      caption: "Several AI agents working together on one task.",
      src: "/demoVid/RS_MultiAgent.mp4",
    },
    {
      id: "whatsapp-automation",
      title: "WhatsApp Automation in action",
      caption: "Customer messages, replies and follow-ups handled automatically.",
      src: "/demoVid/WA_Auto.mp4",
    },
    {
      id: "live-call",
      title: "Live Call Handling in action",
      caption: "A real customer call answered, qualified and booked automatically.",
      src: "/demoVid/Live_Call.webm",
    },
  ],
  ctaLabel: "Talk to us about yours",
  ctaHref: "/contact",
  note: "Demonstration videos are the property of ORYNTAL. Recording or redistribution is not permitted.",
};
