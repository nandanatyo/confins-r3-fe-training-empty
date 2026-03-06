import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ResRoomObj } from 'app/shared/model/room/ResRoomObj.model';
import { ResRoomTypesObj } from 'app/shared/model/room/ResRoomTypesObj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {
  ListRoomTypes: Array<ResRoomTypesObj> = new Array<ResRoomTypesObj>();
  ListRooms: Array<ResRoomObj> = new Array<ResRoomObj>();

  FormRoom = this.fb.group({
    RoomNumber: ['', Validators.required],
    RoomStat: ['', Validators.required],
    PricePerNight: [0, Validators.required],
    MaxCapacity: [0, Validators.required],
    ConnectedRoomId: [''],
    RoomTypeCode: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {
      const roomNumber = params['code'];

      this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
        (response: any) => {

          this.ListRoomTypes = response.ResRoomTypeList;

          if (roomNumber) {
            this.getRoomDetail(roomNumber);
          }

        }
      );
    });

    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRooms = response.ResRoomList;
      }
    );

  }

  getRoomDetail(roomNumber: string): void {
    this.http.post(URLConstant.GetRoomByNumber, { Code: roomNumber }).subscribe(
      (response: any) => {
        const roomType = this.ListRoomTypes.find(
          x => x.RoomTypeId === response.RoomTypeId
        );

        this.FormRoom.patchValue({
          RoomId: response.RoomId,
          RoomNumber: response.RoomNumber,
          RoomStat: response.RoomStat,
          PricePerNight: response.PricePerNight,
          MaxCapacity: response.MaxCapacity,
          ConnectedRoomId: response.ConnectedRoomId,
          RoomTypeCode: roomType?.RoomTypeCode
        });
      });
  }

  EditRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const roomData =
    {
      RoomNumber: this.FormRoom.value.RoomNumber,
      RoomStat: this.FormRoom.value.RoomStat,
      PricePerNight: this.FormRoom.value.PricePerNight,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      ConnectedRoomId: Number(this.FormRoom.value.ConnectedRoomId) || 0,
      RoomTypeCode: this.FormRoom.value.RoomTypeCode
    };

    this.http.post(URLConstant.EditRoom, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }
}
