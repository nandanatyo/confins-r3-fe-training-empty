import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { UcViewGenericObj } from "app/shared/model/uc-view-generic-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-employee-view",
  templateUrl: "./employee-view.component.html",
  styleUrls: ["./employee-view.component.css"],
})
export class EmployeeViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.ucViewObj.viewInput = "./assets/ucviewgeneric/employee/viewEmployee.json";
  }

  back() {
    AdInsHelper.RedirectUrl(
      this.router,
      [NavigationConstant.EMPLOYEE_PAGING],
      {},
    );
  }
}
