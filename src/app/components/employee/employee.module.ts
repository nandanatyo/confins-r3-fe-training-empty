import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeRoutingModule } from './employee-routing.module';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';
import { EmployeeAddComponent } from './employee-add/employee-add.component';
import { EmployeeEditComponent } from './employee-edit/employee-edit.component';
import { UcpagingModule } from "@adins/ucpaging";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { UclookupgenericModule } from "@adins/uclookupgeneric";
import { UcShowErrorsModule } from "@adins/uc-show-errors";
import { UcTemplateModule } from "@adins/uctemplate";
import { UcformModule } from "@adins/ucform";
import { UcSubsectionModule } from "@adins/uc-subsection";

@NgModule({
  declarations: [
    EmployeePagingComponent,
    EmployeeViewComponent,
    EmployeeAddComponent,
    EmployeeEditComponent
  ],
  imports: [
    CommonModule,
    EmployeeRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UclookupgenericModule,
    UcShowErrorsModule,
    UcTemplateModule,
    UcformModule,
    UcSubsectionModule,
    FormsModule,
  ]
})
export class EmployeeModule { }
