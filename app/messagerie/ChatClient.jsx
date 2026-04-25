/**
 * @module app/messagerie/ChatClient
 * @description Interface de chat complète côté client.
 * Gère la liste des conversations, l'affichage des messages et l'envoi
 * de nouveaux messages. Les données sont stockées localement (state React).
 * En production, cette logique serait connectée à l'API Express.js via WebSocket.
 *
 * Client Component obligatoire : gère des événements utilisateur et un état complexe.
 */
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

/** Données initiales des conversations (mock) */
const INITIAL_CONVERSATIONS = [
  {
    id: 1,
    name: 'Nathalie Jean',
    preview: 'Bonjour, votre appartement est-il disp...',
    time: '11:04',
    unread: true,
    messages: [
      { id: 1, from: 'them', author: 'Nathalie Jean', text: 'Bonjour, votre appartement est-il disponible pour le week-end du 12 au 14 octobre ?', time: '11:04' },
      { id: 2, from: 'mine', author: 'Vous', text: 'Bonjour, oui il est encore disponible pour ces dates.', time: '11:06' },
      { id: 3, from: 'them', author: 'Nathalie Jean', text: "Parfait, est-ce qu'une arrivée tardive est possible ?", time: '11:08' },
      { id: 4, from: 'mine', author: 'Vous', text: "Oui, je peux vous laisser les instructions d'arrivée autonome.", time: '11:10' },
    ],
  },
  {
    id: 2,
    name: 'Della Case',
    preview: 'La réservation est confirmée.',
    time: 'Hier',
    unread: true,
    messages: [
      { id: 1, from: 'them', author: 'Della Case', text: 'La réservation est confirmée. Bienvenue !', time: '10:20' },
    ],
  },
  {
    id: 3,
    name: 'Franck Maher',
    preview: 'Vous pouvez arriver à partir de 16h.',
    time: 'Lun.',
    unread: false,
    messages: [
      { id: 1, from: 'them', author: 'Franck Maher', text: 'Vous pouvez arriver à partir de 16h.', time: '14:30' },
    ],
  },
  {
    id: 4,
    name: 'Support Kasa',
    preview: 'Bienvenue sur Kasa.',
    time: 'Ven.',
    unread: false,
    messages: [
      { id: 1, from: 'them', author: 'Support Kasa', text: 'Bienvenue sur Kasa ! N\'hésitez pas à nous contacter si vous avez des questions.', time: '09:00' },
    ],
  },
];

/**
 * Interface de messagerie complète.
 * @returns {JSX.Element}
 */
export default function ChatClient() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState(1);
  const [input, setInput] = useState('');
  const messagesRef = useRef(null);

  const active = conversations.find((c) => c.id === activeId);

  /* Scroll automatique vers le dernier message */
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [active?.messages.length]);

  /**
   * Envoie un nouveau message dans la conversation active.
   * @param {React.FormEvent} e
   */
  const handleSend = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const newMsg = { id: Date.now(), from: 'mine', author: 'Vous', text, time: now };

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeId
          ? { ...conv, messages: [...conv.messages, newMsg], preview: text, time: now }
          : conv,
      ),
    );
    setInput('');
  };

  return (
    <div className="message-page">
      <Link href="/" className="back-link">← Retour</Link>
      <div className="message-container" role="region" aria-label="Messagerie">
        {/* ── Liste des conversations ── */}
        <aside className="message-list" aria-label="Liste des conversations">
          <header><h1>Messages</h1></header>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              className={`conversation${conv.id === activeId ? ' active' : ''}`}
              type="button"
              onClick={() => setActiveId(conv.id)}
            >
              <span className="avatar" />
              <span>
                <strong>{conv.name}</strong>
                <small>{conv.preview}</small>
              </span>
              <em>{conv.time}</em>
              {conv.unread && <i />}
            </button>
          ))}
        </aside>

        {/* ── Détail de la conversation ── */}
        <section className="chat-detail" aria-label="Conversation">
          <div className="messages-wrap" ref={messagesRef}>
            {active?.messages.map((msg) => (
              <div key={msg.id} className={`message-row ${msg.from === 'mine' ? 'mine' : 'theirs'}`}>
                <span className="msg-avatar" />
                <div>
                  <small>{msg.author} • {msg.time}</small>
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          <form className="chat-form" onSubmit={handleSend}>
            <label className="sr-only" htmlFor="message-input">Envoyer un message</label>
            <textarea
              id="message-input"
              rows={1}
              placeholder="Envoyer un message"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
            <button type="submit" aria-label="Envoyer">↑</button>
          </form>
        </section>
      </div>
    </div>
  );
}
