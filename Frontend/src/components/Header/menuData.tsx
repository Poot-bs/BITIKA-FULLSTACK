import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    titleKey: "header.home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    titleKey: "header.about",
    path: "/about",
    newTab: false,
  },
  {
    id: 3,
    title: "Services",
    titleKey: "header.services",
    path: "/pricing",
    newTab: false,
  },
  {
    id: 4,
    title: "Products",
    titleKey: "header.products",
    path: "/products",
    newTab: false,
  },
  {
    id: 5,
    title: "Contact",
    titleKey: "header.contact",
    path: "/contact",
    newTab: false,
  },
  {
    id: 6,
    title: "Pages",
    titleKey: "header.pages",
    newTab: false,
    submenu: [
      {
        id: 61,
        title: "About Page",
        titleKey: "header.about",
        path: "/about",
        newTab: false,
      },
      {
        id: 62,
        title: "Services Page",
        titleKey: "header.services",
        path: "/pricing",
        newTab: false,
      },
      {
        id: 63,
        title: "Products Page",
        titleKey: "header.products",
        path: "/products",
        newTab: false,
      },
      {
        id: 64,
        title: "Contact Page",
        titleKey: "header.contact",
        path: "/contact",
        newTab: false,
      },
      {
        id: 66,
        title: "Sign Up Page",
        titleKey: "header.signup",
        path: "/signup",
        newTab: false,
      },
      {
        id: 67,
        title: "Sign In Page",
        titleKey: "header.signin",
        path: "/signin",
        newTab: false,
      },
      {
        id: 68,
        title: "Error Page",
        titleKey: "header.pages",
        path: "/error",
        newTab: false,
      },
    ],
  },
];
export default menuData;
