import { RouteInfo } from "./sidebar.metadata";
import { CommonConstant } from "../constant/CommonConstant";
import { NavigationConstant } from "../NavigationConstant";
import { PathConstant } from "../PathConstant";

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  {
    Path: `${PathConstant.ROOM}/${PathConstant.ROOM_PAGING}`,
    Title: "Room List",
    Icon: "ft-user",
    Class: "",
    Badge: "",
    BadgeClass: "",
    IsExternalLink: false,
    Submenu: [],
    Params: [],
  },
];
