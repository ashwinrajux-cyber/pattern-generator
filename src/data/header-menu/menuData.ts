import { MenuItem } from "@/types/menu-d-t";
import MegaMenuThumb from "../../../public/assets/img/menu/menu-1.png";

const headerMenuData: MenuItem[] = [
  {
    id: 1,
    hasDropdown: false,
    active: true,
    // megaMenu: true,
    // children: true,
    title: "Home",
    // pluseIncon: true,
    link: "/",

  },
  {
    id: 2,
    active: true,
    // children: true,
    title: "About",
    // pluseIncon: true,
    link: "/about-us",
    // smallMenu: true,
  },
  {
    id: 3,
    hasDropdown: false,
    active: true,
    // children: true,
    title: "Services",
    // pluseIncon: true,
    // mediumMenu: true,
    link: "/service",

  },
  {
    id: 4,
    hasDropdown: false,
    active: true,
    // megaMenu: false,
    // children: true,
    title: "Works",
    // pluseIncon: true,
    link: "/work",

  },
  {
    id: 5,
    hasDropdown: false,
    active: true,
    // megaMenu: false,
    // children: true,
    title: "Case Study ",
    // pluseIncon: true,
    link: "/case-study",

  },
  {
    id: 6,
    hasDropdown: false,
    active: true,
    // megaMenu: false,
    // children: true,
    title: "Blogs",
    // pluseIncon: true,
    link: "/blog-grid-light",

  },
  {
    id: 7,
    hasDropdown: false,
    active: true,
    // megaMenu: false,
    // children: true,
    title: "Contact Us",
    // pluseIncon: true,
    link: "/contact-creative",

  }
];
export default headerMenuData;

