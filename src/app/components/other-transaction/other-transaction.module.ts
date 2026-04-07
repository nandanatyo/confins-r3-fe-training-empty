import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OtherTransactionRoutingModule } from './other-transaction-routing.module';
import { UcTemplateModule } from '@adins/uctemplate';
import { AddOtherTransactionComponent } from './add-other-transaction/add-other-transaction.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { ReactiveFormsModule } from '@angular/forms';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { DetailAddOtherTransactionComponent } from './add-other-transaction/detail-add-other-transaction/detail-add-other-transaction.component';


@NgModule({
  declarations: [
    AddOtherTransactionComponent,
    DetailAddOtherTransactionComponent,
    DetailAddOtherTransactionComponent
  ],
  imports: [
    CommonModule,
    UcTemplateModule,
    OtherTransactionRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
  ]
})
export class OtherTransactionModule { }
