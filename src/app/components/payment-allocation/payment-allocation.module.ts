import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentAllocationRoutingModule } from './payment-allocation-routing.module';
import { PaymentAllocationPagingComponent } from './payment-allocation-paging/payment-allocation-paging.component';
import { PaymentAllocationAddEditComponent } from './payment-allocation-add-edit/payment-allocation-add-edit.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcpagingModule } from '@adins/ucpaging';
import { UcformModule } from '@adins/ucform';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';


@NgModule({
  declarations: [
    PaymentAllocationPagingComponent,
    PaymentAllocationAddEditComponent
  ],
  imports: [
    CommonModule,
    PaymentAllocationRoutingModule,
    UcpagingModule,
    UcformModule,
    FormsModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class PaymentAllocationModule { }
