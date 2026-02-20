import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-customer-paging',
  templateUrl: './customer-paging.component.html',
  styleUrls: ['./customer-paging.component.css']
})
export class CustomerPagingComponent implements OnInit {
  //ini disamain sama yg di searchObj nya customer-paging.component.html
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = './assets/ucpaging/searchCustomerTraining.json'
    this.inputPagingObj.pagingJson = './assets/ucpaging/searchCustomerTraining.json'
  }

}
