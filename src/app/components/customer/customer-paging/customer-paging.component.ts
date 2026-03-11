import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { Router } from '@angular/router';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';

@Component({
  selector: 'app-customer-paging',
  templateUrl: './customer-paging.component.html',
  styleUrls: ['./customer-paging.component.css']
})
export class CustomerPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/customer/searchCustomer.json" // define url nya dimana (di struktur foldernya)
    this.inputPagingObj.pagingJson = "./assets/ucpaging/customer/searchCustomer.json"
  }


  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_ADD]);
  }
}
