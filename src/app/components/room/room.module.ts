import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomRoutingModule } from './room-routing.module';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomDeleteComponent } from './room-delete/room-delete.component';


@NgModule({
  declarations: [
    RoomPagingComponent,
    RoomAddComponent,
    RoomEditComponent,
    RoomDeleteComponent
  ],
  imports: [
    CommonModule,
    RoomRoutingModule
  ]
})
export class RoomModule { }
