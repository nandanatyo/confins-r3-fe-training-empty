import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-product-view',
  templateUrl: './product-view.component.html',
  styleUrls: ['./product-view.component.css']
})
export class ProductViewComponent implements OnInit {
  ProductCode: string = "";
  ProductId: number = 0;
  ProductName: string = "";
  Stock: number = 0;
  Price: number = 0;
  CategoryId: number = 0;
  CategoryName: string = "";
  ParentId: number = 0;
  ParentCategoryName: string = "";

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ProductCode = params['code'];

      if (this.ProductCode) {
        this.getProductDetail();
      }
    });
  }

  getProductDetail(): void {
    this.http.post(URLConstant.GetProductByCode, { Code: this.ProductCode }).subscribe(
      (response: any) => {
        this.ProductId = response.ProductId;
        this.ProductCode = response.ProductCode;
        this.ProductName = response.ProductName;
        this.Stock = response.Stock;
        this.Price = response.Price;
        this.CategoryId = response.CategoryId;
        this.CategoryName = response.CategoryName;
        this.ParentId = response.ParentId;

        if(this.ParentId){
          this.getParentCategory();
        }
      });
  }

  getParentCategory(): void {
    this.http.post(URLConstant.GetCategoryByCategoryId, { Id: this.ParentId }).subscribe(
      (response: any) => {
        this.ParentCategoryName = response.CategoryName;
      });
  }

  BackToPaging(){
this.router.navigate([NavigationConstant.PRODUCT_PAGING]);
  }
}
