import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ResRoomTypeObj } from '../../../shared/model/room/ResRoomTypeObj.model';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {
  ListRooms: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();
  ListRoomTypes: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();

  FormRoom = this.fb.group({
    RoomNumber: ['', Validators.required],
    PricePerNight: [0, Validators.required],
    MaxCapacity: [0, Validators.required],
    RoomTypeId: ['', Validators.required],
    ConnectedRoomId: ['']
  });

  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
      (response: any) => {
        this.ListRoomTypes = response.ListRoomTypeObj;
      }
    );
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRooms = response.ListRoomObj;
      }
    );

    this.route.queryParams.subscribe(params => {
        const RoomNumber = params['code'];
        if (RoomNumber) {
          this.getRoomDetail(RoomNumber);
        }
      }
    );
  }

  getRoomDetail(RoomNumber: string): void {
    this.http.post(URLConstant.GetRoomByRoomNumber, { Number: RoomNumber }).subscribe(
      (response: any) => {
        this.FormRoom.patchValue({
          RoomNumber: response.RoomNumber,
          PricePerNight: response.PricePerNight,
          MaxCapacity: response.MaxCapacity,
          ConnectedRoomId: response.ConnectedRoomId,
          RoomTypeId: response.RoomTypeId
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
      RoomNumber: this.FormRoom.value.RoomNumber,
      PricePerNight: this.FormRoom.value.PricePerNight,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      RoomTypeId: this.FormRoom.value.RoomTypeId,
      ConnectedRoomId: this.FormRoom.value.ConnectedRoomId,
      RoomStat: "AV"
    };

    this.http.post(URLConstant.AddEditRooms, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

}
