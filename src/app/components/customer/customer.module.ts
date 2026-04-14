import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { AdInsModule } from "app/components/adins-module/adins.module";
import { UcviewgenericModule } from '@adins/ucviewgeneric';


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
    AdInsModule,
    UcviewgenericModule
]
})
export class CustomerModule { }
