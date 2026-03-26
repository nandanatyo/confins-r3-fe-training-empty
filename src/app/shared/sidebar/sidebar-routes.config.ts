import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  {
    Path: NavigationConstant.EMPLOYEE_PAGING, Title: 'Employee Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '',
    IsExternalLink: false, Submenu: [], Params: []
  },
  {
    Path: NavigationConstant.OFFICE_PAGING, Title: 'Office Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '',
    IsExternalLink: false, Submenu: [], Params: []
  }
];
