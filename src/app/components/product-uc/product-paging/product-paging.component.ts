import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-product-paging',
  templateUrl: './product-paging.component.html',
  styleUrls: ['./product-paging.component.css']
})
export class ProductPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj()

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/product/searchProduct.json"
    this.inputPagingObj.pagingJson = "./assets/ucpaging/product/searchProduct.json"
  }

  Add(): void {

  }
}
