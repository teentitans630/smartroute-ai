export type UserRole = 'driver' | 'authority';

export interface AuthUser {
  id: string;
  name: string;
  identifier: string; // Email or mobile number
  role: UserRole;
  unitOrVehicle: string;
  isDemo?: boolean;
}
