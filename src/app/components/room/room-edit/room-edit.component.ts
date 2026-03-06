import { Component, OnInit } from '@angular/core';
import { ResRoomTypeObj } from '../../../shared/model/room/res-room-type-obj.model';
import { Validators, FormBuilder } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {

  ListRoomTypes: Array<ResRoomTypeObj> = [];
  ListRoom: Array<RoomForPagingObj> = [];

  FormRoom = this.fb.group({
    RoomNumber: ['', Validators.required],
    PricePerNight: [0, Validators.required],
    MaxCapacity: [0, Validators.required],
    RoomTypeName: ['', Validators.required],
    RoomStat: ['', Validators.required],
    ConnectedRoomNumber: [0],
    RoomId: [0]
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {

    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
      (response: any) => {
        this.ListRoomTypes = response.ListRoomTypeObj;
      }
    );

    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.ListRoomObj;
      }
    );

    this.route.queryParams.subscribe(params => {
      const roomName = params['Code'];

      if (roomName) {
        this.getRoomDetail(roomName);
      }
    });
  }

  getRoomDetail(roomName: string): void {

    const req = {
      Name: roomName
    };

    this.http.post(URLConstant.GetRoomTypeByName, req).subscribe(
      (response: any) => {

        this.FormRoom.patchValue({
          RoomId: response.RoomId,
          RoomNumber: response.RoomNumber,
          PricePerNight: response.PricePerNight,
          MaxCapacity: response.MaxCapacity,
          RoomTypeName: response.RoomTypeId,
          RoomStat: response.RoomStat,
          ConnectedRoomNumber: response.ConnectedRoomId
        });

      }
    );
  }

  EditRoom() {

    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const roomData = {
      RoomId: this.FormRoom.value.RoomId,
      RoomNumber: this.FormRoom.value.RoomNumber,
      PricePerNight: this.FormRoom.value.PricePerNight,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      RoomTypeId: this.FormRoom.value.RoomTypeName,
      RoomStat: this.FormRoom.value.RoomStat,
      ConnectedRoomId: this.FormRoom.value.ConnectedRoomNumber
    };

    this.http.post(URLConstant.EditRoom, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING]);
      }
    );
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING]);
  }

}
