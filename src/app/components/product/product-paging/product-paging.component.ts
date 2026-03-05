import { HttpClient } from "@angular/common/http";
import { Component, OnInit, Output } from "@angular/core";
import { Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ProductForPagingObj } from "app/shared/model/product/ProductForPagingObj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-product-paging",
  templateUrl: "./product-paging.component.html",
  styleUrls: ["./product-paging.component.css"],
})
export class ProductPagingComponent implements OnInit {
  ListProduct: Array<ProductForPagingObj> = new Array<ProductForPagingObj>();

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllProducts, {}).subscribe((res: any) => {
      this.ListProduct = res.ListProductByCategoryIdObj;
      this.ListProduct.forEach((product) => {
        this.getParentCategory(product);
      });
    });
  }
  getParentCategory(product: ProductForPagingObj): void {
    if (product.ParentId) {
      this.http
        .post(URLConstant.GetCategoryByCategoryId, {
          Id: product.ParentId,
        })
        .subscribe((res: any) => {
          product.ParentCategoryName = res.CategoryName;
        });
    }
  }
  EditToDetail(ev: string) {
    this.router.navigate([NavigationConstant.PRODUCT_EDIT], {
      queryParams: {
        code: ev
      },
    });
  }

  GoToView(ev: string) {
    this.router.navigate([NavigationConstant.PRODUCT_VIEW], {
      queryParams: {
        Code: ev,
      },
    });
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.PRODUCT_ADD], {
      queryParams: {},
    });
  }
}
