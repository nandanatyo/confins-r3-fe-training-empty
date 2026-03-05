import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ProductForPagingObj } from 'app/shared/model/product/ProductforPagingObj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-product-paging',
  templateUrl: './product-paging.component.html',
  styleUrls: ['./product-paging.component.css']
})
export class ProductPagingComponent implements OnInit {
  ListProduct: Array<ProductForPagingObj> = new Array<ProductForPagingObj>();

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllProducts, {}).subscribe(
      (response: any) => {
        this.ListProduct = response.ListProductObj;
        this.ListProduct.forEach(product => {
          this.getParentCategory(product);
        });
      })
  }

  getParentCategory(product: ProductForPagingObj): void {
    if (product.ParentId) {
      this.http.post(URLConstant.GetCategoryByCategoryId, { Id: product.ParentId }).subscribe(
        (response: any) => {
          product.ParentCategory = response.CategoryName;
        }
      )
    } else{
      product.ParentCategory = product.CategoryName;
    }
  }

  EditToDetail(ev: string){
    this.router.navigate([NavigationConstant.PRODUCT_EDIT], { queryParams: { code: ev } });
    // this.EditByCode.emit(ev);
  }
  
  GoToView(ev: string){
    this.router.navigate([NavigationConstant.PRODUCT_VIEW], { queryParams: { code: ev } });
  }
  
  GoToDetail(){
    this.router.navigate([NavigationConstant.PRODUCT_ADD], { queryParams: { } });
    // this.ToDetail.emit(false);
  }
}
