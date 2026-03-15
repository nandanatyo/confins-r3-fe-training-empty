import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  {
    Path: NavigationConstant.PRODUCT_PAGING, Title: 'Product Management',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: []
  },
  {
    Path: NavigationConstant.CUSTOMER_PAGING, Title: 'Customer Management',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: []
  },  
  {
    Path: NavigationConstant.ORDER_MANAGEMENT_TE, Title: 'Order Management TE',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: []
  },  
  {
    Path: NavigationConstant.PRODUCT_MANAGEMENT_TE, Title: 'Product Management TE',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: []
  },  
  {
    Path: NavigationConstant.CUST_MANAGEMENT_TE, Title: 'Customer Management TE',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: []
  },  
];
