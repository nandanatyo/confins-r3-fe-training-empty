import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationRoutingModule } from './reservation-routing.module';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';
import { ReservationAddComponent } from './reservation-add/reservation-add.component';
import { ReservationEditComponent } from './reservation-edit/reservation-edit.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ReservationPagingComponent,
    ReservationViewComponent,
    ReservationAddComponent,
    ReservationEditComponent
  ],
  imports: [
    CommonModule,
    ReservationRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationModule { }
