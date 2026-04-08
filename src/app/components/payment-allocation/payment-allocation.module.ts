import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentAllocationRoutingModule } from './payment-allocation-routing.module';
import { PaymentAllocationPagingComponent } from './payment-allocation-paging/payment-allocation-paging.component';
import { PaymentAllocationAddEditComponent } from './payment-allocation-add-edit/payment-allocation-add-edit.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcpagingModule } from '@adins/ucpaging';


@NgModule({
  declarations: [
    PaymentAllocationPagingComponent,
    PaymentAllocationAddEditComponent
  ],
  imports: [
    CommonModule,
    PaymentAllocationRoutingModule,
    UcTemplateModule,
    UcpagingModule
  ]
})
export class PaymentAllocationModule { }
