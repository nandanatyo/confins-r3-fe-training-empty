import { Component, OnInit } from '@angular/core';
//import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
// import { UcPagingObj } from 'src/app/models/uc-paging-obj.model';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-customer-paging',
  templateUrl: './customer-paging.component.html',
  styleUrls: ['./customer-paging.component.css']
})
export class CustomerPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    // this.inputPagingObj._url = './assets/ucpaging/searchCustomerTraining.json'
    // this.inputPagingObj.pagingJson = './assets/ucpaging/searchCustomerTraining.json'
    this.inputPagingObj._url = './assets/ucpaging/searchCustomerPaging.json'
    this.inputPagingObj.pagingJson = './assets/ucpaging/searchCustomerPaging.json'
  }

  Add(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_ADD])
  }

}
