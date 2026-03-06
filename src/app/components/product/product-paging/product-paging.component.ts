import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ProductForPagingObj } from 'app/shared/model/product/ProductForPagingObj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { response } from 'express';

@Component({
  selector: 'app-product-paging',
  templateUrl: './product-paging.component.html',
  styleUrls: ['./product-paging.component.css']
})
export class ProductPagingComponent implements OnInit {
  ListProduct: Array<ProductForPagingObj>;

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllProduct, {}).subscribe(
      (response: any) => {
        this.ListProduct = response.ListProductByCategoryIdObj;
        this.ListProduct.forEach(product=> {
        this.getParentCategory(product);
        });
      }
    );
  }

  getParentCategory(product: ProductForPagingObj):void {
    if(product.ParentId){
      this.http.post(URLConstant.GetCategoryByCategoryId, {Id: product.ParentId}).subscribe(
        (response: any) => {
          product.ParentCategoryName = response.CategoryName;
        }
      );
      
    }
  }

  EditToDetail(ev: string){
    this.router.navigate([NavigationConstant.PRODUCT_EDIT], {});
  }

  GoToDetail(){
    this.router.navigate([NavigationConstant.PRODUCT_ADD], {});
  }

  GoToView(ev: string){
    this.router.navigate([NavigationConstant.PRODUCT_VIEW], {queryParams: {code: ev}});
  }

}
