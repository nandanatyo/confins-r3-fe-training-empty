import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductUcRoutingModule } from './productuc-routing.module';
import { ProductUcViewComponent } from './productuc-view/productuc-view.component';
import { ProductUcPagingComponent } from './productuc-paging/productuc-paging.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    ProductUcViewComponent,
    ProductUcPagingComponent
  ],
  imports: [
    CommonModule,
    ProductUcRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule
  ]
})
export class ProductUcModule { }
