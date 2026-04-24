import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdInsModule } from "app/components/adins-module/adins.module";
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
import { OfficePagingTeComponent } from './office-paging-te/office-paging-te.component';
import { OfficeRoutingModule } from './office-routing.module';


@NgModule({
  declarations: [
    OfficePagingTeComponent
  ],
  imports: [
    CommonModule,
    OfficeRoutingModule,
    UcformModule,
    UcpagingModule,
    FormsModule,
    ReactiveFormsModule,
    AdInsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class OfficeModule { }
