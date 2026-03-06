import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { RoomForPagingObj } from '../../../shared/model/room/room-for-paging-obj.model';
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
        this.ListRoom = response.ListRoom;
        this.ListRoom.forEach(room => {
          this.GetRoomType(room);
        })
      }
    )
  }

  GetRoomType(room: RoomForPagingObj): void {
    if (room.RoomTypeId) {
      this.http.post(URLConstant.GetRoomTypeByRoomTypeId, {
        Id: room.RoomTypeId
      }).subscribe(
        (response: any) => {
          room.RoomTypeName = response.RoomTypeName;
        }
      )
    }
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.ROOM_ADD], {});
  }

  GoToView(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_VIEW], {
      queryParams: { RoomNumber: ev }
    });
  }

  EditToDetail(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], {
      queryParams: { RoomNumber: ev }
    });
  }

  DeleteObj(roomId: number) {
    this.http.post(URLConstant.DeleteRoom, { roomId: roomId }).subscribe(
      (response: any) => {
        alert("Room deleted successfully");

        this.http.post(URLConstant.GetAllRooms, {}).subscribe(
          (response: any) => {
            this.ListRoom = response.ListRoom;
            this.ListRoom.forEach(room => {
              this.GetRoomType(room);
            })
          }
        )
      },
      (error) => {
        alert(error.error?.Message || "Failed to delete room");
      }
    )
  }
}
