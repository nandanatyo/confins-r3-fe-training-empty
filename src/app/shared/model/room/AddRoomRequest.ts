export class AddRoomRequest {
  roomId: number;
  roomNumber: string;
  roomStat: string;
  roomTypeId: number;
  pricePerNight: number;
  maxCapacity: number;
  connectedRoomId: number;
}