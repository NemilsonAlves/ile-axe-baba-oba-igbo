import { type ReactNode, type CSSProperties } from 'react'

interface BadgeProps {
    variant?: 'success' | 'warning' | 'danger' | 'info'
    size?: 'sm' | 'md' | 'lg'
    children: ReactNode
    className?: string
    style?: CSSProperties
}

export default function Badge({
    variant = 'info',
    size = 'md',
    children,
    className = '',
    style
}: BadgeProps) {
    const variantStyles: Record<string, CSSProperties> = {
        success: {
            background: 'var(--ax-green-100)',
            color: 'var(--ax-green-700)',
            border: '1px solid var(--ax-green-300)'
        },
        warning: {
            background: 'var(--ax-gold-100)',
            color: 'var(--ax-gold-700)',
            border: '1px solid var(--ax-gold-300)'
        },
        danger: {
            background: 'var(--ax-red-100)',
            color: 'var(--ax-red-700)',
            border: '1px solid var(--ax-red-300)'
        },
        info: {
            background: 'var(--ax-gray-100)',
            color: 'var(--ax-gray-700)',
            border: '1px solid var(--ax-gray-300)'
        }
    }

    const sizeStyles: Record<string, CSSProperties> = {
        sm: {
            padding: '4px 10px',
            fontSize: '11px',
            letterSpacing: '0.5px'
        },
        md: {
            padding: '6px 14px',
            fontSize: '12px',
            letterSpacing: '0.5px'
        },
        lg: {
            padding: '8px 18px',
            fontSize: '13px',
            letterSpacing: '0.6px'
        }
    }

    return (
        <span
            className={`badge badge-${variant} ${className}`}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                textTransform: 'uppercase',
                borderRadius: 'var(--radius-full)',
                whiteSpace: 'nowrap',
                ...variantStyles[variant],
                ...sizeStyles[size],
                ...style
            }}
        >
            {children}
        </span>
    )
}
