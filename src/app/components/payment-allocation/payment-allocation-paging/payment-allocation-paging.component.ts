import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-payment-allocation-paging',
  templateUrl: './payment-allocation-paging.component.html',
  styleUrls: ['./payment-allocation-paging.component.css']
})
export class PaymentAllocationPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj()

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = './assets/ucpaging/payment-allocation/searchPaymentAllocation.json',
    this.inputPagingObj.pagingJson = './assets/ucpaging/payment-allocation/searchPaymentAllocation.json'
  }

  Add(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.PAYMENT_ALLOCATION_ADD_EDIT])
  }

}
