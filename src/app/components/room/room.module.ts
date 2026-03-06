import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { RoomRoutingModule } from './room-routing.module';
import { RoomViewComponent } from './room-view/room-view.component';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomPagingComponent } from './room-paging/room-paging.component';


@NgModule({
  declarations: [
    RoomViewComponent,
    RoomAddComponent,
    RoomEditComponent,
    RoomPagingComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    RoomRoutingModule
  ]
})
export class RoomModule { }
