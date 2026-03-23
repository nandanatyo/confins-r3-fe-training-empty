import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';

@Component({
  selector: 'app-office-paging',
  templateUrl: './office-paging.component.html',
  styleUrls: ['./office-paging.component.css']
})
export class OfficePagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/employee/searchEmployee.json"
    this.inputPagingObj.pagingJson = "./assets/ucpaging/employee/searchEmployee.json"
  }
  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_ADD])
  }
}
