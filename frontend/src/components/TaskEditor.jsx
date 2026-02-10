import React from 'react';
import { ArrowLeft, Trash2, Save, PlayCircle } from 'lucide-react';

const TaskEditor = ({
    selectedTask,
    setSelectedTask,
    handleDelete,
    handleUpdate,
    content,
    setContent,
    setIsStudying
}) => {
    return (
        <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '850px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <button className="btn-primary" onClick={() => setSelectedTask(null)} style={{ background: 'transparent', border: '1px solid var(--primary)' }}>
                    <ArrowLeft size={18} /> Volver
                </button>
                <button onClick={() => handleDelete(selectedTask.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.7rem', borderRadius: '8px', cursor: 'pointer' }}>
                    <Trash2 size={20} />
                </button>
            </div>

            <div className="glass-card" style={{ padding: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div>
                        <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Título del tema:</label>
                        <input
                            value={selectedTask?.title || ""}
                            onChange={(e) => setSelectedTask({ ...selectedTask, title: e.target.value })}
                            style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--accent)', fontSize: '1.8rem', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
                        />
                    </div>
                    <div>
                        <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Método aplicado:</label>
                        <select
                            value={selectedTask?.method || ""}
                            onChange={(e) => setSelectedTask({ ...selectedTask, method: e.target.value })}
                            style={{ width: '100%', background: 'rgba(0,0,0,0.3)', color: 'white', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', marginTop: '5px' }}
                        >
                            <option value="Feynman">Técnica Feynman</option>
                            <option value="Active Recall">Active Recall</option>
                            <option value="Pomodoro">Método Pomodoro</option>
                        </select>
                    </div>
                </div>

                <textarea
                    value={content} onChange={(e) => setContent(e.target.value)}
                    placeholder="Pega aquí el material de estudio (PDF, notas, libros...)"
                    style={{ width: '100%', minHeight: '300px', padding: '1.5rem', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', color: 'white', border: '1px solid var(--glass-border)', fontSize: '1.1rem', lineHeight: '1.6' }}
                />

                <div style={{ marginTop: '1.5rem' }}>
                    <label style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 'bold' }}>Notas de revisión (Feedback/Active Recall):</label>
                    <textarea
                        readOnly
                        value={selectedTask?.feedback || "No hay notas guardadas todavía."}
                        style={{ width: '100%', minHeight: '100px', marginTop: '5px', padding: '1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', border: '1px dashed var(--glass-border)', fontSize: '0.9rem' }}
                    />
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                    <button className="btn-primary" onClick={handleUpdate} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <Save size={18} /> Guardar Cambios
                    </button>
                    <button className="btn-primary" onClick={() => setIsStudying(true)} style={{ background: 'var(--accent)', color: 'black', fontWeight: 'bold' }}>
                        <PlayCircle size={18} /> Iniciar Sesión de Estudio
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskEditor;
