import clsx from 'clsx';

const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'h-4 w-4 border-2', md: 'h-8 w-8 border-[3px]', lg: 'h-12 w-12 border-4' };
  return (
    <div
      className={clsx(
        'animate-spin rounded-full border-gray-200 border-t-primary-600',
        sizes[size],
        className
      )}
    />
  );
};

export const PageSpinner = () => (
  <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
    <div className="relative">
      <div className="w-12 h-12 rounded-full border-4 border-gray-100" />
      <div className="absolute inset-0 w-12 h-12 rounded-full border-4 border-t-primary-600 animate-spin" />
    </div>
    <p className="text-sm text-gray-400 font-medium animate-pulse">Loading products...</p>
  </div>
);

export default Spinner;
