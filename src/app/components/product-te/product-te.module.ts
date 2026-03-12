import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductTeRoutingModule } from './product-te-routing.module';
import { ProductTePagingComponent } from './product-te-paging/product-te-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { ProductTeViewComponent } from './product-te-view/product-te-view.component';


@NgModule({
  declarations: [
    ProductTePagingComponent,
    ProductTeViewComponent
  ],
  imports: [
    CommonModule,
    UcTemplateModule,
    ProductTeRoutingModule
  ]
})
export class ProductTeModule { }
