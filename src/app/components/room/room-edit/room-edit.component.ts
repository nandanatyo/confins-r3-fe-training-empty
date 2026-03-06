import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { ResRoomObj } from '../../../shared/model/room/res-room-obj.model';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html'
})
export class RoomEditComponent implements OnInit {
  RoomNumber: string = "";
  ListRoomTypes: Array<any> = new Array<any>();
  ListRooms: Array<ResRoomObj> = new Array<ResRoomObj>();

  FormRoom = this.fb.group({
    RoomId: [0],
    RoomNumber: ['', [Validators.required]],
    Price: [0, [Validators.required, Validators.min(1)]],
    MaxCapacity: [0, [Validators.required, Validators.min(1), Validators.max(10)]],
    RoomTypeId: ['', Validators.required],
    ConnectedRoomId: [null],
    RoomStat: ['']
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {
    this.route.queryParams.subscribe(params => {
      this.RoomNumber = params['code'];
    });
  }

  ngOnInit(): void {
    this.GetDropdownData();
    this.GetExistingRoomData();
  }

  GetDropdownData() {
    this.http.post(URLConstant.GetListRoomType, {}).subscribe((response: any) => {
      this.ListRoomTypes = response.ListRoomType;
    });

    this.http.post(URLConstant.GetAllRooms, {}).subscribe((response: any) => {
      const allRooms = response.ListRoomObj;
      this.ListRooms = allRooms.filter(x => x.RoomNumber !== this.RoomNumber);
    });
  }

  GetExistingRoomData() {
    this.http.post(URLConstant.GetRoomByRoomNumber, { code: this.RoomNumber }).subscribe(
      (response: any) => {
        const roomData = response.RoomByRoomNumber;
        this.FormRoom.patchValue({
          RoomId: roomData.RoomId,
          RoomNumber: roomData.RoomNumber,
          Price: roomData.PricePerNight,
          MaxCapacity: roomData.MaxCapacity,
          RoomTypeId: roomData.RoomTypeId,
          ConnectedRoomId: roomData.ConnectedRoomId,
          RoomStat: roomData.RoomStat
        });

        this.FormRoom.controls.RoomNumber.disable();
      }
    );
  }

  SaveRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const currentForm = this.FormRoom.getRawValue();

    const connectedRoomValue = currentForm.ConnectedRoomId;

    const requestObj = {
      RoomId: currentForm.RoomId,
      RoomNumber: currentForm.RoomNumber,
      RoomStat: currentForm.RoomStat,
      RoomTypeId: currentForm.RoomTypeId,
      PricePerNight: currentForm.Price,
      MaxCapacity: currentForm.MaxCapacity,
      ConnectedRoomId: (connectedRoomValue === "null" || connectedRoomValue === "" || connectedRoomValue === null) ? null : Number(connectedRoomValue)
    };

    this.http.post(URLConstant.EditRoom, requestObj).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      },
      (error) => {
        alert(error.error.Message);
      }
    );
  }

  Back() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }
}
