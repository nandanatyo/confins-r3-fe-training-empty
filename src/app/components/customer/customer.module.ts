import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UcpagingModule } from '@adins/ucpaging';


@NgModule({
  declarations: [
    CustomerPagingComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    ReactiveFormsModule,
    UcpagingModule
  ]
})
export class CustomerModule { }
