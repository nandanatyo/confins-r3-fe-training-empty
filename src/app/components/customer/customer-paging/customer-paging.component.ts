import { Router } from '@angular/router';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-paging',
  templateUrl: './customer-paging.component.html',
  styleUrls: ['./customer-paging.component.css']
})
export class CustomerPagingComponent implements OnInit {
  inputPagingObj : UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/customer/searchCustomer.jsonn"
    this.inputPagingObj.pagingJson = "./assets/ucpaging/customer/searchCustomer.json"
  }

  Add(){

  };

}
