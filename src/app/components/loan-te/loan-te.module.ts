import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoanTeRoutingModule } from './loan-te-routing.module';
import { LoanTePagingComponent } from './loan-te-paging/loan-te-paging.component';
import { LoanTeViewComponent } from './loan-te-view/loan-te-view.component';
import { LoanAddComponent } from './loan-add/loan-add.component';


@NgModule({
  declarations: [
    LoanTePagingComponent,
    LoanTeViewComponent,
    LoanAddComponent
  ],
  imports: [
    CommonModule,
    LoanTeRoutingModule
  ]
})
export class LoanTeModule { }
