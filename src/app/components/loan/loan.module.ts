import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanRoutingModule } from './loan-routing.module';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanDetailsComponent } from './loan-details/loan-details.component';


@NgModule({
  declarations: [
    LoanPagingComponent,
    LoanViewComponent,
    LoanDetailsComponent
  ],
  imports: [
    CommonModule,
     UcTemplateModule,
    LoanRoutingModule
  ]
})
export class LoanModule { }
