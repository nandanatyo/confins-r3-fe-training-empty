import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [

  { Path: NavigationConstant.PRODUCT_PAGING, Title: 'Product Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.CUSTOMER_PAGING, Title: 'Customer Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.PRODUCTUC_PAGING, Title: 'ProductUc Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.ORDER_MANAGEMENT_TE_PAGING, Title: 'Order Management TE', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.PRODUCT_MANAGEMENT_TE_PAGING, Title: 'Product Management TE', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] }

];
