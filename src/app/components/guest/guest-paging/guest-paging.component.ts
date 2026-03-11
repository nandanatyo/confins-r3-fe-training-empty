import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

import { AdInsHelper } from 'app/shared/AdInsHelper';

import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';


@Component({
  selector: 'app-guest-paging',
  templateUrl: './guest-paging.component.html',
  styleUrls: ['./guest-paging.component.css']
})
export class GuestPagingComponent implements OnInit {

  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {

    this.inputPagingObj._url = "assets/ucpaging/guest/searchGuest.json";

    this.inputPagingObj.pagingJson = "assets/ucpaging/guest/searchGuest.json";

    this.inputPagingObj.deleteUrl = URLConstant.DeleteGuest;

  }

  Add() {

    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_ADD])

  }

}