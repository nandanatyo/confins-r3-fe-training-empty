import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductUcRoutingModule } from './product-uc-routing.module';
import { ProductUcViewComponent } from './product-uc-view/product-uc-view.component';
import { ProductUcPagingComponent } from './product-uc-paging/product-uc-paging.component';
import { UcpagingModule } from '@adins/ucpaging';
import { ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';


@NgModule({
  declarations: [
    ProductUcViewComponent,
    ProductUcPagingComponent,
  ],
  imports: [
    CommonModule,
    ProductUcRoutingModule,
    UcpagingModule,
    ReactiveFormsModule,
    UcviewgenericModule
  ]
})
export class ProductUcModule { }
