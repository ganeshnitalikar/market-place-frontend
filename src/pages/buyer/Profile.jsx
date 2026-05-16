import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authService } from '../../services/auth.service';
import { useAuthStore } from '../../store/authStore';
import useAuth from '../../hooks/useAuth';

const Profile = () => {
  const { user, setAuth } = useAuthStore();
  const { accessToken } = useAuth();

  const { register: regProfile, handleSubmit: handleProfile, formState: { errors: profileErrors } } = useForm({
    defaultValues: { name: user?.name },
  });

  const { register: regPwd, handleSubmit: handlePwd, reset: resetPwd, formState: { errors: pwdErrors } } = useForm();

  const { mutate: updateProfile, isPending: updatingProfile } = useMutation({
    mutationFn: (data) => {
      const fd = new FormData();
      if (data.name) fd.append('name', data.name);
      if (data.avatar?.[0]) fd.append('avatar', data.avatar[0]);
      return fetch(`${import.meta.env.VITE_API_URL}/users/me`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${accessToken}` },
        credentials: 'include',
        body: fd,
      }).then((r) => r.json());
    },
    onSuccess: (data) => {
      if (data.success) {
        useAuthStore.getState().updateUser(data.data.user);
        toast.success('Profile updated');
      } else {
        toast.error(data.message);
      }
    },
  });

  const { mutate: changePwd, isPending: changingPwd } = useMutation({
    mutationFn: authService.changePassword,
    onSuccess: () => {
      toast.success('Password changed successfully');
      resetPwd();
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to change password'),
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h1>

      <div className="card p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Personal Information</h2>
        <form onSubmit={handleProfile((data) => updateProfile(data))} className="space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-xl">
              {user?.avatar?.url
                ? <img src={user.avatar.url} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
                : user?.name?.charAt(0).toUpperCase()
              }
            </div>
            <div>
              <label className="text-sm font-medium text-primary-600 cursor-pointer hover:underline">
                Change Photo
                <input type="file" {...regProfile('avatar')} accept="image/*" className="sr-only" />
              </label>
              <p className="text-xs text-gray-400 mt-0.5">JPG, PNG max 2MB</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              {...regProfile('name', { required: 'Name is required', minLength: { value: 2, message: 'Too short' } })}
              className="input-field"
            />
            {profileErrors.name && <p className="text-xs text-red-600 mt-1">{profileErrors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input value={user?.email} disabled className="input-field bg-gray-50 text-gray-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <input value={user?.role} disabled className="input-field bg-gray-50 text-gray-500 capitalize" />
          </div>

          <button type="submit" disabled={updatingProfile} className="btn-primary">
            {updatingProfile ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Change Password</h2>
        <form onSubmit={handlePwd((data) => changePwd(data))} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <input
              type="password"
              {...regPwd('currentPassword', { required: 'Required' })}
              className="input-field"
            />
            {pwdErrors.currentPassword && <p className="text-xs text-red-600 mt-1">{pwdErrors.currentPassword.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input
              type="password"
              {...regPwd('newPassword', {
                required: 'Required',
                minLength: { value: 8, message: 'Minimum 8 characters' },
                pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, message: 'Must contain uppercase, lowercase, and number' },
              })}
              className="input-field"
            />
            {pwdErrors.newPassword && <p className="text-xs text-red-600 mt-1">{pwdErrors.newPassword.message}</p>}
          </div>

          <button type="submit" disabled={changingPwd} className="btn-primary">
            {changingPwd ? 'Changing...' : 'Change Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
