import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { ResRoomObj } from '../../../shared/model/room/res-room-obj.model';

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {
  ListRoomTypes: Array<any> = new Array<any>();
  ListRooms: Array<ResRoomObj> = new Array<ResRoomObj>();

  FormRoom = this.fb.group({
    RoomNumber: ['', [Validators.required, Validators.maxLength(100)]],
    Price: [0, [Validators.required, Validators.min(1)]],
    MaxCapacity: [0, [Validators.required, Validators.min(1), Validators.max(4)]],
    RoomTypeId: ['', Validators.required],
    ConnectedRoomId: [null],
    RoomStat: ['AV']
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetListRoomType, {}).subscribe(
      (response: any) => {
        this.ListRoomTypes = response.ListRoomType;
      }
    );

    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRooms = response.ListRoomObj;
      }
    );
  }

  SaveRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const requestObj = {
      RoomNumber: this.FormRoom.value.RoomNumber,
      RoomStat: this.FormRoom.value.RoomStat,
      RoomTypeId: this.FormRoom.value.RoomTypeId,
      PricePerNight: this.FormRoom.value.Price,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      ConnectedRoomId: this.FormRoom.value.ConnectedRoomId
    };

    this.http.post(URLConstant.AddRoom, requestObj).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    );
  }

  Back() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }
}
