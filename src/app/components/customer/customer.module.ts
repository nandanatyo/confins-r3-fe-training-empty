import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { CustomerAddComponent } from './customer-add/customer-add.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcSubsectionModule } from '@adins/uc-subsection';

@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerViewComponent,
    CustomerAddComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    UcpagingModule,
    FormsModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule,

  ]
})
export class CustomerModule { }