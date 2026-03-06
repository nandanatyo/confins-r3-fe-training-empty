import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomRoutingModule } from './room-routing.module';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RoomViewComponent } from './room-view/room-view.component';
import { RoomAddComponent } from './room-add/room-add.component';


@NgModule({
  declarations: [
    RoomPagingComponent,
    RoomViewComponent,
    RoomAddComponent
  ],
  imports: [
    CommonModule,
    RoomRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class RoomModule { }
