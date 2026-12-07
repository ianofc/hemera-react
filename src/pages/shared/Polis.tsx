import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Search, 
  ArrowUp, 
  ArrowDown, 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  TrendingUp, 
  Flame, 
  Clock, 
  Award,
  Filter,
  Plus
} from "lucide-react";

// Types
interface Author {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

interface Thread {
  id: string;
  title: string;
  content: string;
  author: Author;
  tags: string[];
  upvotes: number;
  downvotes: number;
  userVote: 'up' | 'down' | null;
  commentsCount: number;
  createdAt: string;
  isPinned?: boolean;
}

// Mock Data
const MOCK_THREADS: Thread[] = [
  {
    id: "thread-1",
    title: "A Importância da Ética na Inteligência Artificial",
    content: "Como podemos garantir que os modelos fundacionais de IA não perpetuem vieses históricos? Este é o maior desafio do século 21 e precisamos de uma discussão aberta sobre governança de dados.",
    author: {
      id: "u1",
      name: "Dra. Helena Ribeiro",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
      role: "Especialista"
    },
    tags: ["Tecnologia", "Filosofia", "Ética"],
    upvotes: 342,
    downvotes: 12,
    userVote: null,
    commentsCount: 89,
    createdAt: "2 horas atrás",
    isPinned: true
  },
  {
    id: "thread-2",
    title: "O que torna uma cidade verdadeiramente inteligente?",
    content: "Sempre falamos sobre sensores e IoT, mas acredito que a infraestrutura urbana deve priorizar o ser humano antes dos gadgets. O que vocês acham sobre o design centrado no pedestre?",
    author: {
      id: "u2",
      name: "Marcus Vinícius",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
      role: "Cidadão"
    },
    tags: ["Urbanismo", "Sustentabilidade"],
    upvotes: 156,
    downvotes: 4,
    userVote: "up",
    commentsCount: 34,
    createdAt: "5 horas atrás"
  },
  {
    id: "thread-3",
    title: "Como começar com a programação quântica em 2026?",
    content: "Estou vendo muitos recursos sobre Q# e Qiskit, mas me pergunto se já vale a pena investir tempo como estudante de graduação. Algum conselho de veteranos?",
    author: {
      id: "u3",
      name: "Sofia Almeida",
      avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
      role: "Estudante"
    },
    tags: ["Ciência da Computação", "Física"],
    upvotes: 89,
    downvotes: 0,
    userVote: null,
    commentsCount: 15,
    createdAt: "1 dia atrás"
  }
];

const TRENDING_TOPICS = [
  { name: "Tecnologia", count: 1204 },
  { name: "Filosofia", count: 856 },
  { name: "Sustentabilidade", count: 643 },
  { name: "Arte", count: 421 },
  { name: "Ciência", count: 398 }
];

export const Polis: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [threads, setThreads] = useState<Thread[]>(MOCK_THREADS);
  const [activeTab, setActiveTab] = useState<'hot' | 'new' | 'top'>('hot');
  const [searchQuery, setSearchQuery] = useState("");

  const handleVote = (threadId: string, type: 'up' | 'down') => {
    setThreads(prev => prev.map(thread => {
      if (thread.id !== threadId) return thread;
      
      let newUpvotes = thread.upvotes;
      let newDownvotes = thread.downvotes;
      let newUserVote = thread.userVote;

      if (type === 'up') {
        if (newUserVote === 'up') {
          newUpvotes--;
          newUserVote = null;
        } else {
          newUpvotes++;
          if (newUserVote === 'down') newDownvotes--;
          newUserVote = 'up';
        }
      } else {
        if (newUserVote === 'down') {
          newDownvotes--;
          newUserVote = null;
        } else {
          newDownvotes++;
          if (newUserVote === 'up') newUpvotes--;
          newUserVote = 'down';
        }
      }

      return {
        ...thread,
        upvotes: newUpvotes,
        downvotes: newDownvotes,
        userVote: newUserVote
      };
    }));
  };

  const filteredThreads = threads.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8" data-testid="polis-agora">
      <div className="max-w-[1400px] mx-auto">
        {/* Header - Glass Aurora Design */}
        <div className="relative mb-8 rounded-[2rem] overflow-hidden p-8 md:p-12 shadow-2xl border border-white/40 bg-white/30 backdrop-blur-3xl">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
            <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-blue-400/20 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob" />
            <div className="absolute top-[20%] -right-[10%] w-[50%] h-[150%] bg-purple-400/20 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob" style={{ animationDelay: "2s" }} />
            <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[150%] bg-pink-400/20 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob" style={{ animationDelay: "4s" }} />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight flex items-center gap-3">
                Polis <span className="text-primary">Ágora</span>
              </h1>
              <p className="text-slate-600 mt-2 text-lg max-w-xl font-medium">
                O centro de debates da nossa comunidade. Compartilhe ideias, vote em tópicos e participe de discussões profundas.
              </p>
            </div>
            
            <button className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl shadow-[0_8px_30px_rgb(var(--primary)/0.3)] transition-all hover:-translate-y-1">
              <Plus className="w-5 h-5" />
              Nova Discussão
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content (Feed) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/60 backdrop-blur-xl border border-white/50 p-3 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-xl w-full sm:w-auto">
                <button 
                  onClick={() => setActiveTab('hot')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'hot' ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Flame className="w-4 h-4" /> Hot
                </button>
                <button 
                  onClick={() => setActiveTab('new')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'new' ? 'bg-white text-blue-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Clock className="w-4 h-4" /> New
                </button>
                <button 
                  onClick={() => setActiveTab('top')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'top' ? 'bg-white text-purple-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <TrendingUp className="w-4 h-4" /> Top
                </button>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Pesquisar discussões..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all font-medium"
                />
              </div>
            </div>

            {/* Threads List */}
            <div className="space-y-4">
              {filteredThreads.map(thread => (
                <div key={thread.id} className="group flex bg-white/70 backdrop-blur-md border border-white/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 relative">
                  {/* Pinned Indicator */}
                  {thread.isPinned && (
                    <div className="absolute top-0 right-8 bg-amber-400 text-white text-[10px] font-bold px-3 py-1 rounded-b-lg shadow-sm">
                      FIXADO
                    </div>
                  )}

                  {/* Vote Sidebar */}
                  <div className="flex flex-col items-center bg-slate-50/50 w-16 py-6 border-r border-slate-100 shrink-0">
                    <button 
                      onClick={() => handleVote(thread.id, 'up')}
                      className={`p-1.5 rounded-full transition-colors ${thread.userVote === 'up' ? 'text-orange-500 bg-orange-100' : 'text-slate-400 hover:text-orange-500 hover:bg-slate-200'}`}
                    >
                      <ArrowUp className="w-5 h-5" strokeWidth={3} />
                    </button>
                    <span className={`my-2 font-black text-sm ${thread.userVote === 'up' ? 'text-orange-500' : thread.userVote === 'down' ? 'text-indigo-500' : 'text-slate-700'}`}>
                      {thread.upvotes - thread.downvotes}
                    </span>
                    <button 
                      onClick={() => handleVote(thread.id, 'down')}
                      className={`p-1.5 rounded-full transition-colors ${thread.userVote === 'down' ? 'text-indigo-500 bg-indigo-100' : 'text-slate-400 hover:text-indigo-500 hover:bg-slate-200'}`}
                    >
                      <ArrowDown className="w-5 h-5" strokeWidth={3} />
                    </button>
                  </div>

                  {/* Content Area */}
                  <div className="p-6 flex-1">
                    {/* Meta Info */}
                    <div className="flex items-center gap-3 mb-3 text-xs text-slate-500 font-medium">
                      <img src={thread.author.avatar} alt={thread.author.name} className="w-6 h-6 rounded-full ring-2 ring-white shadow-sm" />
                      <span className="text-slate-800 font-bold">{thread.author.name}</span>
                      <span className="px-2 py-0.5 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-wider">{thread.author.role}</span>
                      <span>•</span>
                      <span>{thread.createdAt}</span>
                    </div>

                    {/* Title & Body */}
                    <h2 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors cursor-pointer">
                      {thread.title}
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {thread.content}
                    </p>

                    {/* Tags & Actions */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                      <div className="flex flex-wrap gap-2">
                        {thread.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-primary/5 border border-primary/10 text-primary text-[11px] font-bold rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-slate-500 text-sm font-bold">
                        <button className="flex items-center gap-1.5 hover:text-primary transition-colors hover:bg-primary/5 px-3 py-1.5 rounded-lg">
                          <MessageCircle className="w-4 h-4" />
                          {thread.commentsCount} Comentários
                        </button>
                        <button className="flex items-center gap-1.5 hover:text-blue-500 transition-colors hover:bg-blue-50 px-3 py-1.5 rounded-lg">
                          <Share2 className="w-4 h-4" />
                          Compartilhar
                        </button>
                        <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            
            {/* About Community */}
            <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800">Sobre a Ágora</h3>
              </div>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed font-medium">
                Um espaço dedicado ao debate construtivo, troca de ideias e compartilhamento de conhecimento. Seja respeitoso e contribua para a evolução de todos.
              </p>
              
              <div className="flex justify-between items-center py-4 border-t border-slate-100 text-center">
                <div>
                  <div className="text-2xl font-black text-slate-800">4.2k</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Membros</div>
                </div>
                <div className="w-px h-10 bg-slate-200"></div>
                <div>
                  <div className="text-2xl font-black text-primary flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    142
                  </div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Online Agora</div>
                </div>
              </div>
            </div>

            {/* Trending Tags */}
            <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-slate-800">Tópicos em Alta</h3>
              </div>
              <div className="space-y-3">
                {TRENDING_TOPICS.map((topic, index) => (
                  <button key={topic.name} className="w-full flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-300 font-black text-sm w-4">{index + 1}</span>
                      <span className="text-sm font-bold text-slate-700 group-hover:text-primary transition-colors">
                        {topic.name}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                      {topic.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Rules Minimal */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 shadow-lg text-white">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-blue-400" />
                Regras de Ouro
              </h3>
              <ul className="space-y-3 text-sm text-slate-300 font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">•</span> Lembre-se do humano
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">•</span> Baseie-se em fatos
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">•</span> Busque a verdade
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Polis;
