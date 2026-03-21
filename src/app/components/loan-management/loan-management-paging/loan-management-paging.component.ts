import { Component, OnInit } from '@angular/core';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-loan-management-paging',
  templateUrl: './loan-management-paging.component.html',
  styleUrls: ['./loan-management-paging.component.css']
})
export class LoanManagementPagingComponent implements OnInit {
  inputPagingObj : UcPagingObj = new   UcPagingObj();
pageName: string;
  constructor() {
    this.pageName = "Exercise_gilangfh_pagingloan"
  }

  ngOnInit(): void {
   this.inputPagingObj.deleteUrl = URLConstant.DeleteLoan;
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    console.log(ev);
  }

}
