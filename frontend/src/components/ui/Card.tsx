import { type ReactNode, type CSSProperties } from 'react'

interface CardProps {
    variant?: 'default' | 'glass' | 'elevated'
    hover?: boolean
    loading?: boolean
    className?: string
    style?: CSSProperties
    children: ReactNode
    onClick?: () => void
}

export default function Card({
    variant = 'default',
    hover = false,
    loading = false,
    className = '',
    style,
    children,
    onClick
}: CardProps) {
    const baseStyles: CSSProperties = {
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-lg)',
        transition: 'all var(--transition-base)',
        position: 'relative',
        overflow: 'hidden'
    }

    const variantStyles: Record<string, CSSProperties> = {
        default: {
            background: 'var(--ax-white)',
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: 'var(--shadow-md)'
        },
        glass: {
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.6)',
            boxShadow: 'var(--shadow-md)'
        },
        elevated: {
            background: 'var(--ax-white)',
            border: 'none',
            boxShadow: 'var(--shadow-lg)'
        }
    }

    const hoverStyles: CSSProperties = hover ? {
        cursor: 'pointer'
    } : {}

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
        if (hover) {
            e.currentTarget.style.transform = 'translateY(-4px)'
            e.currentTarget.style.boxShadow = 'var(--shadow-xl)'
        }
    }

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        if (hover) {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = variantStyles[variant].boxShadow as string
        }
    }

    if (loading) {
        return (
            <div
                className={`skeleton ${className}`}
                style={{
                    ...baseStyles,
                    ...variantStyles[variant],
                    ...style,
                    height: 140
                }}
            />
        )
    }

    return (
        <div
            className={`ax-card ${className}`}
            style={{
                ...baseStyles,
                ...variantStyles[variant],
                ...hoverStyles,
                ...style
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            {children}
            {/* Barra inferior com gradiente */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 3,
                background: 'var(--gradient-primary)',
                opacity: 0.6
            }} />
        </div>
    )
}
