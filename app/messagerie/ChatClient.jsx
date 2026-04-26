'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import { getConversations, getMessagesWith, sendMessage } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import Image from 'next/image';
import Link from 'next/link';

export default function ChatClient() {
  return <ProtectedRoute><ChatContent /></ProtectedRoute>;
}

function ChatContent() {
  const { user, token } = useAuth();
  const searchParams = useSearchParams();
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesRef = useRef(null);

  // ID destinataire passé via ?to=X&property=Y (depuis page propriété)
  const toId = searchParams.get('to');
  const propertyId = searchParams.get('property');

  // Charge les conversations
  const loadConvs = useCallback(async () => {
    if (!token) return;
    const convs = await getConversations(token);
    setConversations(convs);
    setLoading(false);
    // Si ?to= est présent, ouvrir cette conversation
    if (toId) {
      setActiveId(Number(toId));
    } else if (convs.length > 0 && !activeId) {
      setActiveId(convs[0].other_id);
    }
  }, [token, toId]);

  useEffect(() => { loadConvs(); }, [loadConvs]);

  // Charge les messages quand on change de conversation
  useEffect(() => {
    if (!activeId || !token) return;
    getMessagesWith(activeId, token).then(msgs => {
      setMessages(msgs);
      setTimeout(() => {
        if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
      }, 50);
    });
  }, [activeId, token]);

  const activeConv = conversations.find(c => c.other_id === activeId);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || !activeId) return;
    try {
      const msg = await sendMessage(activeId, text, propertyId || null, token);
      setMessages(prev => [...prev, msg]);
      setInput('');
      loadConvs(); // refresh sidebar
      setTimeout(() => {
        if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
      }, 50);
    } catch (err) { console.error(err); }
  };

  // Envoi via Enter
  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); }
  };

  if (loading) return <div className="empty-state">Chargement des conversations...</div>;

  return (
    <div className="message-page">
      <Link href="/" className="back-link">← Retour</Link>
      <div className="message-container" role="region" aria-label="Messagerie">
        {/* Liste des conversations */}
        <aside className="message-list" aria-label="Conversations">
          <header><h1>Messages</h1></header>
          {conversations.length === 0 && (
            <p style={{padding:'20px 24px',color:'var(--muted)',fontSize:14}}>
              Aucune conversation. Contactez un hôte depuis une annonce.
            </p>
          )}
          {conversations.map(conv => (
            <button key={conv.other_id}
              className={`conversation${conv.other_id === activeId ? ' active' : ''}`}
              type="button" onClick={() => setActiveId(conv.other_id)}>
              {conv.other_picture ? (
                <Image src={conv.other_picture} alt={conv.other_name} width={40} height={40}
                  style={{borderRadius:6,objectFit:'cover'}} />
              ) : <span className="avatar" />}
              <span>
                <strong>{conv.other_name}</strong>
                <small>{conv.last_message}</small>
              </span>
              <em>{new Date(conv.last_time).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}</em>
              {conv.unread > 0 && <i />}
            </button>
          ))}
          {/* Si ?to= et pas encore de conversation avec cette personne */}
          {toId && !conversations.find(c => c.other_id === Number(toId)) && (
            <button className="conversation active" type="button">
              <span className="avatar" />
              <span><strong>Nouvelle conversation</strong><small>Envoyez votre premier message</small></span>
            </button>
          )}
        </aside>

        {/* Zone de chat */}
        <section className="chat-detail" aria-label="Conversation">
          {activeId ? (
            <>
              <div className="messages-wrap" ref={messagesRef}>
                {messages.length === 0 && (
                  <p style={{textAlign:'center',color:'var(--muted)',margin:'auto',fontSize:14}}>
                    Envoyez votre premier message !
                  </p>
                )}
                {messages.map(msg => (
                  <div key={msg.id} className={`message-row ${msg.sender_id === user.id ? 'mine' : 'theirs'}`}>
                    {msg.sender_picture ? (
                      <Image src={msg.sender_picture} alt="" width={40} height={40}
                        style={{borderRadius:6,objectFit:'cover',minWidth:40}} />
                    ) : <span className="msg-avatar" />}
                    <div>
                      <small>
                        {msg.sender_name || (msg.sender_id === user.id ? 'Vous' : activeConv?.other_name || 'Hôte')} •{' '}
                        {new Date(msg.created_at).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}
                      </small>
                      <p>{msg.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form className="chat-form" onSubmit={handleSend}>
                <label className="sr-only" htmlFor="msg-input">Message</label>
                <textarea id="msg-input" rows={1} placeholder="Écrire un message..." value={input}
                  onChange={e=>setInput(e.target.value)} onKeyDown={handleKey} />
                <button type="submit" aria-label="Envoyer">↑</button>
              </form>
            </>
          ) : (
            <div style={{display:'flex',alignItems:'center',justifyContent:'center',flex:1,color:'var(--muted)',fontSize:15}}>
              Sélectionnez une conversation
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
