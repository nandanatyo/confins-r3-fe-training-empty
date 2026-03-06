import { Component, OnInit } from '@angular/core';
import { ResRoomTypeObj } from '../../../shared/model/room/res-roomtype-obj.model';
import { Validators, FormBuilder } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {
  ListRoomTypes: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();
  FormRoom = this.fb.group(
    {
      RoomNumber: ['', Validators.required],
      PricePerNight: [0, Validators.required],
      MaxCapacity: [0, Validators.required],
      RoomTypeName: ['', Validators.required],
      RoomStat: ['', Validators.required],
      ConnectedRoomNumber: [0, Validators.required],
      RoomId: [0]
    }
  )
  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
      (response: any) => {
        this.ListRoomTypes = response.ListRoomTypeObj;
        //this.ListCategories = this.ListCategories.filter(x => !x.IsParent);
      });
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.ListRoomObj;
      }
    )

  }

  AddRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const roomData =
    {
      RoomId: this.FormRoom.value.RoomId,
      RoomNumber: this.FormRoom.value.RoomNumber,
      PricePerNight: this.FormRoom.value.PricePerNight,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      RoomTypeId: this.FormRoom.value.RoomTypeName,
      RoomStat: this.FormRoom.value.RoomStat,
      ConnectedRoomNumber: this.FormRoom.value.ConnectedRoomNumber
    };

    this.http.post(URLConstant.AddAndEditRoom, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    )
  }
  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

}
