import { Card, Button } from '../../components/ui'

export default function Offline() {
    const handleRetry = () => {
        window.location.reload()
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
                background: 'var(--ax-bg)'
            }}
        >
            <Card
                variant="glass"
                style={{
                    maxWidth: 500,
                    textAlign: 'center',
                    padding: 48
                }}
            >
                {/* Ícone */}
                <div
                    style={{
                        width: 120,
                        height: 120,
                        margin: '0 auto 32px',
                        borderRadius: '50%',
                        background: 'var(--gradient-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 56
                    }}
                >
                    📡
                </div>

                {/* Título */}
                <h1
                    style={{
                        fontSize: 28,
                        fontWeight: 700,
                        marginBottom: 16,
                        color: 'var(--ax-brown-700)'
                    }}
                >
                    Você está offline
                </h1>

                {/* Descrição */}
                <p
                    style={{
                        fontSize: 16,
                        lineHeight: 1.6,
                        color: 'var(--ax-muted)',
                        marginBottom: 32
                    }}
                >
                    Não foi possível conectar ao servidor. Verifique sua conexão com a internet e tente novamente.
                </p>

                {/* Funcionalidades disponíveis offline */}
                <div
                    style={{
                        background: 'rgba(179,139,42,0.05)',
                        borderRadius: 'var(--radius-md)',
                        padding: 20,
                        marginBottom: 32,
                        textAlign: 'left'
                    }}
                >
                    <h3
                        style={{
                            fontSize: 14,
                            fontWeight: 600,
                            marginBottom: 12,
                            color: 'var(--ax-brown-700)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                        }}
                    >
                        Disponível offline:
                    </h3>
                    <ul
                        style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            display: 'grid',
                            gap: 8
                        }}
                    >
                        {[
                            'Visualizar dados já carregados',
                            'Navegar entre páginas visitadas',
                            'Acessar informações em cache'
                        ].map((item, i) => (
                            <li
                                key={i}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    fontSize: 14,
                                    color: 'var(--ax-muted)'
                                }}
                            >
                                <span style={{ color: 'var(--ax-green-700)' }}>✓</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Botão */}
                <Button
                    variant="primary"
                    size="lg"
                    onClick={handleRetry}
                    fullWidth
                >
                    Tentar Novamente
                </Button>
            </Card>
        </div>
    )
}
