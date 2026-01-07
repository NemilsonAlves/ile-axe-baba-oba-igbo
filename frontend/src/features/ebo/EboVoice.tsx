import { useEffect, useMemo, useRef, useState } from 'react'
import { Card, Button, Input, Badge } from '../../components/ui'

type Item = {
  id: string
  nome: string
  quantidade: number
  valor: number
}

function parseEboText(input: string): Partial<Item> | null {
  const text = input.toLowerCase().trim()
  if (text.includes('finalizar ebó')) return { nome: 'FINALIZAR' }
  const m = text.match(/adicionar\s+(\d+(?:[,.]\d+)?)\s+(?:\w+\s+)?(?:de\s+)?(.+?)\s+por\s+(\d+(?:[,.]\d+)?)/)
  if (!m) return null
  const quantidade = parseFloat(m[1].replace(',', '.'))
  let nome = m[2].replace(/\s+reais?$/, '').replace(/\s+r\$?$/, '').trim()
  const valor = parseFloat(m[3].replace(',', '.'))
  return { nome, quantidade, valor }
}

export default function EboVoice() {
  const [items, setItems] = useState<Item[]>([])
  const [listening, setListening] = useState(false)
  const [valorRecebido, setValorRecebido] = useState('')
  const Recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (!Recognition) return
    const r = new Recognition()
    r.lang = 'pt-BR'
    r.continuous = true
    r.interimResults = false
    r.onresult = (e: any) => {
      const t = Array.from(e.results).map((r: any) => r[0].transcript).join(' ')
      const parsed = parseEboText(t)
      if (!parsed) return
      if (parsed.nome === 'FINALIZAR') {
        setListening(false)
        r.stop()
        return
      }
      if (parsed.nome && parsed.quantidade && parsed.valor !== undefined) {
        setItems(prev => [
          ...prev,
          {
            id: Math.random().toString(36).slice(2),
            nome: parsed.nome!,
            quantidade: parsed.quantidade as number,
            valor: parsed.valor as number
          }
        ])
      }
    }
    recognitionRef.current = r
  }, [])

  const totalGasto = useMemo(() => items.reduce((s, i) => s + i.valor, 0), [items])
  const lucro = useMemo(() => {
    const recebido = parseFloat(valorRecebido.replace(',', '.') || '0')
    return recebido - totalGasto
  }, [valorRecebido, totalGasto])

  function start() {
    if (!recognitionRef.current) return
    recognitionRef.current.start()
    setListening(true)
  }

  function stop() {
    if (!recognitionRef.current) return
    recognitionRef.current.stop()
    setListening(false)
  }

  async function finalizar() {
    if (items.length === 0) return alert('Adicione itens antes de finalizar')
    const recebido = parseFloat(valorRecebido.replace(',', '.') || '0')
    if (recebido <= 0) return alert('Informe o valor recebido')

    try {
      await fetch('http://localhost:4000/api/ebo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify({ items, valorRecebido: recebido })
      })
      alert('Ebó registrado com sucesso!')
      setItems([])
      setValorRecebido('')
    } catch {
      alert('Erro ao registrar ebó')
    }
  }

  return (
    <section className="ax-card" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
      <Card variant="glass" style={{ marginBottom: 24 }}>
        <h2 style={{ marginBottom: 24, fontSize: 28, fontWeight: 700 }}>Registro de Ebó por Voz</h2>

        {/* Controles de Gravação */}
        <Card variant="elevated" style={{ marginBottom: 24 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: 16 }}>
              {listening && (
                <Badge variant="danger" size="lg">
                  🎤 Gravando...
                </Badge>
              )}
              {!listening && (
                <Badge variant="info" size="lg">
                  Pronto para gravar
                </Badge>
              )}
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant={listening ? 'danger' : 'primary'}
                size="lg"
                onClick={listening ? stop : start}
                icon={listening ? '⏹' : '🎤'}
              >
                {listening ? 'Parar Gravação' : 'Iniciar Gravação'}
              </Button>
            </div>

            <div style={{ marginTop: 16, fontSize: 13, color: 'var(--ax-muted)', lineHeight: 1.6 }}>
              <p><strong>Comandos de voz:</strong></p>
              <p>"Adicionar [quantidade] [nome do item] por [valor]"</p>
              <p>Exemplo: "Adicionar 3 velas por 15"</p>
            </div>
          </div>
        </Card>

        {/* Tabela de Itens */}
        {items.length > 0 && (
          <Card variant="default" style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 16, fontSize: 18, fontWeight: 600 }}>Itens Adicionados</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Item</th>
                    <th style={{ textAlign: 'center', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Qtd</th>
                    <th style={{ textAlign: 'right', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Valor</th>
                    <th style={{ textAlign: 'center', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id} style={{ transition: 'background var(--transition-base)' }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(179,139,42,0.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)' }}>
                        <strong>{item.nome}</strong>
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)', textAlign: 'center' }}>
                        {item.quantidade}
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)', textAlign: 'right', color: 'var(--ax-red-700)' }}>
                        R$ {item.valor.toFixed(2)}
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)', textAlign: 'center' }}>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => setItems(items.filter(i => i.id !== item.id))}
                        >
                          Remover
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Totalizadores e Finalização */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          <Card variant="elevated">
            <h4 style={{ marginBottom: 12, fontSize: 15, color: 'var(--ax-muted)' }}>Total Gasto</h4>
            <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-red-700)' }}>
              R$ {totalGasto.toFixed(2)}
            </div>
          </Card>

          <Card variant="elevated">
            <Input
              label="Valor Recebido"
              type="text"
              value={valorRecebido}
              onChange={(e) => setValorRecebido(e.target.value)}
              fullWidth
            />
          </Card>

          <Card variant="elevated">
            <h4 style={{ marginBottom: 12, fontSize: 15, color: 'var(--ax-muted)' }}>Lucro</h4>
            <div style={{ fontSize: 32, fontWeight: 700, color: lucro >= 0 ? 'var(--ax-green-700)' : 'var(--ax-red-700)' }}>
              R$ {lucro.toFixed(2)}
            </div>
          </Card>
        </div>

        {/* Botão Finalizar */}
        {items.length > 0 && (
          <div style={{ marginTop: 24 }}>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={finalizar}
            >
              Finalizar e Salvar Ebó
            </Button>
          </div>
        )}
      </Card>
    </section>
  )
}
