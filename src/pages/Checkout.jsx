import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { addressService } from '../services/address.service';
import { orderService } from '../services/order.service';
import { useCartStore } from '../store/cartStore';
import { formatCurrency, PLACEHOLDER_IMG } from '../utils/formatters';
import { PageSpinner } from '../components/common/Spinner';
import Modal from '../components/common/Modal';

const PAYMENT_METHODS = [
  { value: 'cod', label: 'Cash on Delivery', icon: '💵' },
  { value: 'upi', label: 'UPI', icon: '📱' },
  { value: 'card', label: 'Credit / Debit Card', icon: '💳' },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalAmount, clearCart } = useCartStore();
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [showAddressModal, setShowAddressModal] = useState(false);

  const { data: addresses, isLoading, refetch } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => addressService.getAll(),
    select: (res) => {
      const list = res.data.data.addresses;
      const def = list.find((a) => a.isDefault) || list[0];
      if (def && !selectedAddress) setSelectedAddress(def._id);
      return list;
    },
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const { mutate: addAddress, isPending: addingAddress } = useMutation({
    mutationFn: (data) => addressService.create(data),
    onSuccess: ({ data }) => {
      setSelectedAddress(data.data.address._id);
      setShowAddressModal(false);
      reset();
      refetch();
      toast.success('Address added');
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to add address'),
  });

  const { mutate: placeOrder, isPending: placingOrder } = useMutation({
    mutationFn: () => orderService.create({ addressId: selectedAddress, paymentMethod }),
    onSuccess: ({ data }) => {
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/order-success', { state: { orders: data.data.orders } });
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to place order'),
  });

  if (isLoading) return <PageSpinner />;

  if (!items.length) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Delivery Address</h2>
              <button onClick={() => setShowAddressModal(true)} className="text-sm text-primary-600 font-medium hover:underline">
                + Add New
              </button>
            </div>

            {addresses?.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-gray-500 text-sm mb-3">No address saved yet</p>
                <button onClick={() => setShowAddressModal(true)} className="btn-primary text-sm">Add Address</button>
              </div>
            ) : (
              <div className="space-y-3">
                {addresses?.map((addr) => (
                  <label
                    key={addr._id}
                    className={`flex gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                      selectedAddress === addr._id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      value={addr._id}
                      checked={selectedAddress === addr._id}
                      onChange={() => setSelectedAddress(addr._id)}
                      className="mt-1 text-primary-600"
                    />
                    <div>
                      <p className="font-medium text-sm text-gray-900">{addr.fullName} · {addr.phone}</p>
                      <p className="text-sm text-gray-500">{addr.addressLine1}, {addr.city}, {addr.state} - {addr.postalCode}</p>
                      {addr.isDefault && <span className="badge bg-primary-100 text-primary-700 mt-1">Default</span>}
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Payment Method</h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.value}
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    paymentMethod === method.value ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={() => setPaymentMethod(method.value)}
                    className="text-primary-600"
                  />
                  <span className="text-lg">{method.icon}</span>
                  <span className="font-medium text-sm text-gray-900">{method.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="card p-6 sticky top-20">
            <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.product?._id} className="flex gap-2 text-sm">
                  <img src={item.product?.images?.[0]?.url || PLACEHOLDER_IMG} className="w-10 h-10 rounded object-cover bg-gray-100" onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 line-clamp-1">{item.product?.name}</p>
                    <p className="text-gray-500">×{item.quantity}</p>
                  </div>
                  <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{formatCurrency(totalAmount)}</span></div>
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="text-green-600">Free</span></div>
              <div className="flex justify-between font-bold text-gray-900 text-base pt-1 border-t border-gray-100">
                <span>Total</span><span>{formatCurrency(totalAmount)}</span>
              </div>
            </div>
            <button
              onClick={() => placeOrder()}
              disabled={!selectedAddress || placingOrder}
              className="btn-primary w-full mt-4"
            >
              {placingOrder ? 'Placing Order...' : 'Place Order'}
            </button>
            {!selectedAddress && (
              <p className="text-xs text-red-500 text-center mt-2">Please select a delivery address</p>
            )}
          </div>
        </div>
      </div>

      <Modal isOpen={showAddressModal} onClose={() => setShowAddressModal(false)} title="Add New Address">
        <form onSubmit={handleSubmit((data) => addAddress(data))} className="space-y-4">
          {[
            { name: 'fullName', label: 'Full Name', placeholder: 'John Doe' },
            { name: 'phone', label: 'Phone', placeholder: '+91 98765 43210' },
            { name: 'addressLine1', label: 'Address Line 1', placeholder: '123 Main Street' },
            { name: 'addressLine2', label: 'Address Line 2 (Optional)', placeholder: 'Apt 4B', required: false },
            { name: 'city', label: 'City', placeholder: 'Mumbai' },
            { name: 'state', label: 'State', placeholder: 'Maharashtra' },
            { name: 'postalCode', label: 'Postal Code', placeholder: '400001' },
          ].map(({ name, label, placeholder, required = true }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input
                {...register(name, required ? { required: `${label} is required` } : {})}
                placeholder={placeholder}
                className="input-field"
              />
              {errors[name] && <p className="text-xs text-red-600 mt-1">{errors[name].message}</p>}
            </div>
          ))}
          <div className="flex items-center gap-2">
            <input type="checkbox" {...register('isDefault')} id="isDefault" className="text-primary-600" />
            <label htmlFor="isDefault" className="text-sm text-gray-700">Set as default address</label>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowAddressModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={addingAddress} className="btn-primary flex-1">
              {addingAddress ? 'Saving...' : 'Save Address'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Checkout;
