import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderManagementTERoutingModule } from './order-management-te-routing.module';
import { OrderManagementPagingComponent } from './order-management-paging/order-management-paging.component';
import { OrderManagementViewComponent } from './order-management-view/order-management-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OrderManagementPagingComponent,
    OrderManagementViewComponent
  ],
  imports: [
    CommonModule,
    OrderManagementTERoutingModule,
    UcTemplateModule
  ]
})
export class OrderManagementTEModule { }
