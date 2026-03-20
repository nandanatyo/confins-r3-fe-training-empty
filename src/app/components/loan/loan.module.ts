import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanRoutingModule } from './loan-routing.module';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanDetailsComponent } from './loan-details/loan-details.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    LoanPagingComponent,
    LoanViewComponent,
    LoanDetailsComponent
  ],
  imports: [
    CommonModule,
    LoanRoutingModule,
    UcTemplateModule
  ]
})
export class LoanModule { }
