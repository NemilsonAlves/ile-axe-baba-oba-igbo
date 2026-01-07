import { useState, useEffect } from 'react'
import { Card, Button } from './ui'

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function InstallPWA() {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
    const [showInstallPrompt, setShowInstallPrompt] = useState(false)
    const [isInstalled, setIsInstalled] = useState(false)

    useEffect(() => {
        // Verificar se já está instalado
        if (window.matchMedia('(display-mode: standalone)').matches) {
            setIsInstalled(true)
            return
        }

        // Capturar evento beforeinstallprompt
        const handler = (e: Event) => {
            e.preventDefault()
            setDeferredPrompt(e as BeforeInstallPromptEvent)

            // Mostrar prompt após 30 segundos (não ser intrusivo)
            setTimeout(() => {
                const dismissed = localStorage.getItem('pwa-install-dismissed')
                if (!dismissed) {
                    setShowInstallPrompt(true)
                }
            }, 30000)
        }

        window.addEventListener('beforeinstallprompt', handler)

        // Detectar quando o app foi instalado
        window.addEventListener('appinstalled', () => {
            setIsInstalled(true)
            setShowInstallPrompt(false)
            setDeferredPrompt(null)
        })

        return () => {
            window.removeEventListener('beforeinstallprompt', handler)
        }
    }, [])

    const handleInstallClick = async () => {
        if (!deferredPrompt) return

        // Mostrar prompt de instalação nativo
        deferredPrompt.prompt()

        // Aguardar escolha do usuário
        const { outcome } = await deferredPrompt.userChoice

        if (outcome === 'accepted') {
            console.log('PWA instalado com sucesso')
        }

        setDeferredPrompt(null)
        setShowInstallPrompt(false)
    }

    const handleDismiss = () => {
        setShowInstallPrompt(false)
        localStorage.setItem('pwa-install-dismissed', 'true')
    }

    // Não mostrar nada se já estiver instalado ou não houver prompt
    if (isInstalled || !showInstallPrompt) {
        return null
    }

    return (
        <div
            style={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                zIndex: 9999,
                maxWidth: 400,
                animation: 'slideInUp 0.5s ease-out'
            }}
        >
            <Card variant="elevated" style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                    {/* Ícone */}
                    <div
                        style={{
                            width: 56,
                            height: 56,
                            borderRadius: 'var(--radius-md)',
                            background: 'var(--gradient-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 28,
                            flexShrink: 0
                        }}
                    >
                        📱
                    </div>

                    {/* Conteúdo */}
                    <div style={{ flex: 1 }}>
                        <h3
                            style={{
                                fontSize: 16,
                                fontWeight: 700,
                                marginBottom: 8,
                                color: 'var(--ax-brown-700)'
                            }}
                        >
                            Instalar Aplicativo
                        </h3>
                        <p
                            style={{
                                fontSize: 14,
                                lineHeight: 1.5,
                                color: 'var(--ax-muted)',
                                marginBottom: 16
                            }}
                        >
                            Instale o Ilê Axé em seu dispositivo para acesso rápido e funcionalidade offline.
                        </p>

                        {/* Botões */}
                        <div style={{ display: 'flex', gap: 8 }}>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={handleInstallClick}
                                style={{ flex: 1 }}
                            >
                                Instalar
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleDismiss}
                            >
                                Agora não
                            </Button>
                        </div>
                    </div>

                    {/* Botão fechar */}
                    <button
                        onClick={handleDismiss}
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: 20,
                            cursor: 'pointer',
                            color: 'var(--ax-muted)',
                            padding: 4,
                            lineHeight: 1
                        }}
                    >
                        ×
                    </button>
                </div>
            </Card>

            <style>{`
        @keyframes slideInUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
        </div>
    )
}
