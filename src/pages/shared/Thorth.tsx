import React, { useState, useEffect, useRef } from "react";
import { 
  Brain, Smile, BookOpen, Search, Sparkles, Send, 
  Bot, Hexagon, Cpu, Lightbulb, Compass, Award, 
  RotateCcw, CheckCircle2, MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

type ThorthState = "feliz" | "pensativo" | "lendo" | "curioso";

interface Message {
  id: string;
  role: "user" | "thorth";
  content: string;
  timestamp?: string;
}

const SUGGESTED_PROMPTS = [
  "Como alinhar meu plano de aula à BNCC de Física?",
  "Gerar 3 questões discursivas sobre Revolução Francesa",
  "Dicas pedagógicas para alunos com dificuldades de foco",
  "Qual a melhor abordagem para avaliação formativa?"
];

export const Thorth: React.FC = () => {
  const [thorthState, setThorthState] = useState<ThorthState>("feliz");
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "thorth",
      content: "Saudações! Eu sou o Thorth, a interface e morada do núcleo cognitivo Zios no Hemera OS. Estou pronto para apoiar suas aulas, avaliações, planos de ensino e dúvidas pedagógicas. Em que posso iluminar seus passos hoje?",
      timestamp: "Agora"
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    const text = inputText.toLowerCase();
    if (!text.trim()) {
      setThorthState("feliz");
      return;
    }

    if (text.endsWith("?") || text.includes("o que") || text.includes("por que") || text.includes("como") || text.includes("qual")) {
      setThorthState("curioso");
    } else if (text.includes("ler") || text.includes("livro") || text.includes("artigo") || text.includes("estud") || text.includes("aprend") || text.includes("bncc")) {
      setThorthState("lendo");
    } else if (text.includes("pens") || text.includes("resolv") || text.includes("matemática") || text.includes("calcul") || text.includes("prova")) {
      setThorthState("pensativo");
    } else {
      setThorthState("feliz");
    }
  }, [inputText]);

  const renderIcon = () => {
    switch (thorthState) {
      case "feliz": return <Smile className="w-12 h-12 text-yellow-300" />;
      case "pensativo": return <Brain className="w-12 h-12 text-purple-300 animate-pulse" />;
      case "lendo": return <BookOpen className="w-12 h-12 text-blue-300" />;
      case "curioso": return <Search className="w-12 h-12 text-emerald-300" />;
      default: return <Hexagon className="w-12 h-12 text-indigo-300" />;
    }
  };

  const generateThorthResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes("bncc") || q.includes("plano")) {
      return "Ótima reflexão! Para estruturar esse plano sob as diretrizes da BNCC, recomendo focar nas Competências Gerais 2 (Pensamento Científico e Crítico) e 4 (Comunicação). Deseja que eu elabore uma sequência didática em 4 etapas (Sensibilização, Problematização, Produção e Síntese)?";
    }
    if (q.includes("questões") || q.includes("prova") || q.includes("exercício")) {
      return "Perfeito! O núcleo Zios pode gerar itens graduados em níveis de complexidade (Fácil, Médio e Avançado) com gabarito justificado e matriz de correção. Deseja que eu formate as questões no padrão de vestibular ou foco em aplicação prática?";
    }
    if (q.includes("foco") || q.includes("aluno") || q.includes("dificuldade")) {
      return "Entendo o desafio. A neurociência pedagógica sugere a divisão das aulas em blocos de 15 minutos com momentos de ativação física ou debates rápidos entre pares. Além disso, podemos usar as insígnias do Zios para recompensar o avanço incremental.";
    }
    return `Compreendi perfeitamente sua colocação sobre "${query.slice(0, 45)}...". O núcleo cognitivo Zios analisou os parâmetros do ecossistema Hemera e sugere integrarmos essa atividade diretamente ao cronograma de Turmas e ao feed de discussões da Polis. Como gostaria de prosseguir?`;
  };

  const handleSend = (e: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    if (!customText) setInputText("");
    setThorthState("pensativo");
    setIsTyping(true);

    setTimeout(() => {
      const responseMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "thorth",
        content: generateThorthResponse(textToSend),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, responseMsg]);
      setThorthState("feliz");
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="h-[calc(100vh-6rem)] w-full flex items-center justify-center p-3 lg:p-6 bg-gradient-to-br from-[#090D16] via-[#140D22] to-[#0A1629] relative overflow-hidden rounded-[2.5rem]">
      {/* Aurora Ambient Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] bg-purple-600/25 blur-[130px] rounded-full animate-pulse mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] bg-blue-600/25 blur-[130px] rounded-full animate-pulse mix-blend-screen" />
      <div className="absolute top-[30%] right-[20%] w-[35%] h-[35%] bg-emerald-600/15 blur-[110px] rounded-full animate-pulse mix-blend-screen" />

      {/* Glass Container */}
      <div className="w-full max-w-5xl h-full flex flex-col bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden">
        
        {/* Header Superior Thorth */}
        <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-purple-500/30 blur-lg rounded-full animate-pulse" />
              <div className="relative bg-black/40 p-3 rounded-2xl border border-white/20 shadow-inner">
                {renderIcon()}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-indigo-100 to-blue-200">
                  Thorth
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-400/30 flex items-center gap-1">
                  <Cpu className="w-3 h-3" /> Zios Shell
                </span>
              </div>
              <p className="text-xs font-medium text-white/60 flex items-center gap-2 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Cérebro Cognitivo Ativo · Modo: <span className="font-bold text-white capitalize">{thorthState}</span>
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 bg-black/30 p-1.5 rounded-2xl border border-white/10">
            {(["feliz", "pensativo", "lendo", "curioso"] as ThorthState[]).map((state) => (
              <button
                key={state}
                onClick={() => setThorthState(state)}
                title={`Mudar estado para ${state}`}
                className={cn(
                  "px-3 py-1 rounded-xl text-xs font-bold transition-all capitalize",
                  thorthState === state ? "bg-white/20 text-white shadow-md border border-white/20" : "text-white/40 hover:bg-white/10 hover:text-white/80"
                )}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        {/* Mensagens & Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col max-w-[85%] md:max-w-[75%] animate-in fade-in slide-in-from-bottom-3 duration-300",
                msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className="flex items-center gap-2 mb-1.5 px-1">
                {msg.role === "thorth" ? (
                  <>
                    <Bot className="w-3.5 h-3.5 text-purple-300" />
                    <span className="text-[11px] font-bold text-purple-300 tracking-wider uppercase">Thorth (Zios)</span>
                    {msg.timestamp && <span className="text-[10px] text-white/30">• {msg.timestamp}</span>}
                  </>
                ) : (
                  <>
                    <span className="text-[11px] font-bold text-blue-300 tracking-wider uppercase">Você</span>
                    {msg.timestamp && <span className="text-[10px] text-white/30">• {msg.timestamp}</span>}
                    <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                  </>
                )}
              </div>
              <div
                className={cn(
                  "p-4 md:p-5 rounded-[1.75rem] text-[14px] leading-relaxed shadow-lg",
                  msg.role === "user"
                    ? "bg-gradient-to-r from-blue-600/30 to-indigo-600/30 border border-blue-400/40 text-blue-50 rounded-tr-sm backdrop-blur-md"
                    : "bg-white/[0.08] border border-white/15 text-white/95 rounded-tl-sm backdrop-blur-xl"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-300/80 animate-pulse bg-white/5 w-fit px-4 py-2 rounded-full border border-white/10">
              <Brain className="w-4 h-4 animate-spin text-purple-400" />
              Thorth consultando o cérebro Zios...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Sugestões Rápidas */}
        {messages.length <= 3 && (
          <div className="px-6 md:px-8 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider flex items-center gap-1 shrink-0">
              <Lightbulb className="w-3 h-3 text-yellow-400" /> Sugestões:
            </span>
            {SUGGESTED_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={(e) => handleSend(e, prompt)}
                className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 whitespace-nowrap transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Barra de Input */}
        <div className="p-5 md:p-6 border-t border-white/10 bg-black/30 backdrop-blur-md">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Pergunte ao Thorth, solicite planos de aula, questões ou análises pedagógicas..."
              className="w-full bg-white/[0.06] border border-white/15 rounded-full py-4 pl-6 pr-14 text-white placeholder-white/35 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-medium text-sm backdrop-blur-md"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed rounded-full text-white shadow-lg transition-all"
            >
              <Send className="w-4 h-4 translate-x-[1px]" />
            </button>
          </form>
        </div>
        
      </div>
    </div>
  );
};

export default Thorth;
