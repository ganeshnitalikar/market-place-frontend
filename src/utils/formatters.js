export const PLACEHOLDER_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23F3F4F6'/%3E%3Cg transform='translate(152%2C148)'%3E%3Crect x='0' y='18' width='96' height='72' rx='6' fill='%23E5E7EB'/%3E%3Cpath d='M28 18 L34 6 L62 6 L68 18 Z' fill='%23E5E7EB'/%3E%3Ccircle cx='48' cy='56' r='18' fill='%23F3F4F6'/%3E%3Ccircle cx='48' cy='56' r='11' fill='%23D1D5DB'/%3E%3C/g%3E%3Ctext x='200' y='258' text-anchor='middle' font-family='system-ui%2Csans-serif' font-size='13' fill='%239CA3AF'%3ENo Image%3C/text%3E%3C/svg%3E";

export const formatCurrency = (amount, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);

export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date));

export const formatDateTime = (date) =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(new Date(date));

export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong';

export const ORDER_STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-indigo-100 text-indigo-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};
