import React from 'react';
import { BarChart3, ArrowLeft, Trophy, Calendar, Target } from 'lucide-react';

const StatsView = ({ tasks, setActiveTab }) => {
    // Cálculo de estadísticas básicas
    const totalTasks = tasks.length;
    const avgProgress = totalTasks > 0
        ? Math.round(tasks.reduce((acc, t) => acc + (t.progress || 0), 0) / totalTasks)
        : 0;

    const completedTasks = tasks.filter(t => t.progress === 100).length;

    return (
        <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <button className="btn-primary" onClick={() => setActiveTab('dashboard')} style={{ marginBottom: '2rem', background: 'transparent', border: '1px solid var(--primary)' }}>
                <ArrowLeft size={18} /> Volver al Dashboard
            </button>

            <h1 className="text-glow" style={{ marginBottom: '2rem', textAlign: 'center', fontSize: '2.5rem' }}>Tu Progreso de Aprendizaje 📈</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div className="glass-card" style={{ textAlign: 'center', borderTop: '4px solid var(--accent)' }}>
                    <Target size={32} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
                    <h3 style={{ fontSize: '2rem' }}>{totalTasks}</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Temas en Estudio</p>
                </div>
                <div className="glass-card" style={{ textAlign: 'center', borderTop: '4px solid #4ade80' }}>
                    <Trophy size={32} color="#4ade80" style={{ margin: '0 auto 1rem' }} />
                    <h3 style={{ fontSize: '2rem' }}>{completedTasks}</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Temas Dominados</p>
                </div>
                <div className="glass-card" style={{ textAlign: 'center', borderTop: '4px solid var(--primary)' }}>
                    <BarChart3 size={32} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                    <h3 style={{ fontSize: '2rem' }}>{avgProgress}%</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Progreso Promedio</p>
                </div>
            </div>

            <div className="glass-card">
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={20} /> Desglose por Tema
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {tasks.map(t => (
                        <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                                    <span>{t.title}</span>
                                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{t.progress}%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${t.progress}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.5s ease', boxShadow: '0 0 10px var(--accent)' }}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {tasks.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No hay datos para mostrar.</p>}
                </div>
            </div>
        </div>
    );
};

export default StatsView;
