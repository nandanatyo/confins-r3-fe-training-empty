import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeRoutingModule } from './employee-routing.module';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';
import { EmployeeAddComponent } from './employee-add/employee-add.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    EmployeePagingComponent,
    EmployeeViewComponent,
    EmployeeAddComponent
  ],
  imports: [
    CommonModule,
    EmployeeRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class EmployeeModule { }
