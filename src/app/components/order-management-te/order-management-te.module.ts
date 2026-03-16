import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderManagementTERoutingModule } from './order-management-te-routing.module';
import { OrderManagementPagingComponent } from './order-management-paging/order-management-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';
import { OrderManagementTeDetailComponent } from './order-management-te-detail/order-management-te-detail.component';


@NgModule({
  declarations: [
    OrderManagementPagingComponent,
    OrderManagementTeViewComponent,
    OrderManagementTeDetailComponent
  ],
  imports: [
    CommonModule,
    OrderManagementTERoutingModule,
    UcTemplateModule

  ]
})
export class OrderManagementTEModule { }
