import { useState, useEffect } from 'react'
import { Badge } from './ui'

export default function ConnectionStatus() {
    const [isOnline, setIsOnline] = useState(navigator.onLine)
    const [showNotification, setShowNotification] = useState(false)

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true)
            setShowNotification(true)
            setTimeout(() => setShowNotification(false), 3000)
        }

        const handleOffline = () => {
            setIsOnline(false)
            setShowNotification(true)
        }

        window.addEventListener('online', handleOnline)
        window.addEventListener('offline', handleOffline)

        return () => {
            window.removeEventListener('online', handleOnline)
            window.removeEventListener('offline', handleOffline)
        }
    }, [])

    // Não mostrar nada se estiver online e sem notificação
    if (isOnline && !showNotification) {
        return null
    }

    return (
        <div
            style={{
                position: 'fixed',
                top: 80,
                right: 24,
                zIndex: 9998,
                animation: showNotification ? 'slideInRight 0.3s ease-out' : 'none'
            }}
        >
            <Badge
                variant={isOnline ? 'success' : 'danger'}
                size="md"
                style={{
                    padding: '10px 16px',
                    fontSize: 13,
                    fontWeight: 600,
                    boxShadow: 'var(--shadow-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8
                }}
            >
                <span
                    style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: isOnline ? 'var(--ax-green-500)' : 'var(--ax-red-500)',
                        animation: 'pulse 2s infinite'
                    }}
                />
                {isOnline ? 'Online' : 'Offline'}
            </Badge>

            <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
        </div>
    )
}
