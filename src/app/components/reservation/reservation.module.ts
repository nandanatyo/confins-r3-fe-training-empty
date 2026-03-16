import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UcTemplateModule } from '@adins/uctemplate';

import { ReservationRoutingModule } from './reservation-routing.module';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { ReservationAddEditComponent } from './reservation-add-edit/reservation-add-edit.component';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';


@NgModule({
  declarations: [
    ReservationPagingComponent,
    ReservationAddEditComponent,
    ReservationViewComponent
  ],
  imports: [
    CommonModule,
    ReservationRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationModule { }
