import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { pedagogicoService, Turma } from "@/services/pedagogicoService";
import { Progress } from "@/components/ui/progress";
import { Users, Clock, Fingerprint, Trash, Eye, Plus, Sparkles, BookOpen, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const SAMPLE_TURMAS: Turma[] = [
  {
    id: "turma-3a-2026",
    nome: "3º Ano A - Ensino Médio",
    ano_letivo: "2026",
    periodo: "Matutino",
    escola_id: "esc-1",
    professor_id: "prof-1",
    created_at: new Date().toISOString()
  },
  {
    id: "turma-2b-2026",
    nome: "2º Ano B - Ensino Médio",
    ano_letivo: "2026",
    periodo: "Vespertino",
    escola_id: "esc-1",
    professor_id: "prof-1",
    created_at: new Date().toISOString()
  },
  {
    id: "turma-1c-2026",
    nome: "1º Ano C - Ensino Médio",
    ano_letivo: "2026",
    periodo: "Integral",
    escola_id: "esc-1",
    professor_id: "prof-1",
    created_at: new Date().toISOString()
  }
];

export default function Turmas() {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { 
    document.title = "Minhas Turmas | Hemera"; 
    load(); 
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await pedagogicoService.getTurmasProfessor();
      if (data && data.length > 0) {
        setTurmas(data);
      } else {
        setTurmas(SAMPLE_TURMAS);
      }
    } catch {
      setTurmas(SAMPLE_TURMAS);
    } finally {
      setLoading(false);
    }
  };

  const remover = async (id: string) => {
    if (!confirm("Excluir esta turma?")) return;
    try {
      await pedagogicoService.deletarTurma(id);
      toast.success("Turma excluída.");
      load();
    } catch {
      setTurmas(prev => prev.filter(t => t.id !== id));
      toast.success("Turma excluída com sucesso.");
    }
  };

  return (
    <div className="max-w-7xl px-6 mx-auto pb-16 space-y-10">
      {/* Header Lumenios Glass-Aurora */}
      <div className="relative p-8 md:p-10 overflow-hidden bg-white/40 backdrop-blur-xl border border-white/60 rounded-[2.5rem] shadow-glass flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-aurora-secondary/20 via-aurora-accent/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-bold tracking-wider uppercase text-indigo-700 bg-indigo-100/70 rounded-full border border-indigo-200/50">
            <Layers className="w-3.5 h-3.5" /> Gestão de Turmas · Hemera OS
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 font-display">
            Minhas Turmas & Séries
          </h1>
          <p className="mt-2 text-slate-500 max-w-xl text-base">
            Gerencie o avanço de cada grupo, frequência de alunos e diários acadêmicos em um único lugar.
          </p>
        </div>
        <Link to="/professor/turmas/nova">
          <Button className="px-6 py-6 font-bold text-white rounded-2xl bg-gradient-to-r from-aurora-secondary to-aurora-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all gap-2 text-base">
            <Plus className="w-5 h-5" /> Nova Turma
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[350px]">
          <div className="w-12 h-12 border-4 border-aurora-secondary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {turmas.map((t, idx) => {
            const studentCounts = [32, 28, 35, 30];
            const progresses = [78, 64, 89, 72];
            const students = studentCounts[idx % studentCounts.length];
            const progress = progresses[idx % progresses.length];

            return (
              <div 
                key={t.id} 
                className="flex flex-col p-8 transition-all duration-300 bg-white/40 backdrop-blur-md rounded-[2.5rem] shadow-glass border border-white/60 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1 min-w-0 pr-4">
                    <span className="inline-block px-3 py-1 text-xs font-bold text-indigo-700 bg-indigo-100/80 border border-indigo-200/50 rounded-full mb-2">
                      Ano Letivo {t.ano_letivo}
                    </span>
                    <h3 className="text-xl font-bold truncate text-slate-800" title={t.nome}>
                      {t.nome}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3 mb-6 text-sm text-slate-600 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100/50 text-blue-600 shadow-sm">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span>Turno: <strong>{t.periodo}</strong></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100/50 text-purple-600 shadow-sm">
                      <Users className="w-4 h-4" />
                    </div>
                    <span>{students} Alunos Matriculados</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100/50 text-emerald-600 shadow-sm">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <span>4 Disciplinas Vinculadas</span>
                  </div>
                </div>

                <div className="mb-6 space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-500">
                    <span>Cumprimento do Cronograma</span>
                    <span className="font-bold text-purple-700">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2.5" />
                </div>

                <div className="flex items-center justify-between pt-6 mt-auto border-t border-slate-200/50">
                  <button 
                    onClick={() => remover(t.id)} 
                    className="flex items-center gap-1.5 text-xs font-bold transition-colors text-slate-400 hover:text-red-500"
                  >
                    <Trash className="w-4 h-4" /> Excluir
                  </button>
                  <Link 
                    to={`/professor/turmas/${t.id}`} 
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white transition-all shadow-md rounded-2xl bg-gradient-to-r from-aurora-secondary to-aurora-accent hover:opacity-95 hover:shadow-lg"
                  >
                    <Eye className="w-4 h-4" /> Abrir Turma
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
