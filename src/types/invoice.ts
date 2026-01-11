/**
 * Invoice Types - Generated from openapi/invoice.yaml
 * DO NOT EDIT MANUALLY - regenerate with `npm run generate:types`
 * 
 * @version 2.4.0
 * @canonical This is the authoritative type definition for Invoice
 */

/**
 * Invoice lifecycle status
 */
export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  PAID = 'PAID',
  PARTIALLY_REFUNDED = 'PARTIALLY_REFUNDED',
  REFUNDED = 'REFUNDED',
  VOID = 'VOID',
  OVERDUE = 'OVERDUE',
}

/**
 * Customer pricing tier - determines discount rates
 */
export enum CustomerTier {
  STARTER = 'STARTER',
  PROFESSIONAL = 'PROFESSIONAL',
  ENTERPRISE = 'ENTERPRISE',
  PARTNER = 'PARTNER',
}

/**
 * Individual line item on an invoice
 */
export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPriceCents: number;
  totalCents: number;
  productId?: string;
  isProrated?: boolean;
  proratedDays?: number;
}

/**
 * Input for creating a line item
 */
export interface LineItemInput {
  description: string;
  quantity: number;
  unitPriceCents: number;
  productId?: string;
}

/**
 * Complete invoice record
 */
export interface Invoice {
  id: string;
  customerId: string;
  customerTier: CustomerTier;
  lineItems: LineItem[];
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
  currency: string;
  status: InvoiceStatus;
  partialRefundAmount?: number;
  billingPeriodStart?: string;
  billingPeriodEnd?: string;
  createdAt: string;
  paidAt?: string;
  metadata?: Record<string, string>;
}

/**
 * Request payload for creating an invoice
 */
export interface CreateInvoiceRequest {
  customerId: string;
  lineItems: LineItemInput[];
  currency: string;
  billingPeriodStart?: string;
  billingPeriodEnd?: string;
  metadata?: Record<string, string>;
}

/**
 * Query parameters for listing invoices
 */
export interface ListInvoicesParams {
  customerId?: string;
  status?: InvoiceStatus;
}
