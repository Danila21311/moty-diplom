'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { api, Workshop as ApiWorkshop } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import teamMain from '@/assets/team-main.jpg';

interface Workshop {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  format: string;
  price: number;
  maxParticipants: number;
  currentParticipants: number;
  description: string;
  includes: string[];
  level: string;
  whatYouCreate?: string | null;
  takeHome?: string | null;
  resultImage?: string | null;
}

export default function Workshops() {
  const { user } = useAuth();
  const router = useRouter();
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [selectedDateWorkshopId, setSelectedDateWorkshopId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    comment: ''
  });

  useEffect(() => {
    api.getWorkshops().then((items) => {
      setWorkshops(items as unknown as Workshop[]);
    }).catch(console.error).finally(() => setIsLoading(false));
  }, []);

  const handleRegister = (workshop: Workshop) => {
    if (!user) {
      toast({
        title: 'Требуется вход',
        description: 'Для записи на мастер-класс сначала войдите в аккаунт',
      });
      router.push('/auth');
      return;
    }

    const formats = parseFormats(workshop.format);
    setSelectedWorkshop(workshop);
    setSelectedFormat(formats[0] ?? workshop.format);
    setSelectedDateWorkshopId('');
    setBookingStep(1);
    setFormData({
      name: user.name ?? '',
      phone: '',
      email: user.email,
      comment: ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDateWorkshopId) {
      toast({
        title: "Выберите дату",
        description: "Нужно выбрать доступную дату мастер-класса",
        variant: "destructive",
      });
      return;
    }

    if (!formData.name || !formData.phone || !formData.email || !selectedFormat) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните все обязательные поля",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await api.createWorkshopBooking({
        workshopId: selectedDateWorkshopId,
        selectedFormat,
        customerName: formData.name,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        comment: formData.comment || undefined,
      });
      toast({
        title: "Заявка на мастер-класс отправлена",
        description: "Менеджер свяжется с вами для подтверждения и оплаты. Запись сохранена в профиле.",
      });
      setFormData({ name: '', phone: '', email: '', comment: '' });
      setIsModalOpen(false);
    } catch (error) {
      toast({
        title: "Ошибка оплаты или записи",
        description: error instanceof Error ? error.message : "Не удалось завершить запись",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getAvailableSpots = (workshop: Workshop) => {
    return workshop.maxParticipants - workshop.currentParticipants;
  };

  const formatDate = (dateString: string) => {
    if (dateString === 'По договоренности') return dateString;
    return new Date(dateString).toLocaleDateString('ru-RU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const parseFormats = (format: string) =>
    format
      .split(/[\/,|]/g)
      .map((f) => f.trim())
      .filter(Boolean);

  const getRelatedSessions = (baseWorkshop: Workshop, format: string) => {
    return workshops.filter((w) => {
      const hasSpots = getAvailableSpots(w) > 0;
      const sameTitle = w.title === baseWorkshop.title;
      const supportsFormat = parseFormats(w.format).includes(format);
      return sameTitle && hasSpots && supportsFormat;
    });
  };

  const selectedDateWorkshop = workshops.find((w) => w.id === selectedDateWorkshopId) ?? null;

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold mb-4">Мастер-классы</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Откройте для себя удивительный мир керамики. Научитесь создавать уникальные изделия своими руками 
          под руководством опытных мастеров.
        </p>
      </div>

      {/* Workshops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {workshops.map((workshop) => {
          const availableSpots = getAvailableSpots(workshop);
          
          return (
            <Card key={workshop.id} className="pottery-card">
              <CardContent className="space-y-4 pt-6">
                <img
                  src={workshop.resultImage || teamMain.src}
                  alt={`Результат занятия ${workshop.title}`}
                  className="w-full h-56 object-cover"
                />

                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl font-serif leading-tight">{workshop.title}</CardTitle>
                  <Badge variant={workshop.level === 'Начинающий' ? 'secondary' : 'default'}>
                    {workshop.level === 'Начинающий' ? 'Новичок' : 'Опыт'}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground">{workshop.description}</p>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <p><span className="text-muted-foreground">Длительность:</span> {workshop.duration}</p>
                  <p><span className="text-muted-foreground">Цена:</span> {workshop.price.toLocaleString()} ₽</p>
                </div>

                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Что сделает человек:</span> {workshop.whatYouCreate || workshop.description || 'Изделие из глины под руководством мастера'}</p>
                  <p><span className="text-muted-foreground">Что заберёте домой:</span> {workshop.takeHome || workshop.includes[0] || 'Готовое изделие после обжига'}</p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    {availableSpots > 0 ? `Свободных мест: ${availableSpots}` : 'Мест нет'}
                  </p>
                  <Button
                    onClick={() => handleRegister(workshop)}
                    disabled={availableSpots === 0}
                    className="sage-gradient"
                  >
                    {availableSpots === 0 ? 'Нет мест' : 'Записаться'}
                  </Button>
                </div>                
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Registration Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          
          <div className="relative bg-background p-6 w-full max-w-lg mx-4 pottery-shadow-hero">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-semibold">Запись на мастер-класс</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsModalOpen(false)}
                className="p-2"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="mb-6 p-3 bg-accent/40">
              <h4 className="font-medium">{selectedWorkshop?.title}</h4>
              <p className="text-sm text-muted-foreground">3 шага: формат → дата → подтверждение менеджером</p>
            </div>

            {bookingStep === 1 && (
              <div className="space-y-4">
                <h4 className="font-medium">1. Выберите формат</h4>
                <div className="grid grid-cols-2 gap-2">
                  {parseFormats(selectedWorkshop?.format || '').map((format) => (
                    <Button
                      key={format}
                      variant={selectedFormat === format ? 'default' : 'outline'}
                      onClick={() => setSelectedFormat(format)}
                      className="justify-start"
                    >
                      {format}
                    </Button>
                  ))}
                </div>
                <Button
                  className="w-full sage-gradient"
                  disabled={!selectedFormat}
                  onClick={() => setBookingStep(2)}
                >
                  Продолжить
                </Button>
              </div>
            )}

            {bookingStep === 2 && (
              <div className="space-y-4">
                <h4 className="font-medium">2. Выберите дату</h4>
                <div className="space-y-2 max-h-52 overflow-auto">
                  {selectedWorkshop && getRelatedSessions(selectedWorkshop, selectedFormat).map((session) => (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => setSelectedDateWorkshopId(session.id)}
                      className={`w-full text-left p-3 border transition-colors ${
                        selectedDateWorkshopId === session.id ? 'border-primary bg-accent/50' : 'border-border'
                      }`}
                    >
                      <p className="text-sm font-medium flex items-center gap-2">
                        <CalendarDays className="w-4 h-4" />
                        {formatDate(session.date)} · {session.time}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Свободно: {getAvailableSpots(session)} · {session.price.toLocaleString()} ₽
                      </p>
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setBookingStep(1)}>
                    Назад
                  </Button>
                  <Button
                    className="flex-1 sage-gradient"
                    disabled={!selectedDateWorkshopId}
                    onClick={() => setBookingStep(3)}
                  >
                    Подтвердить дату
                  </Button>
                </div>
              </div>
            )}

            {bookingStep === 3 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h4 className="font-medium">3. Контакты для подтверждения</h4>
                <div className="bg-accent/40 p-3 text-sm">
                  <p className="font-medium">{selectedWorkshop?.title}</p>
                  <p className="text-muted-foreground">
                    {selectedDateWorkshop ? `${formatDate(selectedDateWorkshop.date)} в ${selectedDateWorkshop.time}` : 'Дата не выбрана'}
                  </p>
                  <p className="mt-1">Стоимость: {selectedDateWorkshop?.price.toLocaleString()} ₽ (оплата после подтверждения менеджером)</p>
                </div>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Имя *"
                  required
                />
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Телефон *"
                  required
                />
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Email *"
                  required
                />
                <Textarea
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  placeholder="Комментарий"
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button type="button" variant="outline" className="flex-1" onClick={() => setBookingStep(2)}>
                    Назад
                  </Button>
                  <Button type="submit" className="flex-1 sage-gradient" disabled={isSubmitting}>
                    {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}