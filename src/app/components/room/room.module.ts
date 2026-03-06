import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomRoutingModule } from './room-routing.module';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { RoomViewComponent } from './room-view/room-view.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomAddComponent } from './room-add/room-add.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    RoomPagingComponent,
    RoomViewComponent,
    RoomEditComponent,
    RoomAddComponent
  ],
  imports: [
    CommonModule,
    RoomRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ]
})
export class RoomModule { }
