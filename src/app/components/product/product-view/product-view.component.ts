import { Component, OnInit } from "@angular/core";
import { Validators, FormBuilder } from "@angular/forms";
import { HttpClient } from "@angular/common/http";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { ActivatedRoute, Router } from "@angular/router";

@Component({
  selector: "app-product-view",
  templateUrl: "./product-view.component.html",
  styleUrls: ["./product-view.component.css"],
})
export class ProductViewComponent implements OnInit {
  ProductCode: string = "";
  ProductId: number = 0;
  ProductName: string = "";
  Price: number = 0;
  Stock: number = 0;
  CategoryId: number = 0;
  CategoryName: string = "";
  ParentId: number = 0;
  ParentCategoryName: string = "";

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      console.log("QueryParams:", params);
      this.ProductCode = params["Code"];

      if (this.ProductCode) {
        this.getProductDetail();
      }
    });
  }

  getProductDetail(): void {
    this.http
      .post(URLConstant.GetProductByProductCode, { Code: this.ProductCode })
      .subscribe((response: any) => {
        this.ProductId = response.ProductId;
        this.ProductName = response.ProductName;
        this.ProductCode = response.ProductCode;
        this.Price = response.Price;
        this.Stock = response.Stock;
        this.CategoryId = response.CategoryId;
        this.CategoryName = response.CategoryName;
        this.ParentId = response.ParentId;

        console.log("API RESPONSE:", response);
        if (this.ParentId) {
          this.getParentCategory();
        }
      });
  }

  getParentCategory(): void {
    this.http
      .post(URLConstant.GetCategoryByCategoryId, { Id: this.ParentId })
      .subscribe((response: any) => {
        this.ParentCategoryName = response.CategoryName;
      });
  }

  BackToPaging(): void {
    this.router.navigate([NavigationConstant.PRODUCT_PAGING]);
  }
}
