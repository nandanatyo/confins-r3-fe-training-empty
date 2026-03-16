import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationRoutingModule } from './reservation-routing.module';
import { ReservationAddComponent } from './reservation-add/reservation-add.component';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ReservationAddComponent,
    ReservationPagingComponent,
    ReservationViewComponent
  ],
  imports: [
    CommonModule,
    ReservationRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationModule { }
