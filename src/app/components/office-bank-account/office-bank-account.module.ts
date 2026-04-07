import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeBankAccountRoutingModule } from './office-bank-account-routing.module';
import { OfficeBankAccountPagingComponent } from './office-bank-account-paging/office-bank-account-paging.component';
import { OfficeBankAccountAddEditComponent } from './office-bank-account-add-edit/office-bank-account-add-edit.component';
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
    OfficeBankAccountPagingComponent,
    OfficeBankAccountAddEditComponent
  ],
  imports: [
    CommonModule,
    OfficeBankAccountRoutingModule,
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
export class OfficeBankAccountModule { }
