import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { addressService } from '../../services/address.service';
import { PageSpinner } from '../../components/common/Spinner';
import Modal from '../../components/common/Modal';

const FIELDS = [
  { name: 'fullName', label: 'Full Name', placeholder: 'John Doe' },
  { name: 'phone', label: 'Phone', placeholder: '+91 98765 43210' },
  { name: 'addressLine1', label: 'Address Line 1', placeholder: '123 Main Street' },
  { name: 'addressLine2', label: 'Address Line 2 (Optional)', placeholder: 'Apt 4B', required: false },
  { name: 'city', label: 'City', placeholder: 'Mumbai' },
  { name: 'state', label: 'State', placeholder: 'Maharashtra' },
  { name: 'postalCode', label: 'Postal Code', placeholder: '400001' },
];

const AddressForm = ({ onSubmit, isPending, onCancel, defaultValues }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {FIELDS.map(({ name, label, placeholder, required = true }) => (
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
        <label htmlFor="isDefault" className="text-sm text-gray-700">Set as default</label>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={isPending} className="btn-primary flex-1">
          {isPending ? 'Saving...' : 'Save Address'}
        </button>
      </div>
    </form>
  );
};

const Addresses = () => {
  const queryClient = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [editAddr, setEditAddr] = useState(null);

  const { data: addresses, isLoading } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => addressService.getAll(),
    select: (res) => res.data.data.addresses,
  });

  const invalidate = () => queryClient.invalidateQueries(['addresses']);

  const { mutate: create, isPending: creating } = useMutation({
    mutationFn: addressService.create,
    onSuccess: () => { toast.success('Address added'); setShowAdd(false); invalidate(); },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed'),
  });

  const { mutate: update, isPending: updating } = useMutation({
    mutationFn: ({ id, data }) => addressService.update(id, data),
    onSuccess: () => { toast.success('Address updated'); setEditAddr(null); invalidate(); },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed'),
  });

  const { mutate: remove } = useMutation({
    mutationFn: addressService.delete,
    onSuccess: () => { toast.success('Address deleted'); invalidate(); },
  });

  const { mutate: setDefault } = useMutation({
    mutationFn: addressService.setDefault,
    onSuccess: () => { toast.success('Default address updated'); invalidate(); },
  });

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Addresses</h1>
        <button onClick={() => setShowAdd(true)} className="btn-primary text-sm">+ Add Address</button>
      </div>

      {addresses?.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-gray-500 mb-4">No addresses saved yet</p>
          <button onClick={() => setShowAdd(true)} className="btn-primary">Add Your First Address</button>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses?.map((addr) => (
            <div key={addr._id} className={`card p-5 ${addr.isDefault ? 'ring-2 ring-primary-500' : ''}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900">{addr.fullName}</p>
                    {addr.isDefault && <span className="badge bg-primary-100 text-primary-700">Default</span>}
                  </div>
                  <p className="text-sm text-gray-600">{addr.phone}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {addr.addressLine1}{addr.addressLine2 ? `, ${addr.addressLine2}` : ''}
                  </p>
                  <p className="text-sm text-gray-600">{addr.city}, {addr.state} - {addr.postalCode}</p>
                  <p className="text-sm text-gray-600">{addr.country}</p>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  <button onClick={() => setEditAddr(addr)} className="text-primary-600 hover:underline">Edit</button>
                  {!addr.isDefault && (
                    <button onClick={() => setDefault(addr._id)} className="text-gray-500 hover:text-primary-600 hover:underline">
                      Set Default
                    </button>
                  )}
                  <button onClick={() => remove(addr._id)} className="text-red-500 hover:underline">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add New Address">
        <AddressForm onSubmit={create} isPending={creating} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!editAddr} onClose={() => setEditAddr(null)} title="Edit Address">
        {editAddr && (
          <AddressForm
            defaultValues={editAddr}
            onSubmit={(data) => update({ id: editAddr._id, data })}
            isPending={updating}
            onCancel={() => setEditAddr(null)}
          />
        )}
      </Modal>
    </div>
  );
};

export default Addresses;
