import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { UcViewGenericObj } from "app/shared/model/uc-view-generic-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-product-view",
  templateUrl: "./product-view.component.html",
  styleUrls: ["./product-view.component.css"],
})
export class ProductViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router: Router) {}

  ngOnInit(): void {
    console.log("Redirect path:", NavigationConstant.PRODUCT_PAGING_UC);
    this.ucViewObj.viewInput = "assets/ucviewgeneric/viewProduct.json";
    console.log(this.ucViewObj.viewInput);
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [
      NavigationConstant.PRODUCT_PAGING_UC,
    ]);
  }
}
