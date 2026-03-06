import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomViewComponent } from './room-view/room-view.component';

const routes: Routes = [


  { path: 'paging', component: RoomPagingComponent },
  { path: 'add', component: RoomAddComponent },
  { path: 'edit', component: RoomEditComponent },
  { path: 'view', component: RoomViewComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomRoutingModule { }