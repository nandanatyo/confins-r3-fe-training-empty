import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderManagementTeRoutingModule } from './order-management-te-routing.module';
import { OrderManagementTePagingComponent } from './order-management-te-paging/order-management-te-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';
import { OrderManagementTeDetailsComponent } from './order-management-te-details/order-management-te-details.component';


@NgModule({
  declarations: [
    OrderManagementTePagingComponent,
    OrderManagementTeViewComponent,
    OrderManagementTeDetailsComponent
  ],
  imports: [
    CommonModule,
    UcTemplateModule,
    OrderManagementTeRoutingModule
  ]
})
export class OrderManagementTeModule { }
