import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-product-view',
  templateUrl: './product-view.component.html',
  styleUrls: ['./product-view.component.css']
})
export class ProductViewComponent implements OnInit {
  ProductId: string = "";
  ProductCode: number = 0;
  ProductName: string = "";
  Price: number = 0;
  Stock: number = 0;
  CategoryId: number = 0;
  CategoryName: string = "";
  ParentId: number = 0;
  ParentCategory: string = "";

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ProductCode = params['Code'];

      if (this.ProductCode) {
        this.getProductDetail();
      }
    });
  }


  getProductDetail(): void {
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
          this.getParentcategory();
        }
      });
  }


  getParentcategory(): void {
    this.http.post(URLConstant.GetCategoryByCategoryId, { Id: this.ParentId }).subscribe(
      (response: any) => {
        this.ParentId = response.CategoryName;
      });
  }


  BackToPaging(): void {
    this.router.navigate([NavigationConstant.PRODUCT_MANAGEMENT]);
  }
}
