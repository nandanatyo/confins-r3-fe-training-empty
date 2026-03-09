import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UcProductRoutingModule } from './uc-product-routing.module';
import { UcProductPagingComponent } from './uc-product-paging/uc-product-paging.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { ReactiveFormsModule } from '@angular/forms';
import { UcProductViewComponent } from './uc-product-view/uc-product-view.component';


@NgModule({
  declarations: [
    UcProductPagingComponent,
    UcProductViewComponent
  ],
  imports: [
    CommonModule,
    UcpagingModule,
    UcviewgenericModule,
    UcProductRoutingModule,
    ReactiveFormsModule
  ]
})
export class UcProductModule { }
