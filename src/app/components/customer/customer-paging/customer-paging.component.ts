import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { UcPagingObj } from "app/shared/model/uc-paging-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-customer-paging",
  templateUrl: "./customer-paging.component.html",
  styleUrls: ["./customer-paging.component.css"],
})
export class CustomerPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.inputPagingObj._url = "assets/ucpaging/customer/searchCustomer.json";
    // console.log(this.inputPagingObj);
    this.inputPagingObj.pagingJson =
      "assets/ucpaging/customer/searchCustomer.json";
  }

  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_ADD]);
  }
}
