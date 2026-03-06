import { Component, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router, ActivatedRoute } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-rooms-view",
  templateUrl: "./rooms-view.component.html",
  styleUrls: ["./rooms-view.component.css"],
})
export class RoomsViewComponent implements OnInit {
  RoomId: number = 0;
  RoomNumber: string = "";
  PricePerNight: number = 0;
  MaxCapacity: number = 0;
  RoomTypeName: string = "";
  ConnectedRoomNumber: string = "";

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.RoomId = params["Id"];

      if (this.RoomId) {
        this.getRoomDetail();
      }
    });
  }

  getRoomDetail(): void {
    this.http
      .post(URLConstant.GetRoomById, { Id: this.RoomId })
      .subscribe((res: any) => {
        this.RoomNumber = res.RoomNumber;
        this.PricePerNight = res.PricePerNight;
        this.MaxCapacity = res.MaxCapacity;
        this.RoomTypeName = res.RoomTypeName;
        this.ConnectedRoomNumber = res.ConnectedRoomNumber;
      });
  }

  BackToPaging(): void {
    this.router.navigate([NavigationConstant.ROOM_PAGING]);
  }
}
