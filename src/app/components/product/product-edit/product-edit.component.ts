import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { ResCategoryObj } from '../../../shared/model/product/res-category-obj.model';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { Console } from 'console';
 
@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {
 
  ListCategories: Array<ResCategoryObj> = new Array<ResCategoryObj>();
  FormProduct = this.fb.group(
    {
      ProductCode: ['', Validators.required],
      ProductName: ['', Validators.required],
      Price: [0, Validators.required],
      Stock: [0, Validators.required],
      SubCategory: ['', Validators.required],
      ProductId: [0]
    })
 
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private route: ActivatedRoute) { }
 
  ngOnInit(): void {
    this.http.post(URLConstant.GetAllCategories, {}).subscribe(
      (response: any) => {
        this.ListCategories = response.ListCategoryObj;
        this.ListCategories = this.ListCategories.filter(x => x.IsParent);
      });
 
    this.route.queryParams.subscribe(params => {
      const productCode = params['Code'];
 
      if (productCode) {
        this.getProductDetail(productCode);
      }
    });
  }
 
  getProductDetail(productCode: string): void {
    this.http.post(URLConstant.GetProductCode, { productCode: productCode }).subscribe(
      (response: any) => {
        this.FormProduct.patchValue({
          ProductId: response.ProductID,
          ProductCode: response.ProductCode,
          ProductName: response.ProductName,
          Price: response.Price,
          Stock: response.Stock,
          SubCategory: response.CategoryId
        });
      });
  }
 
  EditProduct() {
    if (this.FormProduct.invalid) {
      this.FormProduct.markAllAsTouched();
      return;
    }
 
    console.log(this.FormProduct);
    const productData =
    {
      ProductId: this.FormProduct.value.ProductId,
      ProductCode: this.FormProduct.value.ProductCode,
      ProductName: this.FormProduct.value.ProductName,
      Price: this.FormProduct.value.Price,
      Stock: this.FormProduct.value.Stock,
      CategoryId: this.FormProduct.value.SubCategory,
    };
 
    this.http.put(URLConstant.EditProduct, productData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.PRODUCT_PAGING], {});
      }
    )
 
  }
  BackToPaging() {
    this.router.navigate([NavigationConstant.PRODUCT_PAGING], {});
  }
 
}