import { type CSSProperties } from 'react'

interface LoadingSkeletonProps {
    variant?: 'card' | 'table' | 'text' | 'circle'
    count?: number
    width?: string | number
    height?: string | number
    className?: string
    style?: CSSProperties
}

export default function LoadingSkeleton({
    variant = 'text',
    count = 1,
    width,
    height,
    className = '',
    style
}: LoadingSkeletonProps) {
    const variantStyles: Record<string, CSSProperties> = {
        card: {
            width: width || '100%',
            height: height || 140,
            borderRadius: 'var(--radius-lg)'
        },
        table: {
            width: width || '100%',
            height: height || 48,
            borderRadius: 'var(--radius-md)'
        },
        text: {
            width: width || '100%',
            height: height || 16,
            borderRadius: 'var(--radius-sm)'
        },
        circle: {
            width: width || 48,
            height: height || 48,
            borderRadius: '50%'
        }
    }

    const skeletons = Array.from({ length: count }, (_, i) => (
        <div
            key={i}
            className={`skeleton ${className}`}
            style={{
                ...variantStyles[variant],
                marginBottom: count > 1 && i < count - 1 ? 12 : 0,
                ...style
            }}
        />
    ))

    return <>{skeletons}</>
}
