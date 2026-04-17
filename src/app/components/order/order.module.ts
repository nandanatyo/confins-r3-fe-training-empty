import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderPagingComponent } from './order-paging/order-paging.component';
import { AdInsModule } from "app/components/adins-module/adins.module";
import { OrderRoutingModule } from './order-routing.module';

import { UcformModule } from '@adins/ucform';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { OrderViewComponent } from './order-view/order-view.component';
import { OrderPagingTeComponent } from './order-paging-te/order-paging-te.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OrderPagingComponent,
    OrderViewComponent,
    OrderPagingTeComponent
  ],
  imports: [
    CommonModule,
    AdInsModule,
    OrderRoutingModule,
    UcformModule,
    UcpagingModule,
    FormsModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcTemplateModule
  ]
})
export class OrderModule { }
