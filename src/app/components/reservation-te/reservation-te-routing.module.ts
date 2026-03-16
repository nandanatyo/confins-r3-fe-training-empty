import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { ReservationTePagingComponent } from './reservation-te-paging/reservation-te-paging.component';
import { ReservationTeViewComponent } from './reservation-te-view/reservation-te-view.component';
import { ReservationTeDetailComponent } from './reservation-te-detail/reservation-te-detail.component';


const routes: Routes = [
  {
    path: PathConstant.RESERVATION_TE_PAGING, component: ReservationTePagingComponent
  },
  {
    path: PathConstant.RESERVATION_TE_VIEW, component: ReservationTeViewComponent
  },
  {
    path: PathConstant.RESERVATION_TE_DETAIL, component: ReservationTeDetailComponent
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationTeRoutingModule { }
