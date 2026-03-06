import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomRoutingModule } from './room-routing.module';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomViewComponent } from './room-view/room-view.component';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    RoomAddComponent,
    RoomEditComponent,
    RoomViewComponent,
    RoomPagingComponent
  ],
  imports: [
    CommonModule,
    RoomRoutingModule,
    ReactiveFormsModule
  ]
})
export class RoomModule { }
