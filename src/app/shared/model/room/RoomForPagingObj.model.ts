export class RoomForPagingObj {
  RoomNumber: string;
  RoomStat: string;
  RoomTypeId: number;
  PricePerNight: number;
  MaxCapacity: number;
  ConnectedRoomId!: number;
  RoomTypeCode: string;
  RoomTypeName: string;
  IsActive: boolean;

  constructor() {
    this.RoomNumber = "";
    this.RoomStat = "";
    this.RoomTypeId = 0;
    this.PricePerNight = 0;
    this.MaxCapacity = 0;
    this.ConnectedRoomId = 0;
    this.RoomTypeCode = "";
    this.RoomTypeName = "";
    this.IsActive = false;
  }
}
