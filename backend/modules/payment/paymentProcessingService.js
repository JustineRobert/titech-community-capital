/** ESM compatibility facade for the CommonJS payment processing service. */
import moduleValue from './paymentProcessingService.cjs';
export const PaymentProcessingService = moduleValue.PaymentProcessingService;
export const PaymentProcessingError = moduleValue.PaymentProcessingError;
export const createPaymentProcessingService = moduleValue.createPaymentProcessingService;
export const PAYMENT_TYPES = moduleValue.PAYMENT_TYPES;
export const PAYMENT_DIRECTIONS = moduleValue.PAYMENT_DIRECTIONS;
export const PAYMENT_STATES = moduleValue.PAYMENT_STATES;
export const PAYMENT_PROCESSING_ERROR_CODES = moduleValue.PAYMENT_PROCESSING_ERROR_CODES;
export default moduleValue;
