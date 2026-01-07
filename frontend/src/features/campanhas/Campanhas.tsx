import { Card, Button, Badge } from '../../components/ui'

export default function Campanhas() {
  const campanhas = [
    { id: 1, nome: 'Reforma do Barracão', meta: 10000, arrecadado: 7500 },
    { id: 2, nome: 'Festa de Oxalá', meta: 5000, arrecadado: 4200 },
    { id: 3, nome: 'Compra de Instrumentos', meta: 3000, arrecadado: 1800 }
  ]

  const getPercentual = (arrecadado: number, meta: number) => {
    return Math.min((arrecadado / meta) * 100, 100)
  }

  const getStatusBadge = (percentual: number) => {
    if (percentual >= 100) return <Badge variant="success">Concluída</Badge>
    if (percentual >= 75) return <Badge variant="success">Quase lá!</Badge>
    if (percentual >= 50) return <Badge variant="warning">Em andamento</Badge>
    return <Badge variant="info">Iniciando</Badge>
  }

  return (
    <section className="ax-card" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
      <Card variant="glass" style={{ marginBottom: 24 }}>
        <h2 style={{ marginBottom: 24, fontSize: 28, fontWeight: 700 }}>Campanhas de Arrecadação</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
          {campanhas.map((campanha, index) => {
            const percentual = getPercentual(campanha.arrecadado, campanha.meta)

            return (
              <Card
                key={campanha.id}
                variant="elevated"
                hover
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s backwards`
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 600, color: 'var(--ax-brown-700)', flex: 1 }}>
                    {campanha.nome}
                  </h3>
                  {getStatusBadge(percentual)}
                </div>

                {/* Valores */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: 13, color: 'var(--ax-muted)' }}>Arrecadado</span>
                    <strong style={{ fontSize: 15, color: 'var(--ax-green-700)' }}>
                      R$ {campanha.arrecadado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, color: 'var(--ax-muted)' }}>Meta</span>
                    <strong style={{ fontSize: 15, color: 'var(--ax-brown-700)' }}>
                      R$ {campanha.meta.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </strong>
                  </div>
                </div>

                {/* Progress Bar */}
                <div style={{ marginBottom: 16 }}>
                  <div className="progress-bar" style={{ height: 10 }}>
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentual}%`,
                        transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1) 0.3s'
                      }}
                    />
                  </div>
                  <div style={{ textAlign: 'center', marginTop: 8, fontSize: 14, fontWeight: 600, color: 'var(--ax-gold-700)' }}>
                    {percentual.toFixed(1)}% atingido
                  </div>
                </div>

                {/* Botão de ação */}
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => alert(`Contribuir para: ${campanha.nome}`)}
                >
                  Contribuir
                </Button>
              </Card>
            )
          })}
        </div>

        {/* Card de nova campanha */}
        <Card
          variant="glass"
          hover
          style={{
            marginTop: 20,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 120,
            border: '2px dashed var(--ax-gold-500)'
          }}
          onClick={() => alert('Criar nova campanha')}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>+</div>
            <strong style={{ color: 'var(--ax-gold-700)' }}>Nova Campanha</strong>
          </div>
        </Card>
      </Card>
    </section>
  )
}
