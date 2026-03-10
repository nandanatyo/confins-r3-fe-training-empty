import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestRoutingModule } from './guest-routing.module';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GuestPagingComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class GuestModule { }
