import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-rooms-edit",
  templateUrl: "./rooms-edit.component.html",
  styleUrls: ["./rooms-edit.component.css"],
})
export class RoomsEditComponent implements OnInit {
  ListRooms: any[] = [];
  ListRoomTypes: any[] = [];

  RoomId: number = 0;

  FormRoom = this.fb.group({
    roomId: [0],
    roomNumber: ["", Validators.required],
    roomStat: ["AV", Validators.required],
    roomTypeId: [0, Validators.required],
    pricePerNight: [0, Validators.required],
    maxCapacity: [0, Validators.required],
    connectedRoomId: [null],
  });

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.loadRooms();
    this.loadRoomTypes();

    this.route.queryParams.subscribe((params) => {
      this.RoomId = Number(params["code"]);

      if (this.RoomId) {
        this.getRoomDetail();
      }
    });
  }

  loadRooms(): void {
    this.http.post(URLConstant.GetAllRooms, {}).subscribe((res: any) => {
      this.ListRooms = res.Rooms;
    });
  }

  loadRoomTypes(): void {
    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe((res: any) => {
      this.ListRoomTypes = res.RoomTypes;
    });
  }

  getRoomDetail(): void {
    this.http
      .post(URLConstant.GetRoomById, { Id: this.RoomId })
      .subscribe((res: any) => {
        console.log("ROOM DETAIL", res);

        this.FormRoom.patchValue({
          roomId: res.roomId ?? res.RoomId,
          roomNumber: res.roomNumber ?? res.RoomNumber,
          roomStat: res.roomStat ?? res.RoomStat ?? "AV",
          roomTypeId: res.roomTypeId ?? res.RoomTypeId,
          pricePerNight: res.pricePerNight ?? res.PricePerNight,
          maxCapacity: res.maxCapacity ?? res.MaxCapacity,
          connectedRoomId: res.connectedRoomId ?? res.ConnectedRoomId ?? null,
        });
        // console.log("ROOM STAT:", this.FormRoom.get("roomStat")?.value);
        // console.log("FORM VALUE AFTER PATCH", this.FormRoom.value);
      });
  }

  EditRoom(): void {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const formValue = this.FormRoom.value;

    const request = {
      roomId: Number(formValue.roomId),
      roomNumber: formValue.roomNumber,
      roomStat: formValue.roomStat,
      roomTypeId: Number(formValue.roomTypeId),
      pricePerNight: Number(formValue.pricePerNight),
      maxCapacity: Number(formValue.maxCapacity),
      connectedRoomId: formValue.connectedRoomId ?? null
    };


    this.http.post(URLConstant.EditRooms, request).subscribe({
      next: (res) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING]);
      },
      error: (err) => {
        console.log("ERROR UPDATE", err);
      },
    });
  }

  BackToPaging(): void {
    this.router.navigate([NavigationConstant.ROOM_PAGING]);
  }
}
