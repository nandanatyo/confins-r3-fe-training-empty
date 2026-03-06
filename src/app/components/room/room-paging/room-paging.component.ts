import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { RoomForPagingObj } from 'app/shared/model/room/room-for-paging.model';
import { Router } from '@angular/router';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-paging',
  templateUrl: './room-paging.component.html',
  styleUrls: ['./room-paging.component.css']
})
export class RoomPagingComponent implements OnInit {

  ListRoom: Array<RoomForPagingObj> = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoom, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.Rooms;
      }
    )
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.ROOM_ADD], {});
  }

  GoToView(id: number) {
    this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { id: id } });
  }

  EditToDetail(id: number) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { id: id } });
  }

  DeleteRoom(id: number) {
    if (!confirm("Are you sure you want to delete this room?")) {
      return
    }

    this.http.post(URLConstant.DeleteRoom, { RoomId: id }).subscribe(
      (res: any) => {
        alert("Room deleted successfully")
        this.ngOnInit()
      }
    )
  }
}