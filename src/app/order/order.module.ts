import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UCSearchModule } from '@adins/ucsearch';
import { UcgridviewModule } from '@adins/ucgridview';
import { UcgridfooterModule } from '@adins/ucgridfooter';
import { UcpagingModule } from '@adins/ucpaging';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcdropdownlistModule } from '@adins/ucdropdownlist';
import { UclookupgenericModule } from '@adins/uclookupgeneric';

import { OrderRoutingModule } from './order-routing.module';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    OrderRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        UcpagingModule,
        UCSearchModule,
        UcgridviewModule,
        UcgridfooterModule,
        UcSubsectionModule,
        UcviewgenericModule,
        UcShowErrorsModule,
        UcdropdownlistModule,
        UclookupgenericModule,
        UcTemplateModule
  ]
})
export class OrderModule { }
