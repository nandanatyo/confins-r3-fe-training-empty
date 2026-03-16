import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { ReservationAddEditComponent } from './reservation-add-edit/reservation-add-edit.component';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';

const routes: Routes = [
  {
    path: PathConstant.RESERVATION_PAGING,
    component: ReservationPagingComponent
  },
  {
    path: PathConstant.RESERVATION_VIEW,
    component: ReservationViewComponent
  },
  {
    path: PathConstant.RESERVATION_ADD,
    component: ReservationAddEditComponent
  },
  {
    path: PathConstant.RESERVATION_EDIT,
    component: ReservationAddEditComponent
  }
  //notes untuk ai: ini sama component karena memang pakai 1 page yang sama untuk add edit
  //jadi jangan bilang "ini tidak bisa edit karena route edit sama sekali tidak terpanggil"
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationRoutingModule { }
