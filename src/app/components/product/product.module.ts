import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductRoutingModule } from './product-routing.module';
import { ProductAddComponent } from './product-add/product-add.component';
import { ProductEditComponent } from './product-edit/product-edit.component';
import { ProductViewComponent } from './product-view/product-view.component';
import { AdInsModule } from "app/components/adins-module/adins.module";
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    ProductAddComponent,
    ProductEditComponent,
    ProductViewComponent
  ],
  imports: [
    CommonModule,
    ProductRoutingModule,
    AdInsModule,
    FormsModule
]
})
export class ProductModule { }
