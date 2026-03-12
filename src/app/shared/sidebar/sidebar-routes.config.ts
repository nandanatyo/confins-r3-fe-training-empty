import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [

  {
    Path: NavigationConstant.PRODUCT_MANAGEMENT, Title: 'Product Management', Icon: 'ft-user',
    Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu:[], Params:[]
  },

  {
    Path: NavigationConstant.CUSTOMER_MANAGEMENT, Title: 'Customer Management', Icon: 'ft-user',
    Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: []
  },
  {
    Path: NavigationConstant.PRODUCT_UC_PAGING, Title: 'Product UC Management',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '',
    IsExternalLink: false, Submenu: [], Params: []
  },
  {
    Path: NavigationConstant.ORDER_MANAGEMENT_TE, Title: 'Order TE Management',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '',
    IsExternalLink: false, Submenu: [], Params: []
  },
  {
    Path: NavigationConstant.PRODUCT_MANAGEMENT_TE, Title: 'Product TE Management',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '',
    IsExternalLink: false, Submenu: [], Params: []
  }
];
