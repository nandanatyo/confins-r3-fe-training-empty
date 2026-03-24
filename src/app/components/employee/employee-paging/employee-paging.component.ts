import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { AdInsHelper } from 'app/shared/AdInsHelper';

import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';

@Component({
  selector: 'app-employee-paging',
  templateUrl: './employee-paging.component.html',
  styleUrls: ['./employee-paging.component.css']
})
export class EmployeePagingComponent implements OnInit {

  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {

    this.inputPagingObj._url = "assets/ucpaging/employee/searchEmployee.json";

    this.inputPagingObj.pagingJson = "assets/ucpaging/employee/searchEmployee.json";

    //this.inputPagingObj.deleteUrl = URLConstant.DeleteEmployee;

  }

  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_ADD])
  }

}