type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
};

export default function Button({ children, variant = 'primary' }: ButtonProps) {
  const baseClasses = 'rounded-xl px-6 py-3 font-semibold transition duration-200';

  const variants = {
    primary: 'bg-red-600 text-white hover:bg-red-500',

    secondary: 'border border-white/20 bg-white/5 text-white hover:bg-white/10',
  };

  return <button className={`${baseClasses} ${variants[variant]}`}>{children}</button>;
}
