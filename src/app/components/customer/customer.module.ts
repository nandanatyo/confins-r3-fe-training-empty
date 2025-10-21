import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { CustomerAddComponent } from './customer-add/customer-add.component';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { CustomerPagingTeComponent } from './customer-paging-te/customer-paging-te.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerViewComponent,
    CustomerAddComponent,
    CustomerPagingTeComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    UcformModule,
    UcpagingModule,
    FormsModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class CustomerModule { }
