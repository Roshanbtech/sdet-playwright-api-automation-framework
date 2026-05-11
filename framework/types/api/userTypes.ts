export interface GeoLocation {
  lat: string;
  long: string;
}

export interface Address {
  geolocation: GeoLocation;
  city: string;
  street: string;
  number: number;
  zipcode: string;
}

export interface Name {
  firstname: string;
  lastname: string;
}

export interface UserResponse {
  id: number;
  email: string;
  username: string;
  password: string;
  name?: Name;
  address?: Address;
  phone?: string;
  __v?: number;
}