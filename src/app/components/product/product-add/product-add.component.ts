import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { Validators, FormBuilder } from "@angular/forms";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ResCategoryObj } from "app/shared/model/product/ResCategoryObj.model";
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
    ProductId: [0],
    SubCategory: [0, Validators.required]
  });
 
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}
 
  ngOnInit(): void {
    this.http.post(URLConstant.GetAllCategories, {}).subscribe(
      (response: any)=>{
        this.ListCategories=response.ListCategoryObj;
        this.ListCategories=this.ListCategories.filter(x=> !x.IsParent);
      }
    )
  }
  AddProduct(){
    if(this.FormProduct.invalid){
      this.FormProduct.markAllAsTouched();
      return;
    }
    const productData = {
      ProductId: this.FormProduct.value.ProductId,
      ProductCode: this.FormProduct.value.ProductCode,
      ProductName: this.FormProduct.value.ProductName,
      Price: this.FormProduct.value.Price,
      Stock: this.FormProduct.value.Stock,
      CategoryId: this.FormProduct.value.SubCategory,
    };

    this.http.post(URLConstant.AddProduct, productData).subscribe(
      (response: any)=>{
        this.router.navigate([NavigationConstant.PRODUCT_PAGING], {});
      }
    )
  }
  
  BackToPaging(){
    this.router.navigate([NavigationConstant.PRODUCT_PAGING], {});

  }
}
 