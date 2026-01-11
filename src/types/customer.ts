/**
 * Customer Types - Generated from openapi/customer.yaml
 * DO NOT EDIT MANUALLY
 * 
 * @version 1.2.0
 */

import { CustomerTier } from './invoice';

/**
 * Customer record
 */
export interface Customer {
  id: string;
  email: string;
  name: string;
  tier: CustomerTier;
  billingAddress?: Address;
  createdAt: string;
  updatedAt: string;
}

/**
 * Billing address
 */
export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

/**
 * Customer creation request
 */
export interface CreateCustomerRequest {
  email: string;
  name: string;
  tier?: CustomerTier;
  billingAddress?: Address;
}
