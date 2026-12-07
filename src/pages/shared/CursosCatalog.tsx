import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Play, Star, Clock, BookOpen, ChevronRight, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CursosCatalogProps {
  basePath?: string;
  accent?: string;
}

const mockCategories = [
  {
    id: 1,
    title: 'Continuar Assistindo',
    courses: [
      { id: '101', title: 'Fundamentos de IA', progress: 65, duration: '2h 15m', rating: 4.8, image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400&h=250' },
      { id: '102', title: 'Liderança do Futuro', progress: 30, duration: '4h', rating: 4.9, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400&h=250' }
    ]
  },
  {
    id: 2,
    title: 'Em Alta (Trending)',
    courses: [
      { id: '201', title: 'Comunicação Efetiva', progress: 0, duration: '1h 30m', rating: 4.7, image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=400&h=250' },
      { id: '202', title: 'Pensamento Crítico', progress: 0, duration: '3h 45m', rating: 4.6, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400&h=250' },
      { id: '203', title: 'Gestão de Tempo', progress: 0, duration: '2h', rating: 4.8, image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400&h=250' },
      { id: '204', title: 'Resolução de Conflitos', progress: 0, duration: '5h', rating: 4.5, image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400&h=250' }
    ]
  },
  {
    id: 3,
    title: 'Lançamentos',
    courses: [
      { id: '301', title: 'Design Thinking', progress: 0, duration: '3h 10m', rating: 4.9, image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400&h=250' },
      { id: '302', title: 'Inovação Aberta', progress: 0, duration: '4h 20m', rating: 4.7, image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=400&h=250' },
      { id: '303', title: 'Metodologias Ágeis', progress: 0, duration: '2h 50m', rating: 4.8, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400&h=250' }
    ]
  }
];

export default function CursosCatalog({ basePath = "/cursos", accent = "primary" }: CursosCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-20 overflow-hidden">
      {/* Hero Section - Destaque */}
      <div className="relative w-full h-[50vh] md:h-[60vh] rounded-b-3xl glass-card overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1920&h=1080" 
          alt="Destaque" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 h-full flex flex-col justify-center px-8 md:px-16 max-w-4xl">
          <Badge className={`bg-${accent} text-white mb-4 w-fit`}>Novo Lançamento</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-display">
            Mestres da Produtividade
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-8 max-w-2xl line-clamp-3">
            Descubra as técnicas mais avançadas para otimizar seu tempo e alcançar resultados extraordinários na sua vida pessoal e profissional.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg" className="bg-white text-black hover:bg-white/90 gap-2 rounded-full px-8">
              <Play className="w-5 h-5 fill-black" />
              Começar Agora
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10 rounded-full px-8 backdrop-blur-md">
              Mais Informações
            </Button>
          </div>
        </div>
      </div>

      {/* Busca e Filtros */}
      <div className="container mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Buscar cursos, temas ou professores..." 
              className="pl-10 glass-island border-white/20 rounded-full h-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            {['Todos', 'Tecnologia', 'Negócios', 'Design', 'Marketing'].map((tag) => (
              <Badge 
                key={tag} 
                variant="outline" 
                className="px-4 py-2 rounded-full cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors whitespace-nowrap glass-card"
              >
                {tag}
              </Badge>
            ))}
            <Button variant="ghost" size="icon" className="rounded-full shrink-0">
              <Filter className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Carrosséis de Categorias */}
        <div className="space-y-12">
          {mockCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-2xl font-bold font-display">{category.title}</h2>
                <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                  Ver todos <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-6 pt-2 px-2 snap-x snap-mandatory hide-scrollbar">
                {category.courses.map((course) => (
                  <Card 
                    key={course.id} 
                    className="shrink-0 w-72 md:w-80 group cursor-pointer border-0 bg-transparent shadow-none snap-start"
                    onClick={() => navigate(`${basePath}/${course.id}`)}
                  >
                    <div className="relative rounded-xl overflow-hidden aspect-video mb-3 shadow-lg">
                      <img 
                        src={course.image} 
                        alt={course.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                      
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/50">
                          <Play className="w-6 h-6 text-white fill-white ml-1" />
                        </div>
                      </div>

                      {/* Progress Bar for 'Continuar Assistindo' */}
                      {course.progress > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/50">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                    
                    <CardContent className="p-0 space-y-1">
                      <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>
                      
                      <div className="flex items-center text-sm text-muted-foreground gap-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>12 aulas</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
