import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PathConstant } from "app/shared/PathConstant";
import { ReservationPagingComponent } from "./reservation-paging/reservation-paging.component";
import { ReservationViewComponent } from "./reservation-view/reservation-view.component";
import { ReservationAddComponent } from "./reservation-add/reservation-add.component";

const routes: Routes = [
  {
    path: PathConstant.RESERVATION_PAGING,
    component: ReservationPagingComponent,
  },
  {
    path: PathConstant.RESERVATION_VIEW,
    component: ReservationViewComponent,
  },
  {
    path: PathConstant.RESERVATON_ADD,
    component: ReservationAddComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReservationRoutingModule {}
