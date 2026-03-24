import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-employee-management-paging',
  templateUrl: './employee-management-paging.component.html',
  styleUrls: ['./employee-management-paging.component.css']
})
export class EmployeeManagementPagingComponent implements OnInit {
 inputPagingObj : UcPagingObj = new   UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "assets/ucpaging/Employee/searchEmployee.json";
    this.inputPagingObj.pagingJson = "assets/ucpaging/Employee/searchEmployee.json";
    }

  Add(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_DETAIL]);
  }
}
