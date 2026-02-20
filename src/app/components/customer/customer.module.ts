import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    CustomerPagingComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    UcformModule, 
    UcpagingModule,
    FormsModule,  
    ReactiveFormsModule
  ]
})
export class CustomerModule { }
