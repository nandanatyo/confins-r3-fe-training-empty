import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model'
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-employee-view',
  templateUrl: './employee-view.component.html',
  styleUrls: ['./employee-view.component.css']
})
export class EmployeeViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewEmployee.json';
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_MANAGEMENT])
  }

}
