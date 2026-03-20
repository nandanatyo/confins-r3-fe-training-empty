import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanRoutingModule } from './loan-routing.module';
import { UcTemplateModule } from '@adins/uctemplate';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanAddEditComponent } from './loan-add-edit/loan-add-edit.component';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';


@NgModule({
  declarations: [
    LoanPagingComponent,
    LoanViewComponent,
    LoanAddEditComponent
  ],
  imports: [
    CommonModule,
    LoanRoutingModule,
    UcTemplateModule
  ]
})
export class LoanModule { }
