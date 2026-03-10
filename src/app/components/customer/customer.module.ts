import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { UcpagingModule } from '@adins/ucpaging';
import { ReactiveFormsModule } from '@angular/forms';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { UcviewgenericModule } from '@adins/ucviewgeneric';


@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerViewComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule
  ]
})
export class CustomerModule { }
