export class RoomPagingListObj {
  RoomId: number;
  RoomNumber: string;
  RoomStat: string;
  RoomTypeId: number;
  PricePerNight: number;
  MaxCapacity: number;
  ConnectedRoomId: number | null;
  RowVersion: string | null;

  constructor() {
    this.RoomId = 0;
    this.RoomNumber = "";
    this.RoomStat = "";
    this.RoomTypeId = 0;
    this.PricePerNight = 0;
    this.MaxCapacity = 0;
    this.ConnectedRoomId = null;
    this.RowVersion = null;
  }
}
