export class Appareil {
  id: number;
  name: string;
  status: string;

  constructor(name: string, status: string, id?: number) {
    this.id = id || Date.now();
    this.name = name;
    this.status = status;
  }
}
