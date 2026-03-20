import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [

  { Path: "Customer/NewCustomer", Title: 'New Customer Test', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.BOOK_PAGING, Title: 'Book Paging', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] }
];
