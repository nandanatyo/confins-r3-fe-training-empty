import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerTeRoutingModule } from './customer-te-routing.module';
import { CustomerTePagingComponent } from './customer-te-paging/customer-te-paging.component';
import { CustomerTeViewComponent } from './customer-te-view/customer-te-view.component';


@NgModule({
  declarations: [
    CustomerTePagingComponent,
    CustomerTeViewComponent
  ],
  imports: [
    CommonModule,
    CustomerTeRoutingModule
  ]
})
export class CustomerTeModule { }
