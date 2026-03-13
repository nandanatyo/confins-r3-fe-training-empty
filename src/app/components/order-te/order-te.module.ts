import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderTeRoutingModule } from './order-te-routing.module';
import { OrderTePagingComponent } from './order-te-paging/order-te-paging.component';
import { OrderTeViewComponent } from './order-te-view/order-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { OrderTeDetailsComponent } from './order-te-details/order-te-details.component';


@NgModule({
  declarations: [
    OrderTePagingComponent,
    OrderTeViewComponent,
    OrderTeDetailsComponent
  ],
  imports: [
    CommonModule,
    OrderTeRoutingModule,
    UcTemplateModule
  ]
})
export class OrderTeModule { }
