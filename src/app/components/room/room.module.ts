import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomRoutingModule } from './room-routing.module';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomViewComponent } from './room-view/room-view.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    RoomPagingComponent,
    RoomAddComponent,
    RoomViewComponent,
    RoomEditComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RoomRoutingModule
  ]
})
export class RoomModule { }
