import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { HttpClient } from '@angular/common/http';
import { response } from 'express';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-product-view',
  templateUrl: './product-view.component.html',
  styleUrls: ['./product-view.component.css']
})
export class ProductViewComponent implements OnInit {
  CategoryId: number = 0;
  CategoryName: string = "";
  IsParent: boolean = false;
  ParentId: number = 0;
  Price: number = 0;
  ProductCode: string = "";
  ProductId: number = 0;
  ProductName: string = "";
  ParentCategoryName: string = "";
  Stock: number = 0;

  constructor(private http: HttpClient,
    private route: ActivatedRoute,
  private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ProductCode = params['Code']

      if (this.ProductCode) {
        this.getProductDetail();
      }
    });
  }

  getProductDetail() {
    this.http.post(URLConstant.GetProductByProductCode, { Code: this.ProductCode }).subscribe(
      (response: any) => {
        this.ProductId = response.ProductId;
        this.ProductCode = response.ProductCode;
        this.ProductName = response.ProductName;
        this.Price = response.Price;
        this.Stock = response.Stock;
        this.CategoryId = response.CategoryId;
        this.CategoryName = response.CategoryName;
        this.ParentId = response.ParentId;
        if (this.ParentId) {
          this.getParentCategory();
        }
      }
    );
  }

  getParentCategory(): void {
      this.http.post(URLConstant.GetCategoryByCategoryId, {
        Id: this.ParentId
      }).subscribe(
        (response: any) => {
          this.ParentCategoryName = response.CategoryName;
        }
    );
  }

  BackToPaging(): void {
    this.router.navigate([NavigationConstant.PRODUCT_PAGING]);
  }
}
