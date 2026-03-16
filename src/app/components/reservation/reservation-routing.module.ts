import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { PathConstant } from '../../shared/PathConstant';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';
import { ReservationAddComponent } from './reservation-add/reservation-add.component';
import { ReservationEditComponent } from './reservation-edit/reservation-edit.component';

const routes: Routes = [
  {
    path: PathConstant.RESERVATION_PAGING, component: ReservationPagingComponent
  },
  {
    path: PathConstant.RESERVATION_VIEW, component: ReservationViewComponent
  },
  {
    path: PathConstant.RESERVATION_ADD, component: ReservationAddComponent
  },
  {
    path: PathConstant.RESERVATION_EDIT, component: ReservationEditComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationRoutingModule { }
