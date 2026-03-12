import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductTeRoutingModule } from './product-te-routing.module';
import { ProductTePagingComponent } from './product-te-paging/product-te-paging.component';
import { ProductTeViewComponent } from './product-te-view/product-te-view.component';
import { OrderTeRoutingModule } from '../order-te/order-te-routing.module';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ProductTePagingComponent,
    ProductTeViewComponent
  ],
  imports: [
    CommonModule,
    ProductTeRoutingModule,
    OrderTeRoutingModule,
    UcTemplateModule
  ]
})
export class ProductTeModule { }
