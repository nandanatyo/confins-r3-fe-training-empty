import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';

@Component({
  selector: 'app-employee-view',
  templateUrl: './employee-view.component.html',
  styleUrls: ['./employee-view.component.css']
})
export class EmployeeViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Arahin ke JSON config punya Employee View
    this.ucViewObj.viewInput = './assets/ucviewgeneric/viewEmployee.json';
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }
}
