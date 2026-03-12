import { RouteInfo } from "./sidebar.metadata";
import { CommonConstant } from "../constant/CommonConstant";
import { NavigationConstant } from "../NavigationConstant";

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  {
    Path: NavigationConstant.PRODUCT_MANAGEMENT,
    Title: "Product Management",
    Icon: "ft-user",
    Class: "",
    Badge: "",
    BadgeClass: "",
    IsExternalLink: false,
    Submenu: [],
    Params: [],
  },
  {
    Path: NavigationConstant.PRODUCT_UC_PAGING,
    Title: "Product Management (UC)",
    Icon: "ft-user",
    Class: "",
    Badge: "",
    BadgeClass: "",
    IsExternalLink: false,
    Submenu: [],
    Params: [],
  },
  {
    Path: NavigationConstant.PRODUCT_TE_MANAGEMENT,
    Title: "Product Management (TE)",
    Icon: "ft-user",
    Class: "",
    Badge: "",
    BadgeClass: "",
    IsExternalLink: false,
    Submenu: [],
    Params: [],
  },
  {
    Path: NavigationConstant.CUSTOMER_MANAGEMENT,
    Title: "Customer Management",
    Icon: "ft-user",
    Class: "",
    Badge: "",
    BadgeClass: "",
    IsExternalLink: false,
    Submenu: [],
    Params: [],
  },
  {
    Path: NavigationConstant.ORDER_TE_MANAGEMENT,
    Title: "Order Management (TE)",
    Icon: "ft-user",
    Class: "",
    Badge: "",
    BadgeClass: "",
    IsExternalLink: false,
    Submenu: [],
    Params: [],
  }
];
