import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  // {
  //   Path: '', Title: 'Training', Icon: 'ft-home', Class: 'has-sub', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [
  //     { Path: NavigationConstant.PRODUCT_PAGING, Title: 'Product', Icon: '', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  //     { Path: NavigationConstant.CUSTOMER_PAGING, Title: 'Customer', Icon: '', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  //   ], Params: []
  // },
  { Path: NavigationConstant.PRODUCT_PAGING, Title: 'Product', Icon: 'ft-box', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.CUSTOMER_PAGING, Title: 'Customer', Icon: 'ft-box', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.CUSTOM_CUSTOMER_PAGING, Title: 'Customer Custom', Icon: 'ft-box', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.ORDER_MANAGEMENT, Title: 'Order Management', Icon: 'ft-shopping-cart', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.TEST_UCADDTOTEMP, Title: 'UcAddToTempTest', Icon: 'ft-box', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.TEST_UCPAGING, Title: 'UcPagingTest', Icon: 'ft-box', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.TEST_UcPaingTETest, Title: 'Customer Custom Test', Icon: 'ft-box', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.TEST_ProductPaging, Title: 'Product Custom', Icon: 'ft-box', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] }
];
