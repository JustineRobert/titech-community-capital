/** ESM compatibility facade for the canonical CommonJS provider interface. */
import moduleValue from './providerInterface.cjs';
export const PaymentProviderInterface = moduleValue.PaymentProviderInterface;
export const PaymentProviderAdapter = moduleValue.PaymentProviderAdapter;
export const ProviderInterfaceError = moduleValue.ProviderInterfaceError;
export const createPaymentProviderInterface = moduleValue.createPaymentProviderInterface;
export const createPaymentProviderAdapter = moduleValue.createPaymentProviderAdapter;
export const PROVIDER_OPERATION_TYPES = moduleValue.PROVIDER_OPERATION_TYPES;
export const PROVIDER_OUTCOMES = moduleValue.PROVIDER_OUTCOMES;
export const PROVIDER_ERROR_CATEGORIES = moduleValue.PROVIDER_ERROR_CATEGORIES;
export const PROVIDER_CAPABILITIES = moduleValue.PROVIDER_CAPABILITIES;
export const PROVIDER_INTERFACE_ERROR_CODES = moduleValue.PROVIDER_INTERFACE_ERROR_CODES;
export default moduleValue;
