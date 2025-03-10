import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ProoductForPagingObj } from 'app/shared/model/product/product-for-paging-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { response } from 'express';

@Component({
  selector: 'app-product-paging',
  templateUrl: './product-paging.component.html',
  styleUrls: ['./product-paging.component.css']
})
export class ProductPagingComponent implements OnInit {
  @Output() ToDetail = new EventEmitter<boolean>();
  @Output() EditByCode = new EventEmitter<string>();
  ListProduct: Array<ProoductForPagingObj> = new Array<ProoductForPagingObj>();
  ViewProductRoute: string = NavigationConstant.PRODUCT_VIEW;

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllProduct, {}).subscribe(
      (response: any) => {
        this.ListProduct = response.ListProductByCategoryIdObj;

        this.ListProduct.forEach(product => {
          this.getParentCategory(product);
        });
      })
  }

  getParentCategory(product: ProoductForPagingObj): void {
    if (product.ParentId) {
      this.http.post(URLConstant.GetCategoryByCategoryId, {Id : product.ParentId}).subscribe(
        (response: any) => {
          product.ParentCategoryName = response.CategoryName;
        })
    }
  }

  EditToDetail(ev: string)
  {
    this.EditByCode.emit(ev);
  }

  GoToDetail()
  {
    this.ToDetail.emit(false);
  }

  GoToView(ev: string)
  {
    this.router.navigate([NavigationConstant.PRODUCT_VIEW], {queryParams: {Code : ev}});
  }
}
