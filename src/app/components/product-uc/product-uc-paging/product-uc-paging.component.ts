import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-uc-paging',
  templateUrl: './product-uc-paging.component.html',
  styleUrls: ['./product-uc-paging.component.css']
})
export class ProductUcPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/product-uc/searchProduct.json";
    this.inputPagingObj.pagingJson = "./assets/ucpaging/product-uc/searchProduct.json";
  }

  Add(): void {

  }

}
