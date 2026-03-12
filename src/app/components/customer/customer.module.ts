import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
// import { UcformModule } from 'src/app/ucmodules/ucforms/ucforms.module';
// import { UcpagingModule } from 'src/app/ucmodules/ucpaging/ucpaging.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { CustomerAddComponent } from './customer-add/customer-add.component';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';



@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerViewComponent,
    CustomerAddComponent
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
  ]
})
export class CustomerModule { }
