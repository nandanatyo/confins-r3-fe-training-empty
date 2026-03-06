import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { RoomPagingComponent } from './room-paging/room-paging.component';

const routes: Routes = [
  { path: PathConstant.ROOM_PAGING, component: RoomPagingComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomRoutingModule { }
