import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-product-view",
  templateUrl: "./product-view.component.html",
  styleUrls: ["./product-view.component.css"],
})
export class ProductViewComponent implements OnInit {
  ProductId: number = 0;
  ProductCode: string = "";
  ProductName: string = "";
  Price: number = 0;
  Stock: number = 0;
  CategoryId: number = 0;
  CategoryName: string = "";
  IsParent: boolean = false;
  ParentId: number = 0;
  ParentCategoryName: string = "";

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.ProductCode = params["Code"];
      if (this.ProductCode) {
        this.GetProductDetail();
      }
    });
  }

  GetProductDetail(): void {
    this.http
      .post(URLConstant.GetProductByProductCode, {
        Code: this.ProductCode,
      })
      .subscribe((res: any) => {
        this.CategoryId = res.CategoryId;
        this.CategoryName = res.CategoryName;
        this.IsParent = res.IsParent;
        this.ParentId = res.ParentId;
        this.Price = res.Price;
        this.ProductCode = res.ProductCode;
        this.ProductId = res.ProductId;
        this.ProductName = res.ProductName;
        this.Stock = res.Stock;
        if (this.ParentId) {
          this.GetParentCategory();
        }
      });
  }

  GetParentCategory(): void {
    this.http
      .post(URLConstant.GetCategoryByCategoryId, {
        Id: this.ParentId,
      })
      .subscribe((res: any) => {
        this.ParentCategoryName = res.CategoryName;
      });
  }

   BackToPaging() {
      this.router.navigate([NavigationConstant.PRODUCT_PAGING], {
        queryParams: {},
      });
    }
}
