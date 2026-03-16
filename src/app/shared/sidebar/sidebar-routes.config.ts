import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  {
    Path: NavigationConstant.RESERVATION_MANAGEMENT_TE_PAGING, Title: 'Reservation TE Management',
    Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '',
    IsExternalLink: false, Submenu: [], Params: []
  }
];
