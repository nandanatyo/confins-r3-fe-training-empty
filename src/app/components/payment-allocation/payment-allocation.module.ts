import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PaymentAllocationRoutingModule } from "./payment-allocation-routing.module";
import { PaymentAllocationPagingComponent } from "./payment-allocation-paging/payment-allocation-paging.component";
import { PaymentAllocationAddEditComponent } from "./payment-allocation-add-edit/payment-allocation-add-edit.component";
import { UcTemplateModule } from "@adins/uctemplate";
import { UcpagingModule } from "@adins/ucpaging";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { ReactiveFormsModule } from "@angular/forms";
import { UcSubsectionModule } from "@adins/uc-subsection";
import { UcShowErrorsModule } from "@adins/uc-show-errors";
import { UclookupgenericModule } from "@adins/uclookupgeneric";

@NgModule({
  declarations: [
    PaymentAllocationPagingComponent,
    PaymentAllocationAddEditComponent,
  ],
  imports: [
    CommonModule,
    PaymentAllocationRoutingModule,
    UcTemplateModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
  ],
})
export class PaymentAllocationModule {}
