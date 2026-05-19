
import { StaticImageData } from "next/image";




//porttfolio col-2 images
import portfolioThumb1 from "../../public/assets/img/home-02/portfolio/1.png";
import portfolioThumb2 from "../../public/assets/img/home-02/portfolio/2.png";
import portfolioThumb3 from "../../public/assets/img/home-02/portfolio/3.png";
import portfolioThumb4 from "../../public/assets/img/home-02/portfolio/4.png";
import portfolioThumb5 from "../../public/assets/img/home-02/portfolio/5.png";
import portfolioThumb6 from "../../public/assets/img/home-02/portfolio/6.png";
import portfolioThumb7 from "../../public/assets/img/home-02/portfolio/7.png";
import portfolioThumb8 from "../../public/assets/img/home-02/portfolio/8.png";
import portfolioThumb9 from "../../public/assets/img/home-02/portfolio/9.jpg";






// Define the portfolio item type
export interface PortfolioDT {
  id: string | number;
  image: StaticImageData;
  categories?: string[];
  year?: string;
  title: string;
  colClass?: string;
  itemClass?: string;
  category?: string;
  hasSpaceLeft?: boolean;
  link: string;
  // New fields for dynamic details
  description?: string;
  client?: string;
  role?: string;
  duration?: string;
  designer?: string;
  sliderImages?: StaticImageData[];
  tags?: string[];
  brandOverview?: {
    title: string;
    text: string[];
    list: string[];
  };
};

// Portfolio data array
const portfolioData: PortfolioDT[] = [
  // ... (previous commented out items omitted for brevity if they were commented out, but keeping existing structure) ...

  {
    id: "olivia-rivers",
    image: portfolioThumb1,
    title: "Olivia Rivers",
    category: "Branding - 2025",
    link: "/portfolio-details/olivia-rivers",
    description: "Our journey has been marked by countless successful projects that not only achieved but surpassed our clients' goals, reinforcing their trust in us as a leading innovator in the digital.",
    client: "Envato",
    role: "Branding",
    duration: "1 July 2025",
    designer: "Aqlova",
    sliderImages: [portfolioThumb2, portfolioThumb3, portfolioThumb4],
    tags: ["Branding", "Brochure", "Flyers", "SEO", "SMM", "Website"],
    brandOverview: {
      title: "Brand overview",
      text: [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden, the not immediately understood.",
        "That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
      ],
      list: [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
      ]
    }
  },
  {
    id: "corporate-branding",
    image: portfolioThumb2,
    title: "Corporate Branding",
    category: "Branding - 2025",
    link: "/portfolio-details/corporate-branding",
    description: "A comprehensive corporate branding project that redefined the company's visual identity and market positioning.",
    client: "TechCorp",
    role: "Identity Design",
    duration: "15 Aug 2025",
    designer: "John Doe",
    sliderImages: [portfolioThumb1, portfolioThumb3, portfolioThumb5],
    brandOverview: {
      title: "Strategy & Design",
      text: [
        "We focused on creating a clean, modern aesthetic that reflects the company's innovative spirit.",
        "The new logo and color palette were designed to be versatile across all media."
      ],
      list: [
        "Logo Design",
        "Brand Guidelines",
        "Stationery"
      ]
    }
  },
  {
    id: "pastel-ladies",
    image: portfolioThumb3,
    title: "Pastel Ladies",
    category: "Branding - 2025",
    link: "/portfolio-details/pastel-ladies",
    description: "An artistic approach to fashion branding, utilizing soft pastel tones and elegant typography.",
    client: "Fashionista",
    role: "Art Direction",
    duration: "20 Sept 2025",
    designer: "Jane Smith",
    sliderImages: [portfolioThumb4, portfolioThumb5, portfolioThumb6],
    brandOverview: {
      title: "Visual Identity",
      text: [
        "The goal was to evoke a sense of femininity and grace through the use of color and texture.",
        "We curated a series of images that perfectly captured the brand's essence."
      ],
      list: [
        "Art Direction",
        "Photography",
        "Social Media"
      ]
    }
  },
  {
    id: "taller-alvarado",
    image: portfolioThumb4,
    title: "Taller Alvarado",
    category: "Branding - 2025",
    link: "/portfolio-details/taller-alvarado",
    description: "Our journey has been marked by countless successful projects that not only achieved but surpassed our clients' goals, reinforcing their trust in us as a leading innovator in the digital.",
    client: "Envato",
    role: "Branding",
    duration: "1 July 2025",
    designer: "Aqlova",
    sliderImages: [portfolioThumb2, portfolioThumb3, portfolioThumb4],
    brandOverview: {
      title: "Brand overview",
      text: [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden, the not immediately understood.",
        "That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
      ],
      list: [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
      ]
    }
  },
  {
    id: "simple-logistics",
    image: portfolioThumb5,
    title: "Simple Logistics",
    category: "Branding - 2025",
    link: "/portfolio-details/simple-logistics",
    description: "Our journey has been marked by countless successful projects that not only achieved but surpassed our clients' goals, reinforcing their trust in us as a leading innovator in the digital.",
    client: "Envato",
    role: "Branding",
    duration: "1 July 2025",
    designer: "Aqlova",
    sliderImages: [portfolioThumb2, portfolioThumb3, portfolioThumb4],
    brandOverview: {
      title: "Brand overview",
      text: [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden, the not immediately understood.",
        "That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
      ],
      list: [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
      ]
    }
  },
  {
    id: "electro-hub",
    image: portfolioThumb6,
    title: "Electro Hub",
    category: "Branding - 2025",
    link: "/portfolio-details/electro-hub",
    description: "Our journey has been marked by countless successful projects that not only achieved but surpassed our clients' goals, reinforcing their trust in us as a leading innovator in the digital.",
    client: "Envato",
    role: "Branding",
    duration: "1 July 2025",
    designer: "Aqlova",
    sliderImages: [portfolioThumb2, portfolioThumb3, portfolioThumb4],
    brandOverview: {
      title: "Brand overview",
      text: [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden, the not immediately understood.",
        "That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
      ],
      list: [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
      ]
    }
  },
  {
    id: "soko-project",
    image: portfolioThumb7,
    title: "Soko Project",
    category: "Branding - 2025",
    link: "/portfolio-details/soko-project",
    description: "Our journey has been marked by countless successful projects that not only achieved but surpassed our clients' goals, reinforcing their trust in us as a leading innovator in the digital.",
    client: "Envato",
    role: "Branding",
    duration: "1 July 2025",
    designer: "Aqlova",
    sliderImages: [portfolioThumb2, portfolioThumb3, portfolioThumb4],
    brandOverview: {
      title: "Brand overview",
      text: [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden, the not immediately understood.",
        "That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
      ],
      list: [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
      ]
    }
  },
  {
    id: "visual-art",
    image: portfolioThumb8,
    title: "Visual Art",
    category: "Branding - 2025",
    link: "/portfolio-details/visual-art",
    description: "Our journey has been marked by countless successful projects that not only achieved but surpassed our clients' goals, reinforcing their trust in us as a leading innovator in the digital.",
    client: "Envato",
    role: "Branding",
    duration: "1 July 2025",
    designer: "Aqlova",
    sliderImages: [portfolioThumb2, portfolioThumb3, portfolioThumb4],
    brandOverview: {
      title: "Brand overview",
      text: [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden, the not immediately understood.",
        "That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
      ],
      list: [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
      ]
    }
  },
  {
    id: "web-interface",
    image: portfolioThumb9,
    title: "Web Interface",
    category: "Branding - 2025",
    link: "/portfolio-details/web-interface",
    description: "Our journey has been marked by countless successful projects that not only achieved but surpassed our clients' goals, reinforcing their trust in us as a leading innovator in the digital.",
    client: "Envato",
    role: "Branding",
    duration: "1 July 2025",
    designer: "Aqlova",
    sliderImages: [portfolioThumb2, portfolioThumb3, portfolioThumb4],
    brandOverview: {
      title: "Brand overview",
      text: [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden, the not immediately understood.",
        "That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
      ],
      list: [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
      ]
    }
  },
];

export default portfolioData;