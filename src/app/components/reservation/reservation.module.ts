import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationRoutingModule } from './reservation-routing.module';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';
import { ReservationDetailsComponent } from './reservation-details/reservation-details.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ReservationPagingComponent,
    ReservationViewComponent,
    ReservationDetailsComponent
  ],
  imports: [
    CommonModule,
    ReservationRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationModule { }
