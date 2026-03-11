import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { UcViewGenericObj } from "app/shared/model/uc-view-generic-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-guest-view",
  templateUrl: "./guest-view.component.html",
  styleUrls: ["./guest-view.component.css"],
})
export class GuestViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.ucViewObj.viewInput = "./assets/ucviewgeneric/viewGuest.json";
  }

  back() {
    AdInsHelper.RedirectUrl(
      this.router,
      [NavigationConstant.GUEST_PAGING],
      {},
    );
  }
}
