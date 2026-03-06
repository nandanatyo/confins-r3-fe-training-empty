import { Component, OnInit } from '@angular/core';
import { ResRoomTypeObj } from '../../../shared/model/room-type/res-room-type-obj.model';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { Router } from '@angular/router';
import { RoomForPagingObj } from '../../../shared/model/room/room-for-paging-obj.model';

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {
  ListRoomType: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();

  FormRoom = this.fb.group({
    RoomNumber: ['', Validators.required],
    Price: ['', Validators.required],
    MaxCapacity: ['', Validators.required],
    RoomType: ['', Validators.required],
    ConnectingWith: ['']
  })
  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
      (response: any) => {
        this.ListRoomType = response.ListRoomType;
      }
    )
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.ListRoom;
      }
    )
  }

  AddRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const roomData = {
      RoomNumber: this.FormRoom.value.RoomNumber,
      PricePerNight: this.FormRoom.value.Price,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      RoomTypeId: this.FormRoom.value.RoomType,
      ConnectedRoomId: this.FormRoom.value.ConnectingWith,
      RoomStat: "AV"
    }

    this.http.post(URLConstant.AddEditRoom, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {})
      }
    )
  }



  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }
}
