import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanRoutingModule } from './loan-routing.module';
import { LoanAddComponent } from './loan-add/loan-add.component';
import { LoanReturnComponent } from './loan-return/loan-return.component';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    LoanAddComponent,
    LoanReturnComponent,
    LoanViewComponent,
    LoanPagingComponent
  ],
  imports: [
    CommonModule,
    LoanRoutingModule,
    UcTemplateModule
  ]
})
export class LoanModule { }
