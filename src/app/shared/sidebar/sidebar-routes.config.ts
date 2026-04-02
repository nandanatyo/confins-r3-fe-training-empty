import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';
import { PathConstant } from '../PathConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  { Path: NavigationConstant.OBA_PAGING, Title: 'Office Bank Account', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.PA_PAGING, Title: 'Payment Allocation', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.OT_PAGING, Title: 'Other Transaction', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
]