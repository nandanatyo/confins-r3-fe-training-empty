import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductRoutingModule } from './product-routing.module';
import { ProductPagingComponent } from './product-paging/product-paging.component';
import { ProductAddComponent } from './product-add/product-add.component';
import { ProductViewComponent } from './product-view/product-view.component';
import { ProductEditComponent } from './product-edit/product-edit.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ProductPagingComponent,
    ProductAddComponent,
    ProductViewComponent,
    ProductEditComponent
  ],
  imports: [
    CommonModule,
    ProductRoutingModule,
    ReactiveFormsModule,
    UcTemplateModule
  ]
})
export class ProductModule { }
