import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ResCategoryObj } from '../../../shared/model/product/res-category-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css']
})
export class ProductAddComponent implements OnInit {

  ListCategories: Array<ResCategoryObj> = new Array<ResCategoryObj>();
  FormProduct = this.fb.group(
    {
      ProductCode: ['', Validators.required],
      ProductName: ['', Validators.required],
      Price: ['', Validators.required],
      Stock: ['', Validators.required],
      SubCategory: ['', Validators.required],
      Product: ['', Validators.required],
      ProductId: [0]
    }  )

  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllCategories, {}).subscribe(
      (response: any) => {
        this.ListCategories = response.ListCategoryObj;
        this.ListCategories = this.ListCategories.filter(x => !x.IsParent);
    })
  }

  AddProduct() {
    if (this.FormProduct.invalid) {
      this.FormProduct.markAllAsTouched();
      return;
    }

    const productData =
    {
      ProductId: this.FormProduct.value.ProductId,
      ProductCode: this.FormProduct.value.ProductCode,
      ProductName: this.FormProduct.value.ProductName,
      Price: this.FormProduct.value.Price,
      Stock: this.FormProduct.value.Stock,
      CategoryId: this.FormProduct.value.CategoryId,
    };

    this.http.post(URLConstant.AddEditProduct, productData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.PRODUCT_PAGING], { })
      }
    )
  }
  BackToPaging() {
    this.router.navigate([NavigationConstant.PRODUCT_PAGING], {})
  }

}
