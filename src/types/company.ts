export interface Company {
  id: string;
  name: string;
  logo: string;
  description?: string;
  website?: string;
  location: {
    lat: number;
    lng: number;
  };
}
