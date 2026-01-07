import { type ReactNode, type InputHTMLAttributes, useState } from 'react'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label?: string
    error?: string
    success?: boolean
    icon?: ReactNode
    fullWidth?: boolean
}

export default function Input({
    label,
    error,
    success = false,
    icon,
    fullWidth = false,
    className = '',
    style,
    value,
    ...props
}: InputProps) {
    const [focused, setFocused] = useState(false)
    const hasValue = value !== undefined && value !== ''

    return (
        <div style={{
            position: 'relative',
            width: fullWidth ? '100%' : 'auto',
            marginBottom: error ? 24 : 0
        }}>
            {/* Input */}
            <div style={{ position: 'relative' }}>
                {icon && (
                    <div style={{
                        position: 'absolute',
                        left: 12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: focused ? 'var(--ax-gold-700)' : 'var(--ax-gray-500)',
                        transition: 'color var(--transition-base)',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        {icon}
                    </div>
                )}

                <input
                    className={className}
                    style={{
                        width: '100%',
                        padding: icon ? '14px 14px 14px 44px' : '14px',
                        fontSize: '15px',
                        border: `2px solid ${error ? 'var(--ax-red-500)' :
                            success ? 'var(--ax-green-500)' :
                                focused ? 'var(--ax-gold-700)' :
                                    'var(--ax-gray-300)'
                            }`,
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--ax-white)',
                        color: 'var(--ax-black)',
                        outline: 'none',
                        transition: 'all var(--transition-base)',
                        boxShadow: focused ? `0 0 0 3px ${error ? 'rgba(154,18,32,0.1)' :
                            success ? 'rgba(20,86,62,0.1)' :
                                'rgba(179,139,42,0.15)'
                            }` : 'none',
                        ...style
                    }}
                    value={value}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    {...props}
                />

                {/* Label flutuante */}
                {label && (
                    <label style={{
                        position: 'absolute',
                        left: icon ? 44 : 14,
                        top: focused || hasValue ? -10 : '50%',
                        transform: focused || hasValue ? 'translateY(0)' : 'translateY(-50%)',
                        fontSize: focused || hasValue ? 12 : 15,
                        fontWeight: 500,
                        color: focused ? 'var(--ax-gold-700)' : 'var(--ax-gray-500)',
                        background: 'var(--ax-white)',
                        padding: '0 6px',
                        transition: 'all var(--transition-base)',
                        pointerEvents: 'none'
                    }}>
                        {label}
                    </label>
                )}

                {/* Ícone de validação */}
                {(error || success) && (
                    <div style={{
                        position: 'absolute',
                        right: 12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: error ? 'var(--ax-red-500)' : 'var(--ax-green-500)',
                        fontSize: 18
                    }}>
                        {error ? '⚠' : '✓'}
                    </div>
                )}
            </div>

            {/* Mensagem de erro */}
            {error && (
                <div style={{
                    marginTop: 6,
                    fontSize: 13,
                    color: 'var(--ax-red-700)',
                    fontWeight: 500
                }}>
                    {error}
                </div>
            )}
        </div>
    )
}
