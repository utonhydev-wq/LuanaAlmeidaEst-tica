import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import {
  QUICK_REPLIES,
  generateAssistantReply,
  type AssistantAction,
} from '../utils/assistantEngine';
import type { ClinicStatus } from '../utils/businessHours';
import {
  ArrowUpRightIcon,
  AssistantGazeIcon,
  CloseIcon,
  SendIcon,
  WhatsAppIcon,
} from './Icons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
}

interface FloatingAssistantProps {
  status: ClinicStatus;
}

export function FloatingAssistant({ status }: FloatingAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Olá! Seja bem-vinda à Clínica de Beleza Luana Almeida. Como posso te ajudar hoje?',
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = generateAssistantReply(trimmed, status);
    const nowId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    setMessages((prev) => [
      ...prev,
      { id: `user-${nowId}`, sender: 'user', text: trimmed },
      {
        id: `assistant-${nowId}`,
        sender: 'assistant',
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    setInputValue('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um atendimento na Clínica de Beleza Luana Almeida.'
  );

  return (
    <>
      {/* Compact rounded chat window anchored directly above the WhatsApp button */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Atendimento virtual Clínica de Beleza Luana Almeida"
          className="fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[60] w-[min(86vw,325px)] sm:w-[330px] rounded-[24px] max-h-[min(390px,calc(100dvh-10.5rem))] flex flex-col overflow-hidden origin-bottom-right animate-chat-enter bg-[#FAF8F5] dark:bg-[#1D1916] border border-[#E6DDD2] dark:border-[#2E2722] shadow-2xl"
        >
          {/* Fixed Header (shrink-0) with miniature authorial icon and single Close button */}
          <div className="shrink-0 px-4 py-3 bg-[#1D1916] text-[#F5EFE8] border-b border-[#2E2722] flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-[#14110F] border border-[#C9A472]/80 text-[#C9A472] flex items-center justify-center shrink-0">
                <AssistantGazeIcon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold leading-tight text-[#F5EFE8]">
                  Atendimento Virtual
                </p>
                <p className="text-[11px] leading-tight text-[#C2B8AE] mt-0.5">
                  {status.isOpen ? 'Aberto agora · até 18:00' : status.nextOpeningText}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar atendimento virtual"
              className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-[#C2B8AE] hover:text-[#F5EFE8] hover:bg-[#2E2722] transition-colors duration-150 cursor-pointer"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Messages Area containing the 4 quick-reply chips directly after last message */}
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto px-3.5 py-3 space-y-2.5 bg-[#FAF8F5] dark:bg-[#14110F]"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col ${
                  message.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-[1.5] ${
                    message.sender === 'user'
                      ? 'bg-[#9A7444] dark:bg-[#C9A472] text-[#FFFFFF] dark:text-[#14110F] rounded-br-sm'
                      : 'bg-[#FFFFFF] dark:bg-[#1D1916] text-[#1F1A17] dark:text-[#F5EFE8] border border-[#E6DDD2] dark:border-[#2E2722] rounded-bl-sm'
                  }`}
                >
                  <p>{message.text}</p>

                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-2.5 flex flex-col gap-1.5">
                      {message.actions.map((action) => (
                        <a
                          key={action.label}
                          href={action.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center justify-center gap-1.5 w-full min-h-[34px] px-3 py-1.5 rounded-full text-[12px] font-semibold text-center leading-tight transition-colors duration-150 ${
                            action.variant === 'whatsapp'
                              ? 'bg-[#9A7444] hover:bg-[#856236] dark:bg-[#C9A472] dark:hover:bg-[#D6B484] text-[#FFFFFF] dark:text-[#14110F]'
                              : 'bg-[#F3EEE8] hover:bg-[#E6DDD2] dark:bg-[#26211D] dark:hover:bg-[#312A24] text-[#1F1A17] dark:text-[#F5EFE8] border border-[#E6DDD2] dark:border-[#2E2722]'
                          }`}
                        >
                          {action.variant === 'whatsapp' ? (
                            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{action.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* 4 Quick-Reply Chips INSIDE the scrollable message area, right below the latest message */}
            <div
              role="group"
              aria-label="Opções rápidas de atendimento"
              className="grid grid-cols-2 gap-1.5 w-full pt-1"
            >
              {QUICK_REPLIES.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="w-full min-h-[32px] px-2.5 py-1.5 rounded-full text-[11px] font-medium leading-none whitespace-nowrap overflow-hidden box-border text-center border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] text-[#1F1A17] dark:text-[#F5EFE8] hover:border-[#9A7444] dark:hover:border-[#C9A472] hover:text-[#9A7444] dark:hover:text-[#C9A472] transition-colors duration-150 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Fixed Input Bar (shrink-0, text-[16px] on mobile to prevent iOS zoom) */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 p-2.5 bg-[#FFFFFF] dark:bg-[#1D1916] border-t border-[#E6DDD2] dark:border-[#2E2722] flex items-center gap-2"
          >
            <label htmlFor="assistant-chat-input" className="sr-only">
              Digite sua dúvida
            </label>
            <input
              ref={inputRef}
              id="assistant-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Pergunte sobre horários, serviços..."
              className="flex-1 min-w-0 min-h-[40px] px-3.5 py-2 rounded-full bg-[#FAF8F5] dark:bg-[#14110F] border border-[#E6DDD2] dark:border-[#2E2722] text-[16px] sm:text-[13px] text-[#1F1A17] dark:text-[#F5EFE8] placeholder:text-[#5F564F]/75 dark:placeholder:text-[#C2B8AE]/65 focus:border-[#9A7444] dark:focus:border-[#C9A472]"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="w-10 h-10 shrink-0 rounded-full bg-[#9A7444] hover:bg-[#856236] dark:bg-[#C9A472] dark:hover:bg-[#D6B484] text-[#FFFFFF] dark:text-[#14110F] flex items-center justify-center transition-colors duration-150 cursor-pointer"
            >
              <SendIcon className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Bottom-Right Vertical Floating Stack (Assistant Launcher above WhatsApp) */}
      <div
        className="fixed right-3 sm:right-5 z-50 flex flex-col items-end gap-3"
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
      >
        {/* Circular assistant button DISAPPEARS when open (no duplicate × below window) */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir atendimento virtual da Clínica de Beleza Luana Almeida"
            className="w-[52px] h-[52px] rounded-full bg-[#1D1916] border-[1.5px] border-[#C9A472] text-[#C9A472] hover:bg-[#29231E] flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-[1.04] cursor-pointer"
          >
            <AssistantGazeIcon className="w-[26px] h-[26px]" />
          </button>
        )}

        {/* Floating WhatsApp Button with official inline SVG & soft 4s pulse */}
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Conversar pelo WhatsApp ${CLINIC_INFO.whatsappDisplay}`}
          className="relative w-[56px] h-[56px] rounded-full bg-[#1D7A4C] hover:bg-[#17643E] text-[#FFFFFF] flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-[1.04]"
        >
          <span
            aria-hidden="true"
            className="whatsapp-soft-pulse pointer-events-none absolute inset-0 rounded-full bg-[#1D7A4C]"
          />
          <WhatsAppIcon className="w-[27px] h-[27px] relative z-10" />
        </a>
      </div>
    </>
  );
}
