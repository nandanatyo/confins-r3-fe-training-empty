import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeRoutingModule } from './employee-routing.module';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';
import { UcformModule } from '@adins/ucform';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcpagingModule } from '@adins/ucpaging';
import { EmployeeAddEditComponent } from './employee-add-edit/employee-add-edit.component';


@NgModule({
  declarations: [
    EmployeePagingComponent,
    EmployeeViewComponent,
    EmployeeAddEditComponent,
  ],
  imports: [
    CommonModule,
    EmployeeRoutingModule,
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
export class EmployeeModule { }
