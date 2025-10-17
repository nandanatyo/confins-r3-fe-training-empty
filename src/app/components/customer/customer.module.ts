import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerViewComponent } from './customer-view/customer-view.component';



@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerViewComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    UcformModule,
    UcpagingModule,
    FormsModule,
    ReactiveFormsModule,
    UcviewgenericModule
  ]
})
export class CustomerModule { }
