import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-employee-uc-view',
  templateUrl: './employee-uc-view.component.html',
  styleUrls: ['./employee-uc-view.component.css']
})
export class EmployeeUcViewComponent implements OnInit {

  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/ViewEmployee.json'
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_UC_MANAGEMENT]);
  }

}
