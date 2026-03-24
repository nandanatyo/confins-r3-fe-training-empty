import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeRoutingModule } from './employee-routing.module';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';
import { EmployeeDetailComponent } from './employee-detail/employee-detail.component';
import { UcpagingComponent, UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericComponent, UcviewgenericModule } from '@adins/ucviewgeneric';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcTemplateModule } from '@adins/uctemplate';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    EmployeePagingComponent,
    EmployeeViewComponent,
    EmployeeDetailComponent
  ],
  imports: [
    CommonModule,
    EmployeeRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    UclookupgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UcTemplateModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class EmployeeModule { }
