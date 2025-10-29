export interface Tenant {
  id: number;
  name: string;
  email: string;
  phone: string;
  leaseStart: string | null;
  leaseEnd: string | null;
  paymentStatus: string;
  propertyId: number | null;
}
