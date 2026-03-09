import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductUcRoutingModule } from './product-uc-routing.module';
import { ProductUcPagingComponent } from './product-uc-paging/product-uc-paging.component';
import { UcpagingModule } from '@adins/ucpaging';
import { ProductUcViewComponent } from './product-uc-view/product-uc-view.component';
import { UcviewgenericModule } from '@adins/ucviewgeneric';


@NgModule({
  declarations: [
    ProductUcPagingComponent,
    ProductUcViewComponent
  ],
  imports: [
    CommonModule,
    ProductUcRoutingModule,
    UcpagingModule,
    UcviewgenericModule
  ]
})
export class ProductUcModule { }
