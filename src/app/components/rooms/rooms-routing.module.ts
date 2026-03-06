import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PathConstant } from 'app/shared/PathConstant';
import { RoomsPagingComponent } from "./rooms-paging/rooms-paging.component";
import { RoomsViewComponent } from "./rooms-view/rooms-view.component";
import { RoomsAddComponent } from "./rooms-add/rooms-add.component";
import { RoomsEditComponent } from "./rooms-edit/rooms-edit.component";

const routes: Routes = [
  {
    path: PathConstant.ROOM_PAGING,
    component: RoomsPagingComponent,
  },
  {
    path: PathConstant.ROOM_VIEW,
    component: RoomsViewComponent,
  },
  {
    path: PathConstant.ROOM_ADD,
    component: RoomsAddComponent,
  },
  {
    path: PathConstant.ROOM_EDIT,
    component: RoomsEditComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RoomsRoutingModule {}
