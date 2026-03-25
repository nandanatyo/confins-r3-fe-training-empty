import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeUcRoutingModule } from './employee-uc-routing.module';
import { EmployeeUcPagingComponent } from './employee-uc-paging/employee-uc-paging.component';
import { EmployeeUcViewComponent } from './employee-uc-view/employee-uc-view.component';
import { EmployeeUcAddEditComponent } from './employee-uc-add-edit/employee-uc-add-edit.component';
import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    EmployeeUcPagingComponent,
    EmployeeUcViewComponent,
    EmployeeUcAddEditComponent
  ],
  imports: [
    CommonModule,
    EmployeeUcRoutingModule,
    UcformModule,
    UcpagingModule,
    FormsModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class EmployeeUcModule { }
