import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomRoutingModule } from './room-routing.module';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RoomViewComponent } from './room-view/room-view.component';


@NgModule({
  declarations: [
    RoomPagingComponent,
    RoomAddComponent,
    RoomEditComponent,
    RoomViewComponent
  ],
  imports: [
    CommonModule,
    RoomRoutingModule,
    ReactiveFormsModule
  ]
})
export class RoomModule { }
