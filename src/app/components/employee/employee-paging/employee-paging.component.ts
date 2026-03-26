import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-employee-paging',
  templateUrl: './employee-paging.component.html',
  styleUrls: ['./employee-paging.component.css']
})
export class EmployeePagingComponent implements OnInit {

  inputPagingObj: UcPagingObj = new UcPagingObj();
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.inputPagingObj._url = "assets/ucpaging/employee/searchEmployee.json";
    // console.log(this.inputPagingObj);
    this.inputPagingObj.pagingJson = "assets/ucpaging/employee/searchEmployee.json";
  }

  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_ADD]);
  }

}
