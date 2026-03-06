import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomDetailComponent } from './room-detail/room-detail.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomPagingComponent } from './room-paging/room-paging.component';

const routes: Routes = [
  {
    path: PathConstant.ROOM_PAGING,
    component: RoomPagingComponent
  },
  {
    path: PathConstant.ROOM_DETAIL,
    component: RoomDetailComponent
  },
  {
    path: PathConstant.ROOM_ADD,
    component: RoomAddComponent
  },
  {
    path: PathConstant.ROOM_EDIT,
    component: RoomEditComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomRoutingModule { }
