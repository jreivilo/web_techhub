export interface Company {
  id: string;
  name: string;
  logo: string;
  location: {
    lat: number;
    lng: number;
  };
}
