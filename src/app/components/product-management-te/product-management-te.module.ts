import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductManagementTeRoutingModule } from './product-management-te-routing.module';
import { ProductManagementTePagingComponent } from './product-management-te-paging/product-management-te-paging.component';
import { ProductManagementTeViewComponent } from './product-management-te-view/product-management-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ProductManagementTePagingComponent,
    ProductManagementTeViewComponent
  ],
  imports: [
    CommonModule,
    ProductManagementTeRoutingModule,
    UcTemplateModule
  ]
})
export class ProductManagementTeModule { }
