import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { response } from 'express';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-product-view',
  templateUrl: './product-view.component.html',
  styleUrls: ['./product-view.component.css']
})
export class ProductViewComponent implements OnInit {
  ProductId = 0;
  ProductCode = "";
  ProductName = "";
  Price = 0;
  Stock = 0;
  CategoryId = 0;
  CategoryName = "";
  IsParent = false;
  ParentId= 0;
  ParentCategoryName= "";
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ProductCode = params['Code'];

      if (this.ProductCode) {
        this.getProductDetail();
      }
    })
  }

  getProductDetail(): void {
    this.http.post(URLConstant.GetProductCode, { ProductCode: this.ProductCode }).subscribe(
      (response: any) => {
        this.ProductId = response.ProductId;
        this.ProductCode = response.ProductCode;
        this.ProductName = response.ProductName;
        this.Stock = response.Stock;
        this.Price = response.Price;
        this.ParentId = response.ParentId;
        this.CategoryId = response.CategoryId;
        this.CategoryName = response.CategoryName;

        if (this.CategoryId) {
          this.getParentCategory();
        }
      }
    )
  }

  getParentCategory(): void {
    this.http.post(URLConstant.GetCategoryByCategoryId, { Id: this.CategoryId  }).subscribe(
      (response: any) => {
        this.ParentCategoryName = response.CategoryName
      }
    )
  }

  BackToPaging() {
    this.router.navigate(
      [NavigationConstant.PRODUCT_PAGING], {}
    );
  }
}
