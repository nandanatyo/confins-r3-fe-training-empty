import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [

  { Path: NavigationConstant.GUEST_MANAGEMENT, Title: 'Guest Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  //{ Path: NavigationConstant.CUSTOMER_MANAGEMENT, Title: 'Customer Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  //{ Path: NavigationConstant.PRODUCT_UC_MANAGEMENT, Title: 'Product UC Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] }
];
