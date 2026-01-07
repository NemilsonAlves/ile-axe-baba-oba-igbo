import { type ReactNode, type CSSProperties, type ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    loading?: boolean
    icon?: ReactNode
    fullWidth?: boolean
    children: ReactNode
}

export default function Button({
    variant = 'primary',
    size = 'md',
    loading = false,
    icon,
    fullWidth = false,
    disabled,
    children,
    className = '',
    style,
    ...props
}: ButtonProps) {
    const baseStyles: CSSProperties = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        fontWeight: 600,
        borderRadius: 'var(--radius-md)',
        transition: 'all var(--transition-base)',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled || loading ? 0.6 : 1,
        border: 'none',
        fontFamily: 'inherit',
        width: fullWidth ? '100%' : 'auto'
    }

    const sizeStyles: Record<string, CSSProperties> = {
        sm: {
            padding: '8px 16px',
            fontSize: '13px',
            letterSpacing: '0.3px'
        },
        md: {
            padding: '12px 24px',
            fontSize: '15px',
            letterSpacing: '0.5px'
        },
        lg: {
            padding: '16px 32px',
            fontSize: '17px',
            letterSpacing: '0.5px'
        }
    }

    const variantStyles: Record<string, CSSProperties> = {
        primary: {
            background: 'var(--gradient-primary)',
            color: 'white',
            boxShadow: '0 4px 12px rgba(179,139,42,0.3)'
        },
        secondary: {
            background: 'var(--ax-brown-700)',
            color: 'white',
            boxShadow: '0 2px 8px rgba(90,58,36,0.2)'
        },
        ghost: {
            background: 'transparent',
            color: 'var(--ax-brown-700)',
            border: '1px solid var(--ax-brown-300)',
            boxShadow: 'none'
        },
        danger: {
            background: 'var(--ax-red-700)',
            color: 'white',
            boxShadow: '0 4px 12px rgba(122,14,22,0.3)'
        }
    }

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!disabled && !loading) {
            e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'
            if (variant === 'primary') {
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(179,139,42,0.4)'
            }
        }
    }

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!disabled && !loading) {
            e.currentTarget.style.transform = 'translateY(0) scale(1)'
            e.currentTarget.style.boxShadow = variantStyles[variant].boxShadow as string
        }
    }

    return (
        <button
            className={className}
            style={{
                ...baseStyles,
                ...sizeStyles[size],
                ...variantStyles[variant],
                ...style
            }}
            disabled={disabled || loading}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            {...props}
        >
            {loading && (
                <div className="spinner" style={{ width: 16, height: 16 }} />
            )}
            {!loading && icon}
            {children}
        </button>
    )
}
