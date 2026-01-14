import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
};

const base = 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
	primary: 'bg-blue-600 text-white hover:bg-blue-700',
	secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
	danger: 'bg-red-600 text-white hover:bg-red-700',
	ghost: 'bg-transparent text-gray-900 hover:bg-gray-100',
};

export default function Button({ children, variant = 'primary', className: cls = '', ...props }: ButtonProps) {
	const className = `${base} ${variants[variant]} ${cls}`;

	return (
		<button {...props} className={className}>
			{children}
		</button>
	);
}

