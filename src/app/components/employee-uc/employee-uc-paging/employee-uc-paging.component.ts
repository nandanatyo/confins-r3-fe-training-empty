import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-employee-uc-paging',
  templateUrl: './employee-uc-paging.component.html',
  styleUrls: ['./employee-uc-paging.component.css']
})
export class EmployeeUcPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/employee/SearchEmployee.json"
    this.inputPagingObj.pagingJson = "./assets/ucpaging/employee/SearchEmployee.json"
  }

  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_UC_ADD_EDIT]);
  }

}
