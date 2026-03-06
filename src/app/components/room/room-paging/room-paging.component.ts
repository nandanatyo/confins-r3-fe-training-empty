import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-paging',
  templateUrl: './room-paging.component.html',
  styleUrls: ['./room-paging.component.css']
})
export class RoomPagingComponent implements OnInit {

  ListRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.ListRoomObj;
        this.ListRoom.forEach(room => {
          this.getRoomType(room);
        })

      }
    );
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.ROOM_ADD], {});
  }

  EditToDetail(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { code: ev } });
  }

  GoToView(ev:string) {
    this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { code: ev } });
  }

  DeleteRoom(roomId: number) {
    this.http.post(URLConstant.DeleteRooms, { roomId: roomId }).subscribe(
      (response: any) => {
        alert("Deleted‼‼‼‼");
        this.http.post(URLConstant.GetAllRooms, {}).subscribe(
          (response: any) => {
            this.ListRoom = response.ListRoomObj;
            this.ListRoom.forEach(room => {
              this.getRoomType(room);
            })
          }
        );
      }
    )
  }

  getRoomType(room: RoomForPagingObj): void {
    this.http.post(URLConstant.GetRoomTypeByRoomTypeId, { Id: room.RoomTypeId }).subscribe(
      (response: any) => {
        room.RoomTypeName = response.RoomTypeName;
      }
    );
  }

}
