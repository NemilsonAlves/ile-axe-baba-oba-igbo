import { useState, type ReactNode } from 'react'

interface Tab {
    id: string
    label: string
    icon?: string
    content: ReactNode
}

interface TabsProps {
    tabs: Tab[]
    defaultTab?: string
}

export default function Tabs({ tabs, defaultTab }: TabsProps) {
    const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)

    const activeContent = tabs.find(t => t.id === activeTab)?.content

    return (
        <div className="ax-tabs">
            {/* Tab Headers */}
            <div className="ax-tabs-header" style={{
                display: 'flex',
                gap: 8,
                borderBottom: '2px solid var(--ax-border)',
                marginBottom: 24,
                overflowX: 'auto',
                paddingBottom: 0
            }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`ax-tab ${activeTab === tab.id ? 'active' : ''}`}
                        style={{
                            padding: '12px 20px',
                            border: 'none',
                            background: 'transparent',
                            cursor: 'pointer',
                            fontSize: 15,
                            fontWeight: activeTab === tab.id ? 600 : 500,
                            color: activeTab === tab.id ? 'var(--ax-gold-700)' : 'var(--ax-text-secondary)',
                            borderBottom: activeTab === tab.id ? '3px solid var(--ax-gold-700)' : '3px solid transparent',
                            transition: 'all var(--transition-base)',
                            whiteSpace: 'nowrap',
                            marginBottom: -2
                        }}
                        onMouseEnter={(e) => {
                            if (activeTab !== tab.id) {
                                e.currentTarget.style.color = 'var(--ax-brown-700)'
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== tab.id) {
                                e.currentTarget.style.color = 'var(--ax-text-secondary)'
                            }
                        }}
                    >
                        {tab.icon && <span style={{ marginRight: 8 }}>{tab.icon}</span>}
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="ax-tabs-content">
                {activeContent}
            </div>
        </div>
    )
}
