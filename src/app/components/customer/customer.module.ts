import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { CustomerAddComponent } from './customer-add/customer-add.component';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcformModule } from '@adins/ucform';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { CustomerEditComponent } from './customer-edit/customer-edit.component';
import { UcShowErrorsModule } from '@adins/uc-show-errors';


@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerViewComponent,
    CustomerAddComponent,
    CustomerEditComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    UcpagingModule,
    UclookupgenericModule,
    FormsModule,
    UcformModule,
    UcShowErrorsModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcviewgenericModule,
    ReactiveFormsModule
  ]
})
export class CustomerModule { }
