import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-employee-management-view',
  templateUrl: './employee-management-view.component.html',
  styleUrls: ['./employee-management-view.component.css']
})
export class EmployeeManagementViewComponent implements OnInit {
ucViewObj : UcViewGenericObj = new UcViewGenericObj();

  constructor(private router : Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = "assets/ucviewgeneric/viewEmployee.json";

  }

  back(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING])
  }
}