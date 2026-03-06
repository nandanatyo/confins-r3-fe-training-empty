export class RoomForPagingObj {
  RoomId: number;
  RoomNumber: string;
  RoomStat: string;
  PricePerNight: number;
  MaxCapacity: number;
  ConnectedRoomId: number | null;
  RoomTypeId: number;
  RoomTypeCode: string;
  RoomTypeName: string;
  IsActive: string;

  constructor() {
    this.RoomId = 0;
    this.RoomNumber = "";
    this.RoomStat = "";
    this.PricePerNight = 0;
    this.MaxCapacity = 0;
    this.ConnectedRoomId = null;
    this.RoomTypeId = 0;
    this.RoomTypeCode = "";
    this.RoomTypeName = "";
    this.IsActive = "";
  }
}