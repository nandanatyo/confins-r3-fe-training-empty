import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderManagementTERoutingModule } from './order-management-te-routing.module';
import { OrderManagementTePagingComponent } from './order-management-te-paging/order-management-te-paging.component';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OrderManagementTePagingComponent,
    OrderManagementTeViewComponent
  ],
  imports: [
    CommonModule,
    OrderManagementTERoutingModule,
    UcTemplateModule
  ]
})
export class OrderManagementTEModule { }
