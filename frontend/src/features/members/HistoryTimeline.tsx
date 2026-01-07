import { Badge } from '../../components/ui'

interface HistoryItem {
    id: string
    tipo: string
    descricao: string | null
    valor: number | null
    data: string
}

interface HistoryTimelineProps {
    items: HistoryItem[]
    filterType?: string
}

export default function HistoryTimeline({ items, filterType }: HistoryTimelineProps) {
    const tipoConfig: Record<string, { label: string; icon: string; color: string }> = {
        EBO: { label: 'Ebó', icon: '🌿', color: 'var(--ax-green-700)' },
        BUZIOS: { label: 'Búzios', icon: '🔮', color: 'var(--ax-gold-700)' },
        FEITURA: { label: 'Feitura', icon: '⭐', color: 'var(--ax-brown-700)' },
        OBRIGACAO: { label: 'Obrigação', icon: '🕯️', color: 'var(--ax-red-700)' },
        ATENDIMENTO: { label: 'Atendimento', icon: '🙏', color: 'var(--ax-blue-700)' },
        NOTA: { label: 'Nota', icon: '📝', color: 'var(--ax-gray-700)' }
    }

    const filteredItems = filterType
        ? items.filter(item => item.tipo === filterType)
        : items

    const sortedItems = [...filteredItems].sort((a, b) =>
        new Date(b.data).getTime() - new Date(a.data).getTime()
    )

    function formatDate(dateString: string) {
        const date = new Date(dateString)
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    }

    function formatCurrency(value: number) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value)
    }

    if (sortedItems.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: 48,
                color: 'var(--ax-text-secondary)'
            }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
                <p>Nenhum registro encontrado</p>
            </div>
        )
    }

    return (
        <div className="ax-timeline" style={{ position: 'relative' }}>
            {/* Timeline Line */}
            <div style={{
                position: 'absolute',
                left: 23,
                top: 0,
                bottom: 0,
                width: 2,
                background: 'var(--ax-border)',
                zIndex: 0
            }} />

            {/* Timeline Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {sortedItems.map((item, index) => {
                    const config = tipoConfig[item.tipo] || tipoConfig.NOTA

                    return (
                        <div
                            key={item.id}
                            className="ax-timeline-item"
                            style={{
                                position: 'relative',
                                paddingLeft: 56,
                                animation: `slideUp 0.4s ease-out ${index * 0.1}s backwards`
                            }}
                        >
                            {/* Icon */}
                            <div style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                width: 48,
                                height: 48,
                                borderRadius: '50%',
                                background: 'white',
                                border: `3px solid ${config.color}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 20,
                                zIndex: 1,
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                            }}>
                                {config.icon}
                            </div>

                            {/* Content Card */}
                            <div style={{
                                background: 'white',
                                border: '1px solid var(--ax-border)',
                                borderRadius: 'var(--radius-lg)',
                                padding: 20,
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'all var(--transition-base)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                                    e.currentTarget.style.transform = 'translateX(4px)'
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
                                    e.currentTarget.style.transform = 'translateX(0)'
                                }}
                            >
                                {/* Header */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    marginBottom: 12,
                                    flexWrap: 'wrap',
                                    gap: 8
                                }}>
                                    <Badge style={{ background: `${config.color}20`, color: config.color, border: `1px solid ${config.color}40` }}>
                                        {config.label}
                                    </Badge>
                                    <span style={{
                                        fontSize: 13,
                                        color: 'var(--ax-text-secondary)',
                                        fontWeight: 500
                                    }}>
                                        {formatDate(item.data)}
                                    </span>
                                </div>

                                {/* Description */}
                                {item.descricao && (
                                    <p style={{
                                        fontSize: 15,
                                        lineHeight: 1.6,
                                        color: 'var(--ax-text-primary)',
                                        marginBottom: item.valor ? 12 : 0
                                    }}>
                                        {item.descricao}
                                    </p>
                                )}

                                {/* Value */}
                                {item.valor && (
                                    <div style={{
                                        fontSize: 18,
                                        fontWeight: 600,
                                        color: config.color,
                                        marginTop: 8
                                    }}>
                                        {formatCurrency(item.valor)}
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
