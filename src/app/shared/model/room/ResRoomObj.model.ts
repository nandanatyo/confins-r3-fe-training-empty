export class ResRoomObj {
  RoomNumber: string;
  PricePerNight: number;
  MaxCapacity: number;
  RoomTypeId: number;
  ConnectedRoomId: number;

  constructor() {
    this.RoomNumber = "";
    this.PricePerNight = 0;
    this.MaxCapacity = 0;
    this.RoomTypeId = 0;
    this.ConnectedRoomId = 0;
  } 
}
