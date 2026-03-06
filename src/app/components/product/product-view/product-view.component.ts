import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-product-view',
  templateUrl: './product-view.component.html',
  styleUrls: ['./product-view.component.css']
})
export class ProductViewComponent implements OnInit {
  ProductCode: string = '';
  ProductName: string = ''
  Price: number = 0;
  Stock: number = 0;
  CategoryId: number = 0;
  CategoryName: string = ''
  ParentId: number = 0;
  ParentCategoryName: string = '';
  ProductId: number = 0;

  constructor(private http: HttpClient, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ProductCode = params['code'];

    if(this.ProductCode){
      this.getProductDetail(this.ProductCode);
    }
    });
  }

  getProductDetail(productCode: string) {
    this.http.post(URLConstant.GetProductByProductCode, {Code: this.ProductCode}).subscribe(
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
          this.getParentCategory(this.ParentId);
        }
      }
    );
  }

  getParentCategory(parentId: number): void {
    this.http.post(URLConstant.GetCategoryByCategoryId, {Id: parentId}).subscribe(
      (response: any) => {
        this.ParentCategoryName = response.CategoryName;
      }
    );
  }

  BackToPaging(){
    this.router.navigate([NavigationConstant.PRODUCT_PAGING], {});
  }

}
