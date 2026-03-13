import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderTERoutingModule } from './order-te-routing.module';
import { OrderTePagingComponent } from './order-te-paging/order-te-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { OrderTeViewComponent } from './order-te-view/order-te-view.component';
import { OrderTeDetailComponent } from './order-te-detail/order-te-detail.component';


@NgModule({
  declarations: [
    OrderTePagingComponent,
    OrderTeViewComponent,
    OrderTeDetailComponent
  ],
  imports: [
    CommonModule,
    OrderTERoutingModule,
    UcTemplateModule
  ]
})
export class OrderTEModule { }
