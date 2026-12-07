import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Save, 
  Plus, 
  Video, 
  FileText, 
  HelpCircle, 
  GripVertical, 
  Settings, 
  Eye,
  Trash2,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function CursoBuilder() {
  const navigate = useNavigate();
  const [modules, setModules] = useState([
    {
      id: 'm1',
      title: 'Módulo 1: Introdução',
      expanded: true,
      lessons: [
        { id: 'l1', title: 'Boas-vindas', type: 'video', duration: '5:00' },
        { id: 'l2', title: 'Material de Apoio', type: 'document', duration: '10 min read' }
      ]
    },
    {
      id: 'm2',
      title: 'Módulo 2: Fundamentos',
      expanded: false,
      lessons: [
        { id: 'l3', title: 'Conceitos Básicos', type: 'video', duration: '15:20' },
        { id: 'l4', title: 'Quiz 1', type: 'quiz', questions: 5 }
      ]
    }
  ]);

  const [activeLesson, setActiveLesson] = useState<any>(null);

  const toggleModule = (id: string) => {
    setModules(modules.map(m => m.id === id ? { ...m, expanded: !m.expanded } : m));
  };

  const getIconForType = (type: string) => {
    switch(type) {
      case 'video': return <Video className="w-4 h-4 text-blue-500" />;
      case 'document': return <FileText className="w-4 h-4 text-amber-500" />;
      case 'quiz': return <HelpCircle className="w-4 h-4 text-green-500" />;
      default: return <FileText className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background">
      {/* Sidebar - Estrutura do Curso */}
      <div className="w-80 border-r border-border glass-island flex flex-col h-full z-10">
        <div className="p-4 border-b border-border flex justify-between items-center bg-white/50 backdrop-blur-sm">
          <h2 className="font-semibold font-display">Estrutura</h2>
          <Button size="sm" variant="outline" className="h-8 rounded-full">
            <Plus className="w-4 h-4 mr-1" />
            Módulo
          </Button>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-3 space-y-3">
            {modules.map((mod) => (
              <div key={mod.id} className="border border-border rounded-lg bg-white/40 overflow-hidden backdrop-blur-md">
                <div 
                  className="flex items-center justify-between p-3 bg-white/60 cursor-pointer hover:bg-white/80 transition-colors"
                  onClick={() => toggleModule(mod.id)}
                >
                  <div className="flex items-center gap-2">
                    <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                    {mod.expanded ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                    <span className="font-medium text-sm">{mod.title}</span>
                  </div>
                  <Button variant="ghost" size="icon" className="w-6 h-6">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                {mod.expanded && (
                  <div className="p-1 space-y-1 bg-white/20">
                    {mod.lessons.map((lesson) => (
                      <div 
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`flex items-center justify-between p-2 rounded-md cursor-pointer text-sm transition-colors ${activeLesson?.id === lesson.id ? 'bg-primary/10 text-primary' : 'hover:bg-black/5'}`}
                      >
                        <div className="flex items-center gap-2">
                          <GripVertical className="w-3 h-3 text-muted-foreground opacity-50 cursor-grab" />
                          {getIconForType(lesson.type)}
                          <span className="truncate max-w-[150px]">{lesson.title}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {lesson.duration || `${lesson.questions}Q`}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-gradient-to-br from-background to-muted/30">
        {/* Header (Top Bar) */}
        <header className="h-16 border-b border-border glass-island px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-display">Novo Curso</h1>
            <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">Rascunho</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
              <Eye className="w-4 h-4" />
              Preview
            </Button>
            <Button variant="outline" className="gap-2 glass-card">
              <Settings className="w-4 h-4" />
              Configurações
            </Button>
            <Button className="gap-2 bg-gradient-to-r from-primary to-secondary text-white border-0 shadow-lg hover:opacity-90">
              <Save className="w-4 h-4" />
              Salvar Curso
            </Button>
          </div>
        </header>

        {/* Editor Area */}
        <ScrollArea className="flex-1 p-6 md:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {!activeLesson ? (
              <Card className="glass-card border-white/40 shadow-xl overflow-hidden">
                <CardHeader className="bg-white/40 border-b border-white/20 pb-4">
                  <CardTitle className="text-2xl font-display">Informações do Curso</CardTitle>
                  <p className="text-sm text-muted-foreground">Defina os detalhes principais do seu novo curso.</p>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-foreground font-medium">Título do Curso</Label>
                    <Input id="title" placeholder="Ex: Introdução ao React Avançado" className="glass-island border-white/30 h-12 text-lg" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-foreground font-medium">Descrição</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Descreva o que os alunos vão aprender..." 
                      className="min-h-[120px] glass-island border-white/30 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-foreground font-medium">Categoria</Label>
                      <select id="category" className="w-full h-11 px-3 rounded-md border border-white/30 bg-white/50 backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                        <option>Tecnologia</option>
                        <option>Negócios</option>
                        <option>Design</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="level" className="text-foreground font-medium">Nível</Label>
                      <select id="level" className="w-full h-11 px-3 rounded-md border border-white/30 bg-white/50 backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                        <option>Iniciante</option>
                        <option>Intermediário</option>
                        <option>Avançado</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <Label className="text-foreground font-medium">Capa do Curso</Label>
                    <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center bg-white/30 hover:bg-white/50 transition-colors cursor-pointer">
                      <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <Plus className="w-6 h-6 text-primary" />
                      </div>
                      <p className="text-sm font-medium">Clique para fazer upload ou arraste a imagem</p>
                      <p className="text-xs text-muted-foreground mt-1">Recomendado: 1920x1080 (16:9)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="glass-card border-white/40 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader className="flex flex-row items-start justify-between bg-white/40 border-b border-white/20 pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="bg-white/50">Edição de Aula</Badge>
                      <Badge variant="secondary" className="capitalize">{activeLesson.type}</Badge>
                    </div>
                    <CardTitle className="text-xl font-display">{activeLesson.title}</CardTitle>
                  </div>
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="space-y-2">
                    <Label htmlFor="lesson-title">Título da Aula</Label>
                    <Input id="lesson-title" defaultValue={activeLesson.title} className="glass-island border-white/30" />
                  </div>

                  {activeLesson.type === 'video' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>URL do Vídeo (YouTube, Vimeo, AWS)</Label>
                        <Input placeholder="https://" className="glass-island border-white/30" />
                      </div>
                      <div className="aspect-video bg-black/5 rounded-xl border border-white/30 flex items-center justify-center">
                        <div className="text-center text-muted-foreground">
                          <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                          <p>Nenhum vídeo selecionado</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeLesson.type === 'document' && (
                    <div className="space-y-2">
                      <Label>Conteúdo do Documento</Label>
                      <Textarea placeholder="Escreva o conteúdo ou cole HTML aqui..." className="min-h-[300px] glass-island border-white/30 font-mono text-sm" />
                    </div>
                  )}

                  <div className="pt-4 flex justify-end">
                    <Button>Atualizar Aula</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
