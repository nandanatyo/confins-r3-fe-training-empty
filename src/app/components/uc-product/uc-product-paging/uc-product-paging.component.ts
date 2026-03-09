import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-uc-product-paging',
  templateUrl: './uc-product-paging.component.html',
  styleUrls: ['./uc-product-paging.component.css']
})
export class UcProductPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/product/searchProduct.json"
    this.inputPagingObj.pagingJson = "./assets/ucpaging/product/searchProduct.json"
  }

  Add() { };

}
