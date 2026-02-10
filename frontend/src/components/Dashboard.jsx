import React from 'react';
import { Plus, GraduationCap, BarChart3 } from 'lucide-react';

const Dashboard = ({
    tasks,
    handleSubmit,
    title,
    setTitle,
    method,
    setMethod,
    setSelectedTask,
    setContent,
    setActiveTab
}) => {
    return (
        <div className="animate-fade-in" style={{ padding: '3rem', minHeight: '100vh' }}>
            <h1 className="text-glow" style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '4rem', fontWeight: '800' }}>Pystudy <span style={{ color: 'var(--accent)' }}>AI</span></h1>

            <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {/* Formulario */}
                <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '400px', borderTop: '4px solid var(--accent)', animationDelay: '0.1s' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}><Plus size={20} style={{ verticalAlign: 'middle' }} /> Nuevo Tema</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>¿Qué quieres dominar?</label>
                            <input type="text" placeholder="Ej: Ciberseguridad, SQL..." value={title} onChange={(e) => setTitle(e.target.value)} style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--glass-border)' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Seleccionar método:</label>
                            <select value={method} onChange={(e) => setMethod(e.target.value)} style={{ padding: '12px', borderRadius: '8px', background: 'rgba(15, 23, 42, 0.9)', color: 'white', border: '1px solid var(--glass-border)' }}>
                                <option value="">-- Elige un método --</option>
                                <option value="Feynman">Técnica Feynman</option>
                                <option value="Active Recall">Active Recall</option>
                                <option value="Pomodoro">Método Pomodoro</option>
                            </select>
                        </div>
                        <button type="submit" className="btn-primary" style={{ marginTop: '10px', fontSize: '1.1rem' }}>Crear Tema</button>

                        <button type="button" onClick={() => setActiveTab('stats')} className="btn-primary" style={{ marginTop: '10px', background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
                            Ver Mis Estadísticas 📊
                        </button>
                    </form>
                </div>

                {/* Lista */}
                <div className="animate-fade-in" style={{ width: '100%', maxWidth: '500px', animationDelay: '0.2s' }}>
                    <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}><GraduationCap /> Biblioteca</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                        {tasks && tasks.length > 0 ? tasks.map((t, idx) => (
                            <div key={t?.id || idx} className="glass-card" onClick={() => {
                                if (t) {
                                    setSelectedTask(t);
                                    setContent(t.content || '');
                                }
                            }} style={{ cursor: 'pointer', transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden', animation: `fadeInUp 0.5s ease forwards ${0.3 + idx * 0.1}s`, opacity: 0 }}>
                                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--primary)' }}></div>
                                <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>{t?.title || "Sin título"}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>MÉTODO: <strong>{(t?.method || "N/A").toUpperCase()}</strong></span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <BarChart3 size={16} color="var(--primary)" />
                                        <span style={{ fontWeight: 'bold' }}>{t?.progress || 0}%</span>
                                    </div>
                                </div>
                            </div>
                        )) : <p style={{ color: 'var(--text-muted)' }}>No hay temas todavía.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
