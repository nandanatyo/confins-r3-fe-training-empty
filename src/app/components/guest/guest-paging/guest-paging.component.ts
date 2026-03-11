import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { UcPagingObj } from "app/shared/model/uc-paging-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-guest-paging",
  templateUrl: "./guest-paging.component.html",
  styleUrls: ["./guest-paging.component.css"],
})
export class GuestPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.inputPagingObj._url = "assets/ucpaging/guest/searchGuest.json";
    // console.log(this.inputPagingObj);
    this.inputPagingObj.pagingJson = "assets/ucpaging/guest/searchGuest.json";
  }

  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_ADD]);
  }
}
