import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';

@Component({
  selector: 'app-guestuc-paging',
  templateUrl: './guestuc-paging.component.html',
  styleUrls: ['./guestuc-paging.component.css']
})

export class GuestucPagingComponent implements OnInit {

  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {

    this.inputPagingObj._url = "./assets/ucpaging/guestuc/searchGuestuc.json";
    this.inputPagingObj.pagingJson = "./assets/ucpaging/guestuc/searchGuestuc.json";
    this.inputPagingObj.deleteUrl = URLConstant.DeleteGuest;

  }

  Add() {

    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUESTUC_ADD])

  }

}
