import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ResCategoryObj } from "app/shared/model/response/category/res-category-obj.model";
import { ProductPagingComponent } from "../product-paging/product-paging.component";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { Router } from "@angular/router";

@Component({
  selector: "app-product-add",
  templateUrl: "./product-add.component.html",
  styleUrls: ["./product-add.component.css"],
})
export class ProductAddComponent implements OnInit {
  ListCategories: Array<ResCategoryObj> = new Array<ResCategoryObj>();
  FormProduct = this.fb.group({
    ProductCode: ["", Validators.required],
    ProductName: ["", Validators.required],
    Price: [0, Validators.required],
    Stock: [0, Validators.required],
    SubCategory: ["", Validators.required],
    ProductId: [0],
  });

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllCategories, {}).subscribe((res: any) => {
      this.ListCategories = res.ListResCategoryObj;
      this.ListCategories.filter((x) => !x.IsParent);
    });
  }

  AddProduct() {
    if (this.FormProduct.invalid) {
      this.FormProduct.markAllAsTouched();
      return;
    }
    const formProduct = this.FormProduct.value;
    const productData = {
      ProductId: formProduct.ProductId,
      ProductCode: formProduct.ProductCode,
      ProductName: formProduct.ProductName,
      Price: formProduct.Price,
      Stock: formProduct.Stock,
      CategoryId: formProduct.SubCategory,
    };
    this.http
      .post(URLConstant.AddProduct, productData)
      .subscribe((res: any) => {
        this.BackToPaging();
      });
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.PRODUCT_PAGING], {
      queryParams: {},
    });
  }
}
