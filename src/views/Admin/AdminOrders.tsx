'use client';

import { useEffect, useState } from 'react';
import { api, Order, WorkshopBooking, ApiError } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const STATUS_LABELS: Record<string, string> = {
  pending: 'Новая заявка',
  processing: 'В обработке',
  shipped: 'Передан',
  delivered: 'Завершен',
  cancelled: 'Отменен',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [workshopBookings, setWorkshopBookings] = useState<WorkshopBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [orderCustomerType, setOrderCustomerType] = useState<'all' | 'individual' | 'legal'>('all');
  const [orderContactMethod, setOrderContactMethod] = useState<'all' | 'telegram' | 'max' | 'phone'>('all');
  const [bookingPaymentStatus, setBookingPaymentStatus] = useState<'all' | 'pending_manager' | 'paid' | 'cancelled'>('all');
  const { toast } = useToast();

  const normalizedSearch = search.trim().toLowerCase();

  const filteredOrders = orders
    .filter((order) => (orderCustomerType === 'all' ? true : order.customerType === orderCustomerType))
    .filter((order) => (orderContactMethod === 'all' ? true : order.contactMethod === orderContactMethod))
    .filter((order) => {
      if (!normalizedSearch) return true;
      return (
        order.customerName.toLowerCase().includes(normalizedSearch) ||
        order.customerPhone.toLowerCase().includes(normalizedSearch) ||
        order.customerEmail.toLowerCase().includes(normalizedSearch)
      );
    });

  const filteredWorkshopBookings = workshopBookings
    .filter((booking) => (bookingPaymentStatus === 'all' ? true : booking.paymentStatus === bookingPaymentStatus))
    .filter((booking) => {
      if (!normalizedSearch) return true;
      return (
        booking.customerName.toLowerCase().includes(normalizedSearch) ||
        booking.customerPhone.toLowerCase().includes(normalizedSearch) ||
        booking.customerEmail.toLowerCase().includes(normalizedSearch) ||
        booking.workshopTitle.toLowerCase().includes(normalizedSearch)
      );
    });

  const toCsvCell = (value: unknown) => {
    const stringValue = value == null ? '' : String(value);
    return `"${stringValue.replace(/"/g, '""')}"`;
  };

  const downloadCsv = (filename: string, headers: string[], rows: Array<Array<unknown>>) => {
    const csv = [headers, ...rows]
      .map((row) => row.map(toCsvCell).join(','))
      .join('\n');

    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportOrdersCsv = () => {
    const headers = [
      'Дата',
      'Статус',
      'Клиент',
      'Телефон',
      'Email',
      'Тип клиента',
      'Компания',
      'ИНН',
      'Канал связи',
      'Метод доставки',
      'Тип доставки',
      'Город',
      'Адрес',
      'Тип получателя',
      'Имя получателя',
      'Телефон получателя',
      'Оплата',
      'Сумма',
      'Позиции',
      'Комментарий',
    ];

    const rows = filteredOrders.map((order) => [
      new Date(order.createdAt).toLocaleString('ru-RU'),
      STATUS_LABELS[order.status] ?? order.status,
      order.customerName,
      order.customerPhone,
      order.customerEmail,
      order.customerType,
      order.legalCompanyName ?? '',
      order.legalInn ?? '',
      order.contactMethod,
      order.deliveryMethod,
      order.deliveryType,
      order.city,
      order.fullAddress ?? '',
      order.recipientType,
      order.recipientName ?? '',
      order.recipientPhone ?? '',
      order.paymentMethod,
      order.total,
      Array.isArray(order.items) ? order.items.length : 0,
      order.comment ?? '',
    ]);

    downloadCsv(`orders-${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
  };

  const exportWorkshopsCsv = () => {
    const headers = [
      'Дата заявки',
      'Мастер-класс',
      'Дата МК',
      'Время МК',
      'Формат',
      'Клиент',
      'Телефон',
      'Email',
      'Статус',
      'Стоимость',
      'Комментарий',
    ];

    const rows = filteredWorkshopBookings.map((booking) => [
      new Date(booking.createdAt).toLocaleString('ru-RU'),
      booking.workshopTitle,
      booking.workshopDate,
      booking.workshopTime,
      booking.selectedFormat,
      booking.customerName,
      booking.customerPhone,
      booking.customerEmail,
      booking.paymentStatus,
      booking.price,
      booking.comment ?? '',
    ]);

    downloadCsv(`workshop-bookings-${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
  };

  useEffect(() => {
    Promise.all([api.getAllOrders(), api.getAllWorkshopBookings()])
      .then(([ordersRes, bookingsRes]) => {
        setOrders(ordersRes.orders);
        setWorkshopBookings(bookingsRes.bookings);
      })
      .catch((error) => {
        const msg = error instanceof ApiError ? error.message : 'Не удалось загрузить заявки';
        toast({ title: 'Ошибка', description: msg, variant: 'destructive' });
      })
      .finally(() => setIsLoading(false));
  }, [toast]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-serif font-semibold text-foreground">Заявки клиентов</h1>
        <p className="text-muted-foreground mt-1">Только структурные данные без быстрых действий</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Фильтры</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-4">
          <div className="space-y-2">
            <Label>Поиск</Label>
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Имя, телефон, email..."
            />
          </div>
          <div className="space-y-2">
            <Label>Тип клиента</Label>
            <select
              className="flex h-10 w-full border border-input bg-background px-3 py-2 text-sm"
              value={orderCustomerType}
              onChange={(e) => setOrderCustomerType(e.target.value as typeof orderCustomerType)}
            >
              <option value="all">Все</option>
              <option value="individual">Физическое лицо</option>
              <option value="legal">Юридическое лицо</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Канал связи</Label>
            <select
              className="flex h-10 w-full border border-input bg-background px-3 py-2 text-sm"
              value={orderContactMethod}
              onChange={(e) => setOrderContactMethod(e.target.value as typeof orderContactMethod)}
            >
              <option value="all">Все</option>
              <option value="telegram">Telegram</option>
              <option value="max">MAX</option>
              <option value="phone">Телефон</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Статус МК-записей</Label>
            <select
              className="flex h-10 w-full border border-input bg-background px-3 py-2 text-sm"
              value={bookingPaymentStatus}
              onChange={(e) => setBookingPaymentStatus(e.target.value as typeof bookingPaymentStatus)}
            >
              <option value="all">Все</option>
              <option value="pending_manager">Ожидает менеджера</option>
              <option value="paid">Оплачено</option>
              <option value="cancelled">Отменено</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-lg">Заказы товаров</CardTitle>
            <Button type="button" variant="outline" onClick={exportOrdersCsv}>
              Экспорт заказов в CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Дата</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Клиент</TableHead>
                  <TableHead>Контакты</TableHead>
                  <TableHead>Тип клиента</TableHead>
                  <TableHead>Доставка</TableHead>
                  <TableHead>Получатель</TableHead>
                  <TableHead>Оплата</TableHead>
                  <TableHead>Сумма</TableHead>
                  <TableHead>Позиции</TableHead>
                  <TableHead>Комментарий</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleString('ru-RU')}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {STATUS_LABELS[order.status] ?? order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="min-w-[200px]">{order.customerName}</TableCell>
                    <TableCell className="min-w-[220px]">
                      <div className="text-xs leading-5">
                        <p>{order.customerPhone}</p>
                        <p className="text-muted-foreground">{order.customerEmail}</p>
                        <p className="text-muted-foreground">Связь: {order.contactMethod}</p>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {order.customerType === 'legal' ? 'Юридическое лицо' : 'Физическое лицо'}
                      {order.customerType === 'legal' && (
                        <div className="text-xs text-muted-foreground mt-1">
                          <p>{order.legalCompanyName || '—'}</p>
                          <p>ИНН: {order.legalInn || '—'}</p>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="min-w-[220px]">
                      <div className="text-xs leading-5">
                        <p>Метод: {order.deliveryMethod}</p>
                        <p>Тип: {order.deliveryType}</p>
                        <p>Город: {order.city}</p>
                        <p className="text-muted-foreground">{order.fullAddress || '—'}</p>
                      </div>
                    </TableCell>
                    <TableCell className="min-w-[180px]">
                      <div className="text-xs leading-5">
                        <p>{order.recipientType === 'self' ? 'Получатель: я' : 'Другой получатель'}</p>
                        <p>{order.recipientName || '—'}</p>
                        <p className="text-muted-foreground">{order.recipientPhone || '—'}</p>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{order.paymentMethod}</TableCell>
                    <TableCell className="whitespace-nowrap">{order.total.toLocaleString('ru-RU')} ₽</TableCell>
                    <TableCell>{Array.isArray(order.items) ? order.items.length : 0}</TableCell>
                    <TableCell className="min-w-[220px] text-xs text-muted-foreground">
                      {order.comment || '—'}
                    </TableCell>
                  </TableRow>
                ))}
                {filteredOrders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={11} className="text-center py-8 text-muted-foreground">
                      Заявок пока нет
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-lg">Записи на мастер-классы</CardTitle>
            <Button type="button" variant="outline" onClick={exportWorkshopsCsv}>
              Экспорт МК в CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Дата заявки</TableHead>
                  <TableHead>Мастер-класс</TableHead>
                  <TableHead>Сеанс</TableHead>
                  <TableHead>Формат</TableHead>
                  <TableHead>Клиент</TableHead>
                  <TableHead>Контакты</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Стоимость</TableHead>
                  <TableHead>Комментарий</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredWorkshopBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="whitespace-nowrap">
                        {new Date(booking.createdAt).toLocaleString('ru-RU')}
                      </TableCell>
                      <TableCell className="min-w-[220px]">{booking.workshopTitle}</TableCell>
                      <TableCell className="whitespace-nowrap">{booking.workshopDate} · {booking.workshopTime}</TableCell>
                      <TableCell>{booking.selectedFormat}</TableCell>
                      <TableCell>{booking.customerName}</TableCell>
                      <TableCell className="text-xs leading-5 min-w-[220px]">
                        <p>{booking.customerPhone}</p>
                        <p className="text-muted-foreground">{booking.customerEmail}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{booking.paymentStatus}</Badge>
                      </TableCell>
                      <TableCell>{booking.price.toLocaleString('ru-RU')} ₽</TableCell>
                      <TableCell className="text-xs text-muted-foreground min-w-[220px]">
                        {booking.comment || '—'}
                      </TableCell>
                    </TableRow>
                  ))}
                {filteredWorkshopBookings.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                      Записей на мастер-классы пока нет
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
