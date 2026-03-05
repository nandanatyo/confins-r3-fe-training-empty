import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { CustForPagingObj } from 'app/shared/model/customer/CustForPagingObj';
import { response } from 'express';

@Component({
  selector: 'app-customer-paging',
  templateUrl: './customer-paging.component.html',
  styleUrls: ['./customer-paging.component.css']
})
export class CustomerPagingComponent implements OnInit {
  ListCustomer: Array<CustForPagingObj> = new Array<CustForPagingObj>();
  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllCust, {}).subscribe(
      (response: any) => {
        this.ListCustomer = response.ListCustAndCustAddrObj;
        this.ListCustomer.forEach(customer => {
          this.getCustAddr(customer);
        })
      }
    )
  }

  getCustAddr(customer: CustForPagingObj): void{
    customer.CustAddr.forEach(addrName => {
      addrName
    })
  }

}
