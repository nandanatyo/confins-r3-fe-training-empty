import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeManagementRoutingModule } from './employee-management-routing.module';
import { EmployeeManagementPagingComponent } from './employee-management-paging/employee-management-paging.component';
import { EmployeeManagementViewComponent } from './employee-management-view/employee-management-view.component';
import { EmployeeManagementDetailComponent } from './employee-management-detail/employee-management-detail.component';
import { UcpagingModule } from '@adins/ucpaging';
import { ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    EmployeeManagementPagingComponent,
    EmployeeManagementViewComponent,
    EmployeeManagementDetailComponent
  ],
  imports: [
    CommonModule,
    EmployeeManagementRoutingModule,
    UcpagingModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule,
  ]
})
export class EmployeeManagementModule { }
