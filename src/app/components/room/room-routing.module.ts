import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { RoomViewComponent } from './room-view/room-view.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomAddComponent } from './room-add/room-add.component';

const routes: Routes = [
  {
    path: PathConstant.ROOM_PAGING, component: RoomPagingComponent,
  },
  {
    path: PathConstant.ROOM_VIEW, component: RoomViewComponent,
  },
  {
    path: PathConstant.ROOM_EDIT, component: RoomEditComponent,
  },
  {
    path: PathConstant.ROOM_ADD, component: RoomAddComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomRoutingModule { }
