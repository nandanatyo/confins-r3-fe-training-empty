import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-order-paging',
  templateUrl: './order-paging.component.html',
  styleUrls: ['./order-paging.component.css']
})
export class OrderPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = './assets/ucpaging/searchOrderTraining.json'
    this.inputPagingObj.pagingJson = './assets/ucpaging/searchOrderTraining.json'
  }

}
