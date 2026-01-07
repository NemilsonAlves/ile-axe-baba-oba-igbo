import { Card, Button, Input, Badge, LoadingSkeleton } from '../../components/ui'
import { useState } from 'react'

export default function ComponentsDemo() {
    const [inputValue, setInputValue] = useState('')
    const [loading, setLoading] = useState(false)

    return (
        <div className="ax-main" style={{ maxWidth: 1200, margin: '0 auto', padding: 32 }}>
            <h1 style={{ marginBottom: 32, fontSize: 32, fontWeight: 700 }}>
                Componentes Premium
            </h1>

            {/* Cards */}
            <section style={{ marginBottom: 48 }}>
                <h2 style={{ marginBottom: 20, fontSize: 24 }}>Cards</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
                    <Card variant="default" hover>
                        <h3 style={{ marginBottom: 8 }}>Card Default</h3>
                        <p style={{ color: 'var(--ax-muted)' }}>Com hover effect</p>
                    </Card>

                    <Card variant="glass" hover>
                        <h3 style={{ marginBottom: 8 }}>Card Glass</h3>
                        <p style={{ color: 'var(--ax-muted)' }}>Com glassmorphism</p>
                    </Card>

                    <Card variant="elevated">
                        <h3 style={{ marginBottom: 8 }}>Card Elevated</h3>
                        <p style={{ color: 'var(--ax-muted)' }}>Com sombra elevada</p>
                    </Card>

                    <Card loading><div /></Card>
                </div>
            </section>

            {/* Buttons */}
            <section style={{ marginBottom: 48 }}>
                <h2 style={{ marginBottom: 20, fontSize: 24 }}>Buttons</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="primary" size="sm">Small</Button>
                    <Button variant="primary" size="lg">Large</Button>
                    <Button variant="primary" loading={loading} onClick={() => {
                        setLoading(true)
                        setTimeout(() => setLoading(false), 2000)
                    }}>
                        {loading ? 'Carregando...' : 'Com Loading'}
                    </Button>
                    <Button variant="primary" disabled>Disabled</Button>
                </div>
            </section>

            {/* Inputs */}
            <section style={{ marginBottom: 48 }}>
                <h2 style={{ marginBottom: 20, fontSize: 24 }}>Inputs</h2>
                <div style={{ display: 'grid', gap: 20, maxWidth: 500 }}>
                    <Input
                        label="Email"
                        type="email"
                        value={inputValue}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
                        fullWidth
                    />
                    <Input
                        label="Com erro"
                        error="Este campo é obrigatório"
                        fullWidth
                    />
                    <Input
                        label="Com sucesso"
                        success
                        value="valor@valido.com"
                        fullWidth
                    />
                    <Input
                        label="Com ícone"
                        icon={<span>📧</span>}
                        fullWidth
                    />
                </div>
            </section>

            {/* Badges */}
            <section style={{ marginBottom: 48 }}>
                <h2 style={{ marginBottom: 20, fontSize: 24 }}>Badges</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                    <Badge variant="success">Pago</Badge>
                    <Badge variant="warning">Pendente</Badge>
                    <Badge variant="danger">Atrasado</Badge>
                    <Badge variant="info">Info</Badge>
                    <Badge variant="success" size="sm">Small</Badge>
                    <Badge variant="success" size="lg">Large</Badge>
                </div>
            </section>

            {/* Loading Skeletons */}
            <section style={{ marginBottom: 48 }}>
                <h2 style={{ marginBottom: 20, fontSize: 24 }}>Loading Skeletons</h2>
                <div style={{ display: 'grid', gap: 20 }}>
                    <div>
                        <p style={{ marginBottom: 12, fontWeight: 600 }}>Card Skeleton:</p>
                        <LoadingSkeleton variant="card" />
                    </div>
                    <div>
                        <p style={{ marginBottom: 12, fontWeight: 600 }}>Text Skeleton:</p>
                        <LoadingSkeleton variant="text" count={3} />
                    </div>
                    <div>
                        <p style={{ marginBottom: 12, fontWeight: 600 }}>Circle Skeleton:</p>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <LoadingSkeleton variant="circle" />
                            <LoadingSkeleton variant="circle" />
                            <LoadingSkeleton variant="circle" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
