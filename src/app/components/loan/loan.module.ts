import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanRoutingModule } from './loan-routing.module';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanAddComponent } from './loan-add/loan-add.component';
import { LoanReturnComponent } from './loan-return/loan-return.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    LoanPagingComponent,
    LoanViewComponent,
    LoanAddComponent,
    LoanReturnComponent
  ],
  imports: [
    CommonModule,
    LoanRoutingModule,
    UcTemplateModule
  ]
})
export class LoanModule { }
