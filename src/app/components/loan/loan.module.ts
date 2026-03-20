import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanRoutingModule } from './loan-routing.module';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanDetailComponent } from './loan-detail/loan-detail.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    LoanPagingComponent,
    LoanViewComponent,
    LoanDetailComponent
  ],
  imports: [
    CommonModule,
    LoanRoutingModule,
    UcTemplateModule
  ]
})
export class LoanModule { }
