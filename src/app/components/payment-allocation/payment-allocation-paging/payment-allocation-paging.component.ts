import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { UcPagingObj } from "app/shared/model/uc-paging-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-payment-allocation-paging",
  templateUrl: "./payment-allocation-paging.component.html",
  styleUrls: [],
})
export class PaymentAllocationPagingComponent implements OnInit {
  PageName: string;
  inputPagingObj: UcPagingObj = new UcPagingObj();
  
    constructor(private router: Router) {
      this.PageName = "Oba_paging";
    }
  
    ngOnInit(): void {
      this.inputPagingObj._url = "./assets/ucpaging/payment-allocation/searchPaymentAllocation.json";
      this.inputPagingObj.pagingJson = "./assets/ucpaging/payment-allocation/searchPaymentAllocation.json";
    }
  
    // Handler = {
    //   callback: ($event) => this.Callback($event),
    // };
  
    // Callback(ev) {
    //   console.log(this.PageName + " " + ev);
    // }
  
    Add(){
      AdInsHelper.RedirectUrl(this.router, [NavigationConstant.PA_ADD_EDIT]);
    }
}
