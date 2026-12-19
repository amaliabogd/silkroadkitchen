export const CUSTOMER_PROFILE_KEY = 'silk-road-kitchen.customer-profile';

export type CustomerProfile = {
  id: string;
  name: string;
  phone: string;
};

export function isCustomerProfile(value: unknown): value is CustomerProfile {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const profile = value as Partial<CustomerProfile>;

  return (
    typeof profile.id === 'string' &&
    typeof profile.name === 'string' &&
    profile.name.trim().length > 0 &&
    typeof profile.phone === 'string' &&
    /^\+998\d{9}$/.test(profile.phone)
  );
}
