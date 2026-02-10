import React, { useEffect } from 'react';
import { ArrowLeft, BrainCircuit, BookOpen, Timer, MessageSquare, Loader2, Highlighter } from 'lucide-react';
import confetti from 'canvas-confetti';

const StudyMode = ({
    selectedTask,
    setIsStudying,
    chat,
    currentMessage,
    setCurrentMessage,
    handleSendMessage,
    loadingAI,
    timeLeft,
    setTimeLeft,
    timerRunning,
    setTimerRunning,
    formatTime,
    keyPoints,
    setKeyPoints,
    newPoint,
    setNewPoint,
    handleStartExam,
    isExamining,
    setIsExamining,
    examFinished,
    score,
    quiz,
    currentQuizIndex,
    handleAnswerOption
}) => {
    const methodStr = (selectedTask.method || "").toLowerCase();
    const isFeynman = methodStr.includes('fey');
    const isRecall = methodStr.includes('recall') || methodStr.includes('activo');
    const isPomodoro = methodStr.includes('pomo');

    useEffect(() => {
        if (examFinished && score === quiz.length && score > 0) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#6366f1', '#a855f7', '#4ade80']
            });
        }
    }, [examFinished, score, quiz.length]);

    return (
        <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <button className="btn-primary" onClick={() => { setIsStudying(false); setTimerRunning(false) }} style={{ marginBottom: '1rem', background: 'transparent', border: '1px solid var(--accent)' }}>
                <ArrowLeft size={18} /> Salir del Estudio
            </button>

            <div className="glass-card" style={{ border: '2px solid var(--accent)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
                    <h2><BrainCircuit color="var(--accent)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> Estudiando: {selectedTask.title}</h2>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>MÉTODO: {selectedTask.method.toUpperCase()}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '2rem' }}>
                    {/* LADO IZQUIERDO: MATERIAL */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', padding: '1.5rem', height: 'fit-content' }}>
                        <h4 style={{ color: 'var(--accent)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <BookOpen size={18} /> Material de Apoyo:
                        </h4>
                        <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6', fontSize: '1rem', color: '#e2e8f0' }}>
                            {selectedTask.content || "Sin contenido para mostrar."}
                        </p>
                    </div>

                    {/* LADO DERECHO: HERRAMIENTA INTERACTIVA */}
                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>

                        {!isExamining && (
                            <>
                                {/* 1. INTERFAZ POMODORO */}
                                {isPomodoro && (
                                    <div style={{ textAlign: 'center' }}>
                                        <Timer size={48} color="var(--accent)" style={{ marginBottom: '1rem' }} />
                                        <h3 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontFamily: 'monospace' }}>{formatTime(timeLeft)}</h3>
                                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                            <button className="btn-primary" onClick={() => setTimerRunning(!timerRunning)}>
                                                {timerRunning ? "Pausar" : "Iniciar Enfoque"}
                                            </button>
                                            <button className="btn-primary" onClick={() => { setTimeLeft(25 * 60); setTimerRunning(false) }} style={{ background: 'transparent', border: '1px solid var(--text-muted)' }}>
                                                25m
                                            </button>
                                            <button className="btn-primary" onClick={() => { setTimeLeft(50 * 60); setTimerRunning(false) }} style={{ background: 'transparent', border: '1px solid var(--text-muted)' }}>
                                                50m
                                            </button>
                                        </div>
                                        <p style={{ color: 'var(--text-muted)' }}>Concéntrate únicamente en el material de la izquierda.</p>
                                    </div>
                                )}

                                {/* 2. INTERFAZ FEYNMAN (CHAT) */}
                                {isFeynman && (
                                    <div style={{ display: 'flex', flexDirection: 'column', height: '500px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                            <MessageSquare color="var(--accent)" />
                                            <h4 style={{ color: 'var(--accent)' }}>Diálogo Feynman (Chat Real)</h4>
                                        </div>

                                        <div style={{ flex: 1, overflowY: 'auto', background: 'rgba(0,0,0,0.3)', padding: '1.2rem', borderRadius: '12px', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {chat.map((msg, idx) => (
                                                <div key={idx} style={{
                                                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                                    background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                                                    color: msg.role === 'user' ? 'white' : 'var(--accent)',
                                                    padding: '1rem', borderRadius: '12px', maxWidth: '85%', fontSize: '0.95rem',
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                                                }}>
                                                    <strong>{msg.role === 'user' ? 'Tú' : 'Niño (IA)'}:</strong><br />
                                                    {msg.preview}
                                                </div>
                                            ))}
                                            {loadingAI && (
                                                <div style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontSize: '0.8rem' }}>
                                                    <Loader2 className="animate-spin" size={16} /> Niño pensando...
                                                </div>
                                            )}
                                        </div>

                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <input
                                                value={currentMessage}
                                                onChange={(e) => setCurrentMessage(e.target.value)}
                                                onKeyPress={(e) => { if (e.key === 'Enter') handleSendMessage() }}
                                                placeholder="Explícalo simple..."
                                                style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }}
                                            />
                                            <button className="btn-primary" onClick={handleSendMessage}>Enviar</button>
                                        </div>
                                    </div>
                                )}

                                {/* 3. INTERFAZ ACTIVE RECALL */}
                                {isRecall && (
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                            <Highlighter color="var(--accent)" />
                                            <h4 style={{ color: 'var(--accent)' }}>Contenedor de Puntos Clave</h4>
                                        </div>

                                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
                                            <input
                                                value={newPoint}
                                                onChange={(e) => setNewPoint(e.target.value)}
                                                placeholder="Escribe un dato importante para recordar..."
                                                style={{ flex: 1, padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', color: 'white', border: '1px solid var(--glass-border)' }}
                                            />
                                            <button className="btn-primary" onClick={() => {
                                                if (!newPoint) return
                                                setKeyPoints([...keyPoints, newPoint])
                                                setNewPoint('')
                                            }}>Capturar</button>
                                        </div>

                                        <h5 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Conceptos capturados:</h5>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem', maxHeight: '300px', overflowY: 'auto' }}>
                                            {keyPoints.length === 0 && <p style={{ color: 'rgba(255,255,255,0.2)', textAlign: 'center', padding: '2rem', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '12px' }}>Aún no has guardado puntos clave.</p>}
                                            {keyPoints.map((pt, idx) => (
                                                <div key={idx} className="glass-card" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderLeft: '4px solid var(--accent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <span>{pt}</span>
                                                    <button onClick={() => setKeyPoints(keyPoints.filter((_, i) => i !== idx))} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>×</button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <button
                                    className="btn-primary"
                                    onClick={handleStartExam}
                                    style={{ width: '100%', marginTop: '3rem', background: 'linear-gradient(45deg, var(--accent), var(--primary))', color: 'var(--bg-dark)', fontWeight: 'bold' }}
                                >
                                    He Terminado de Estudiar (Iniciar Examen) 🏁
                                </button>
                            </>
                        )}

                        {/* 4. INTERFAZ DE EXAMEN */}
                        {isExamining && (
                            <div style={{ textAlign: 'center', padding: '1rem' }}>
                                <h4 style={{ color: 'var(--accent)', marginBottom: '2rem' }}>📝 Evaluación de Progreso</h4>

                                {loadingAI ? (
                                    <div style={{ padding: '3rem' }}>
                                        <Loader2 className="animate-spin" size={40} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
                                        <p>Gemini está preparando tus preguntas...</p>
                                    </div>
                                ) : examFinished ? (
                                    <div className="glass-card" style={{ padding: '2rem', background: 'rgba(255,255,255,0.05)' }}>
                                        <h2 style={{ fontSize: '3rem', color: score === quiz.length ? '#4ade80' : 'var(--accent)' }}>
                                            {score}/{quiz.length}
                                        </h2>
                                        <p style={{ margin: '1rem 0', fontSize: '1.2rem' }}>
                                            {score === quiz.length ? "¡Perfecto! Has dominado el tema." : "¡Buen esfuerzo! Sigue repasando."}
                                        </p>
                                        <p style={{ color: 'var(--text-muted)' }}>Tu progreso se ha actualizado al {Math.round((score / quiz.length) * 100)}%</p>
                                        <button className="btn-primary" onClick={() => { setIsExamining(false); setIsStudying(false); }} style={{ marginTop: '1.5rem' }}>Finalizar y Salir</button>
                                    </div>
                                ) : quiz.length > 0 ? (
                                    <div style={{ textAlign: 'left' }}>
                                        <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Pregunta {currentQuizIndex + 1} de {quiz.length}:</p>
                                        <h3 style={{ marginBottom: '2rem', lineHeight: '1.4' }}>{quiz[currentQuizIndex]?.question}</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {quiz[currentQuizIndex]?.options.map((opt, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => handleAnswerOption(i)}
                                                    style={{
                                                        padding: '1rem', textAlign: 'left', background: 'rgba(255,255,255,0.05)',
                                                        border: '1px solid var(--glass-border)', color: 'white', borderRadius: '10px',
                                                        cursor: 'pointer', transition: 'background 0.2s'
                                                    }}
                                                    onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                                                    onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                                >
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ) : null}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudyMode;
