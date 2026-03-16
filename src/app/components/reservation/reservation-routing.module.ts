import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PathConstant } from "app/shared/PathConstant";
import { ReservationPagingComponent } from "./reservation-paging/reservation-paging.component";
import { ReservationViewComponent } from "./reservation-view/reservation-view.component";
import { ReservationDetailsComponent } from "./reservation-details/reservation-details.component";

const routes: Routes = [
  {
    path: PathConstant.RESERVATION_TE_PAGING,
    component: ReservationPagingComponent,
  },
  {
    path: PathConstant.RESERVATION_TE_VIEW,
    component: ReservationViewComponent,
  },
  {
    path: PathConstant.RESERVATION_TE_DETAILS,
    component: ReservationDetailsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReservationRoutingModule {}
