"use client";

import WordDrum, { type DrumItem } from "@/components/ui/word-drum";

const RESOURCE_LIBRARY_ITEMS: DrumItem[] = [
  {
    src: "/images/resources/1r.png",
    alt: "Webinars & Learning",
    title: "Webinars & Learning",
    caption:
      "Discover educational webinars, expert-led sessions and knowledge-sharing opportunities.",
  },
  {
    src: "/images/resources/2r.png",
    alt: "Education & Development – WIPA Academy",
    title: "Education & Development – WIPA Academy",
    caption:
      "Explore professional courses, masterclasses and specialist IP training programmes.",
  },
  {
    src: "/images/resources/3r.png",
    alt: "Publications",
    title: "Publications",
    caption:
      "Access The Women’s IP World Annual, The Global IP Magazine and The IP Tech & Innovation Services Annual.",
  },
  {
    src: "/images/resources/4r.png",
    alt: "Articles & Insights",
    title: "Articles & Insights",
    caption:
      "Explore expert commentary, thought leadership and perspectives from IP professionals worldwide.",
  },
  {
    src: "/images/resources/5r.png",
    alt: "IP News & Updates",
    title: "IP News & Updates",
    caption:
      "Stay informed about global IP news, legal developments and industry updates.",
  },
  {
    src: "/images/resources/6r.png",
    alt: "Research & Reports",
    title: "Research & Reports",
    caption:
      "Access research papers, industry reports, market analysis and emerging trends.",
  },
  {
    src: "/images/resources/7r.png",
    alt: "Guides & Toolkits",
    title: "Guides & Toolkits",
    caption:
      "Explore practical guides, templates, checklists and specialist IP resources.",
  },
  {
    src: "/images/resources/8r.png",
    alt: "Career & Leadership",
    title: "Career & Leadership",
    caption:
      "Access resources supporting career progression, leadership, personal branding and executive development.",
  },
  {
    src: "/images/resources/9r.png",
    alt: "In-House Counsel Hub",
    title: "In-House Counsel Hub",
    caption:
      "Discover dedicated resources, practical guidance and insights tailored to corporate IP professionals.",
  },
  {
    src: "/images/resources/10r.png",
    alt: "Podcasts & Conversations",
    title: "Podcasts & Conversations",
    caption:
      "Listen to expert interviews, industry discussions and conversations with IP professionals.",
  },
  {
    src: "/images/resources/11r.png",
    alt: "IP Services",
    title: "IP Services",
    caption:
      "Discover specialist IP service providers, technology solutions and professional support services.",
  },
  {
    src: "/images/resources/12r.png",
    alt: "IP Firms",
    title: "IP Firms",
    caption:
      "Explore a searchable international directory of IP law firms and practices across jurisdictions.",
  },
  {
    src: "/images/resources/13r.png",
    alt: "Wellness & Wellbeing",
    title: "Wellness & Wellbeing",
    caption:
      "Access wellbeing resources, Budding Minds, mindfulness activities and guided breathing exercises.",
  },
];

type Props = {
  onOpenMenu?: () => void;
};

export default function FeaturesResourceLibrary({ onOpenMenu }: Props) {
  return (
    <WordDrum
      items={RESOURCE_LIBRARY_ITEMS}
      spacing={18}
      label="WIPA · Resource Library"
      onOpenMenu={onOpenMenu}
    />
  );
}
