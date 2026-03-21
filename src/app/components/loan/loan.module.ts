import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UcTemplateModule } from '@adins/uctemplate';
import { LoanRoutingModule } from './loan-routing.module';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { LoanAddComponent } from './loan-add/loan-add.component';
import { LoanViewComponent } from './loan-view/loan-view.component';


@NgModule({
  declarations: [
    LoanPagingComponent,
    LoanAddComponent,
    LoanViewComponent
  ],
  imports: [
    CommonModule,
    LoanRoutingModule,
    UcTemplateModule,
  ]
})
export class LoanModule {}