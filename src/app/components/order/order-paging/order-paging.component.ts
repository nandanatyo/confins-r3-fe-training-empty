import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
// import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
// import { UcPagingObj } from 'src/app/models/uc-paging-obj.model';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-order-paging',
  templateUrl: './order-paging.component.html',
  styleUrls: ['./order-paging.component.css']
})
export class OrderPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = './assets/ucpaging/searchOrderPaging.json'
    this.inputPagingObj.pagingJson = './assets/ucpaging/searchOrderPaging.json'
  }

}
