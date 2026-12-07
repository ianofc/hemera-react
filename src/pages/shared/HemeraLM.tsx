import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles, Send, User, Save, Trash2, Bot, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { ProfessorNavbar } from "@/components/professor/ProfessorNavbar";
import { AlunoNavbar } from "@/components/aluno/AlunoNavbar";
import { AdminNavbar } from "@/components/admin/AdminNavbar";
import { AuroraBackground } from "@/components/AuroraBackground";

interface Message {
  role: "user" | "assistant" | "system";
  text: string;
}

export default function HemeraLM() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const role = user?.user_metadata?.role || "professor";

  const [systemPrompt, setSystemPrompt] = useState("Você é um assistente útil. Responda da melhor forma possível.");
  const [temperature, setTemperature] = useState([0.7]);
  const [maxTokens, setMaxTokens] = useState([1024]);
  const [topP, setTopP] = useState([1.0]);

  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isGenerating]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isGenerating) return;
    const userText = chatInput.trim();
    setMessages(prev => [...prev, { role: "user", text: userText }]);
    setChatInput("");
    setIsGenerating(true);

    try {
      // Simulate API call using settings
      await new Promise(resolve => setTimeout(resolve, 1500));
      setMessages(prev => [...prev, { 
        role: "assistant", 
        text: `Esta é uma resposta simulada. O prompt do sistema atual tem ${systemPrompt.length} caracteres. Configurações: Temp ${temperature[0]}, Tokens ${maxTokens[0]}, TopP ${topP[0]}.` 
      }]);
    } catch (err) {
      toast({ title: "Erro", description: "Falha ao gerar resposta.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClearChat = () => {
    if (confirm("Deseja realmente limpar o histórico de chat?")) {
      setMessages([]);
    }
  };

  const renderNavbar = () => {
    if (role === "admin") return <AdminNavbar />;
    if (role === "aluno") return <AlunoNavbar />;
    return <ProfessorNavbar />;
  };

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col overflow-hidden font-sans text-slate-800 relative">
      <AuroraBackground />
      
      {/* Navbar */}
      <div className="shrink-0 relative z-50">
        {renderNavbar()}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative z-10 w-full max-w-[1600px] mx-auto p-4 gap-4">
        
        {/* Left Sidebar - Settings & System Prompt (Glassmorphism) */}
        <aside className="w-80 flex flex-col bg-white/60 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-sm overflow-hidden shrink-0">
          <div className="p-4 border-b border-slate-200/50 flex items-center gap-3">
             <button 
                onClick={() => navigate(-1)} 
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-white/80 transition-colors shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
             </button>
             <h2 className="font-bold text-slate-800 flex items-center gap-2">
               <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
               Parâmetros
             </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* System Prompt */}
            <div className="space-y-2">
              <Label htmlFor="system-prompt" className="text-xs font-bold text-slate-700 flex justify-between">
                <span>Instruções do Sistema</span>
              </Label>
              <Textarea 
                id="system-prompt"
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                placeholder="Ex: Você é um assistente..."
                className="min-h-[150px] resize-none text-sm bg-white/70 border-slate-200 focus:border-indigo-500 rounded-xl shadow-sm"
              />
            </div>

            {/* Sliders */}
            <div className="space-y-6 bg-white/50 p-4 rounded-xl border border-slate-100/50">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="text-xs font-bold text-slate-700">Temperatura</Label>
                  <span className="text-xs bg-white px-2 py-0.5 rounded-md border border-slate-200 shadow-sm">{temperature[0]}</span>
                </div>
                <Slider 
                  value={temperature} 
                  onValueChange={setTemperature} 
                  max={2} 
                  step={0.1} 
                  className="py-1"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="text-xs font-bold text-slate-700">Máximo de Tokens</Label>
                  <span className="text-xs bg-white px-2 py-0.5 rounded-md border border-slate-200 shadow-sm">{maxTokens[0]}</span>
                </div>
                <Slider 
                  value={maxTokens} 
                  onValueChange={setMaxTokens} 
                  max={8192} 
                  step={256} 
                  className="py-1"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="text-xs font-bold text-slate-700">Top P</Label>
                  <span className="text-xs bg-white px-2 py-0.5 rounded-md border border-slate-200 shadow-sm">{topP[0]}</span>
                </div>
                <Slider 
                  value={topP} 
                  onValueChange={setTopP} 
                  max={1} 
                  step={0.05} 
                  className="py-1"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Right Area - Chat Interface */}
        <main className="flex-1 flex flex-col bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="h-16 border-b border-slate-200/50 flex items-center justify-between px-6 bg-white/40">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-slate-900">Workbench LM</h1>
                <p className="text-[10px] text-slate-500 font-medium">Testes interativos do modelo</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleClearChat}
                className="h-8 text-xs bg-white/80 border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Limpar
              </Button>
              <Button 
                size="sm"
                className="h-8 text-xs bg-slate-900 hover:bg-slate-800 text-white"
              >
                <Save className="w-3.5 h-3.5 mr-1.5" /> Salvar Preset
              </Button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shadow-inner">
                  <Sparkles className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="max-w-md">
                  <h3 className="font-bold text-lg text-slate-800 mb-1">Playground Hemera LM</h3>
                  <p className="text-sm text-slate-500">
                    Ajuste os parâmetros à esquerda e inicie uma conversa para testar o comportamento do modelo.
                  </p>
                </div>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-slate-100 text-slate-600 border border-slate-200' : 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white'}`}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-white border border-slate-200 rounded-tr-none' : 'bg-indigo-50/80 border border-indigo-100/50 text-slate-800 rounded-tl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))
            )}
            
            {isGenerating && (
              <div className="flex gap-4 max-w-[85%] mr-auto items-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div className="px-4 py-3 bg-indigo-50/50 border border-indigo-100/30 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-slate-200/50 bg-white/40 backdrop-blur-md">
            <div className="max-w-4xl mx-auto relative flex items-end gap-2 bg-white rounded-2xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500/50 transition-all p-1">
              <Textarea 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Envie uma mensagem..."
                className="min-h-[50px] max-h-[200px] border-0 focus-visible:ring-0 shadow-none resize-none bg-transparent py-3 px-4 text-sm"
              />
              <Button 
                onClick={handleSendMessage}
                disabled={!chatInput.trim() || isGenerating}
                className="mb-1 mr-1 h-10 w-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shrink-0 shadow-md"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <div className="text-center mt-2">
              <span className="text-[10px] text-slate-400 font-medium">Pressione Enter para enviar, Shift + Enter para quebrar linha.</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
