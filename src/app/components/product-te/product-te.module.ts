import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductTeRoutingModule } from './product-te-routing.module';
import { ProductTeViewComponent } from './product-te-view/product-te-view.component';
import { ProductTePagingComponent } from './product-te-paging/product-te-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ProductTeViewComponent,
    ProductTePagingComponent
  ],
  imports: [
    CommonModule,
    ProductTeRoutingModule,
    UcTemplateModule
  ]
})
export class ProductTeModule { }
