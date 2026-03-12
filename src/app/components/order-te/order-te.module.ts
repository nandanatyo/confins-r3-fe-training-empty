import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderTeRoutingModule } from './order-te-routing.module';
import { OrderTePagingComponent } from './order-te-paging/order-te-paging.component';
import { OrderTeViewComponent } from './order-te-view/order-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OrderTePagingComponent,
    OrderTeViewComponent
  ],
  imports: [
    CommonModule,
    OrderTeRoutingModule,
    UcTemplateModule
  ]
})
export class OrderTeModule { }
