import { RouteInfo } from './sidebar.metadata';
import { CommonConstant } from '../constant/CommonConstant';
import { NavigationConstant } from '../NavigationConstant';
import { PathConstant } from '../PathConstant';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [

  { Path: NavigationConstant.BOOK_PAGING, Title: 'Book Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  { Path: NavigationConstant.LOAN_PAGING, Title: 'Loan Management', Icon: 'ft-user', Class: '', Badge: '', BadgeClass: '', IsExternalLink: false, Submenu: [], Params: [] },
  
];
