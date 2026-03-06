import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [

  {
    Path: NavigationConstant.ROOM_MANAGEMENT, Title: 'Room Management', Icon: 'ft-user',
    Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: []
  },
];
