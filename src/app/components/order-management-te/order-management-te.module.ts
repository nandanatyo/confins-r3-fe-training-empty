import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderManagementTERoutingModule } from './order-management-te-routing.module';
import { OrderManagementPagingComponent } from './order-management-paging/order-management-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';


@NgModule({
  declarations: [
    OrderManagementPagingComponent,
    OrderManagementTeViewComponent
  ],
  imports: [
    CommonModule,
    OrderManagementTERoutingModule,
    UcTemplateModule

  ]
})
export class OrderManagementTEModule { }
