import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderRoutingModule } from './order-routing.module';
import { OrderPagingComponent } from './order-paging/order-paging.component';
import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    OrderPagingComponent
  ],
  imports: [
    CommonModule,
    OrderRoutingModule,
    UcformModule,
    UcpagingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class OrderModule { }
