import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ResRoomObj } from "app/shared/model/response/room/res-room-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-room-paging",
  templateUrl: "./room-paging.component.html",
  styleUrls: ["./room-paging.component.css"],
})
export class RoomPagingComponent implements OnInit {
  listRoom: Array<ResRoomObj> = new Array<ResRoomObj>();

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRooms, {}).subscribe((res: any) => {
      this.listRoom = res.ListRoom;
    });
  }

  GoToAdd() {
    this.router.navigate([NavigationConstant.ROOM_ADD], {});
  }

  GoToDetail(code: string) {
    this.router.navigate([NavigationConstant.ROOM_DETAIL], {
      queryParams: {
        Number: code,
      },
    });
  }

  GoToEdit(code: string) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], {
      queryParams: {
        Number: code,
      },
    });
  }

  Delete(id: number) {
    const confirmDelete = confirm("Are you sure you want to delete this room?");

    if (confirmDelete) {
      this.http.post(URLConstant.DeleteRoom, { Id: id }).subscribe({
        next: () => {
          alert("Room deleted successfully");
          this.ngOnInit()
        },
        error: () => {
          alert("Failed to delete room");
        },
      });
    }
  }
}
