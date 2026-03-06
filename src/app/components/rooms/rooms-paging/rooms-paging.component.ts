import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { RoomPagingListObj } from "app/shared/model/rooms/RoomForPagingObj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-rooms-paging",
  templateUrl: "./rooms-paging.component.html",
  styleUrls: ["./rooms-paging.component.css"],
})
export class RoomsPagingComponent implements OnInit {
  ListRoom: Array<RoomPagingListObj> = new Array<RoomPagingListObj>();

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRooms, {}).subscribe((res: any) => {
      this.ListRoom = res.Rooms;
      this.ListRoom.forEach((room) => {
        this.getParentRoom(room);
      });
    });
  }
  getParentRoom(room: any): void {
    if (room.ConnectedRoomId) {
      this.http
        .post(URLConstant.GetRoomById, {
          Id: room.ConnectedRoomId,
        })
        .subscribe((res: any) => {
          room.ConnectedRoomNumber = res.RoomNumber;
        });
    }
  }
  EditToDetail(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], {
      queryParams: {
        code: ev,
      },
    });
  }

  GoToView(id: string) {
    this.router.navigate([NavigationConstant.ROOM_VIEW], {
      queryParams: {
        Id: id,
      },
    });
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.ROOM_ADD], {
      queryParams: {},
    });
  }
  
}
