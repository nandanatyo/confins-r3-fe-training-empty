import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomPagingComponent } from './room-paging/room-paging.component';
import { RoomAddComponent } from './room-add/room-add.component';
import { RoomEditComponent } from './room-edit/room-edit.component';
import { RoomViewComponent } from './room-view/room-view.component';
import { RoomRoutingModule } from './room-routing.module';
import { ReactiveFormsModule } from '@angular/forms';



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
