import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanManagementRoutingModule } from './loan-management-routing.module';
import { LoanManagementPagingComponent } from './loan-management-paging/loan-management-paging.component';
import { LoanManagementViewComponent } from './loan-management-view/loan-management-view.component';
import { LoanManagementDetailComponent } from './loan-management-detail/loan-management-detail.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    LoanManagementPagingComponent,
    LoanManagementViewComponent,
    LoanManagementDetailComponent
  ],
  imports: [
    CommonModule,
    LoanManagementRoutingModule,
    UcTemplateModule
  ]
})
export class LoanManagementModule { }
