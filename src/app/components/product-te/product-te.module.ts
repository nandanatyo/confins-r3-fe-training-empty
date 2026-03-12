import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductTeRoutingModule } from './product-te-routing.module';
import { ProductTeViewComponent } from './product-te-view/product-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { ProductTePagingComponent } from './produt-te-paging/product-te-paging.component';


@NgModule({
  declarations: [
    ProductTePagingComponent,
    ProductTeViewComponent
  ],
  imports: [
    CommonModule,
    ProductTeRoutingModule,
    UcTemplateModule
  ]
})
export class ProductTeModule { }
