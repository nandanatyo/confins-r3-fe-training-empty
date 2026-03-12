import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductManagementTeRoutingModule } from './product-management-te-routing.module';
import { ProductManagementPagingComponent } from './product-management-paging/product-management-paging.component';
import { ProductManagementTeViewComponent } from './product-management-te-view/product-management-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ProductManagementPagingComponent,
    ProductManagementTeViewComponent
  ],
  imports: [
    CommonModule,
    ProductManagementTeRoutingModule,
    UcTemplateModule
  ]
})
export class ProductManagementTeModule { }
