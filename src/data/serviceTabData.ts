
import { StaticImageData } from "next/image";

// Import some placeholder images (using portfolio images for now as proxies)
import serviceImg1 from "../../public/assets/img/home-02/portfolio/1.png";
import serviceImg2 from "../../public/assets/img/home-02/portfolio/2.png";
import serviceImg3 from "../../public/assets/img/home-02/portfolio/3.png";
import serviceImg4 from "../../public/assets/img/home-02/portfolio/4.png";

export interface ServiceProcess {
    id: number;
    title: string;
    description: string;
}

export interface ServiceTabDT {
    id: string;
    title: string; // The text on the tab button
    heading: string; // The main text on the right
    features: { col1: string[]; col2: string[] }; // Two columns of features
    images: StaticImageData[]; // Two images
    bottomDescription: string;
    process: ServiceProcess[];
}

const serviceTabData: ServiceTabDT[] = [
    {
        id: "web-design",
        title: "Web Design",
        heading: "From 2004, We Have Harvest More Of A Thirties Of Price, Who Are There Guarantee That Welet's Give THE Best Has Each Project.",
        features: {
            col1: ["UI/UX Design", "Brand Development", "Front-end Development"],
            col2: ["App Design", "Copywriting", "Shopify Development"],
        },
        images: [serviceImg1, serviceImg2],
        bottomDescription: "Out of love for stylish & functional WP themes and for taking pride to support you.",
        process: [
            {
                id: 1,
                title: "Development",
                description: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings which I enjoy with my whole heart.",
            },
            {
                id: 2,
                title: "Concept Design",
                description: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings which I enjoy with my whole heart.",
            },
            {
                id: 3,
                title: "Implementation",
                description: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings which I enjoy with my whole heart.",
            },
            {
                id: 4,
                title: "Development",
                description: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings which I enjoy with my whole heart.",
            },
            {
                id: 5,
                title: "Concept Design",
                description: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings which I enjoy with my whole heart.",
            },
            {
                id: 6,
                title: "Implementation",
                description: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings which I enjoy with my whole heart.",
            },
        ],
    },
    {
        id: "product-design",
        title: "Product Design",
        heading: "We Create User-Centric Products That Solve Real World Problems With Innovative Design Solutions.",
        features: {
            col1: ["User Research", "Prototyping", "Interaction Design"],
            col2: ["Mobile Apps", "Web Apps", "Design Systems"],
        },
        images: [serviceImg3, serviceImg4],
        bottomDescription: "Designing products that precise functionality with stunning aesthetics.",
        process: [
            {
                id: 7,
                title: "Research",
                description: "Understanding the user needs and market requirements to build a solid foundation.",
            },
            {
                id: 8,
                title: "Prototyping",
                description: "Creating interactive models to test and refine the user experience.",
            },
            {
                id: 9,
                title: "Testing",
                description: "Rigorous usability testing to ensure the product is intuitive and effective.",
            },
        ],
    },
    {
        id: "web-development",
        title: "Web Development",
        heading: "Building Robust And Scalable Web Applications Using The Latest Technologies And Best Practices.",
        features: {
            col1: ["Frontend Dev", "Backend Dev", "API Integration"],
            col2: ["CMS", "E-commerce", "Performance Optimization"],
        },
        images: [serviceImg2, serviceImg1],
        bottomDescription: "Code that is as beautiful as the design it brings to life.",
        process: [
            {
                id: 10,
                title: "Architecture",
                description: "Planning the structure and technology stack for scalability and performance.",
            },
            {
                id: 11,
                title: "Coding",
                description: "Writing clean, efficient, and maintainable code.",
            },
            {
                id: 12,
                title: "Deployment",
                description: "Launching the application securely and ensuring smooth operation.",
            },
        ],
    },
    {
        id: "branding",
        title: "Branding",
        heading: "Crafting Unique Brand Identities That Resonate With Your Audience And Stand Out In The Market.",
        features: {
            col1: ["Logo Design", "Brand Strategy", "Visual Identity"],
            col2: ["Packaging", "Marketing Materials", "Brand Guidelines"],
        },
        images: [serviceImg4, serviceImg3],
        bottomDescription: "Your brand is your story. Let us help you tell it correctly.",
        process: [
            {
                id: 13,
                title: "Discovery",
                description: "Uncovering the core values and mission of your brand.",
            },
            {
                id: 14,
                title: "Visual Design",
                description: "Creating the visual elements that represent your brand.",
            },
            {
                id: 15,
                title: "Launch",
                description: "Introducing your new brand identity to the world.",
            },
        ],
    },
];

export default serviceTabData;
