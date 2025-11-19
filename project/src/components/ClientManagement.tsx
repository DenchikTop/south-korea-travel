import { useEffect, useState } from 'react';
import { supabase, Client, Booking, Tour } from '../lib/supabase';
import { Users, Mail, Phone, Globe, Trash2, Calendar, Loader2 } from 'lucide-react';

export default function ClientManagement() {
  const [clients, setClients] = useState<Client[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    const [clientsRes, bookingsRes, toursRes] = await Promise.all([
      supabase.from('clients').select('*').order('created_at', { ascending: false }),
      supabase.from('bookings').select('*').order('created_at', { ascending: false }),
      supabase.from('tours').select('*'),
    ]);

    if (clientsRes.data) setClients(clientsRes.data);
    if (bookingsRes.data) setBookings(bookingsRes.data);
    if (toursRes.data) setTours(toursRes.data);

    setLoading(false);
  }

  async function deleteClient(id: string) {
    if (!confirm('Вы уверены, что хотите удалить этого клиента? Все его бронирования также будут удалены.')) {
      return;
    }

    const { error } = await supabase.from('clients').delete().eq('id', id);

    if (!error) {
      setClients(clients.filter((c) => c.id !== id));
      setBookings(bookings.filter((b) => b.client_id !== id));
    }
  }

  function getClientBookings(clientId: string) {
    return bookings.filter((b) => b.client_id === clientId);
  }

  function getTourTitle(tourId: string) {
    return tours.find((t) => t.id === tourId)?.title || 'Неизвестный тур';
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Users className="w-7 h-7 mr-3 text-blue-600" />
          База клиентов ({clients.length} клиентов)
        </h2>

        {clients.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Клиентов еще нет. Бронирования появятся здесь.</p>
        ) : (
          <div className="space-y-4">
            {clients.map((client) => {
              const clientBookings = getClientBookings(client.id);
              const isExpanded = selectedClient === client.id;

              return (
                <div key={client.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div
                    className="bg-gray-50 p-4 cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => setSelectedClient(isExpanded ? null : client.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">{client.name}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                          <div className="flex items-center text-gray-600">
                            <Mail className="w-4 h-4 mr-2" />
                            {client.email}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Phone className="w-4 h-4 mr-2" />
                            {client.phone}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Globe className="w-4 h-4 mr-2" />
                            {client.country}
                          </div>
                        </div>
                        <div className="mt-2 text-sm text-blue-600 font-semibold">
                          {clientBookings.length} бронирование{clientBookings.length !== 1 ? 'я' : ''}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteClient(client.id);
                        }}
                        className="text-red-500 hover:text-red-700 transition-colors ml-4"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {isExpanded && clientBookings.length > 0 && (
                    <div className="bg-white p-4 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        История бронирований
                      </h4>
                      <div className="space-y-2">
                        {clientBookings.map((booking) => (
                          <div
                            key={booking.id}
                            className="bg-gray-50 p-3 rounded-lg flex items-center justify-between"
                          >
                            <div>
                              <div className="font-semibold text-gray-800">
                                {getTourTitle(booking.tour_id)}
                              </div>
                              <div className="text-sm text-gray-600">
                                Дата тура: {new Date(booking.tour_date).toLocaleDateString()} |
                                Участники: {booking.participants}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-blue-600">
                                ${booking.total_price}
                              </div>
                              <div
                                className={`text-xs font-semibold px-2 py-1 rounded ${
                                  booking.status === 'confirmed'
                                    ? 'bg-green-100 text-green-700'
                                    : booking.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-700'
                                    : booking.status === 'completed'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-red-100 text-red-700'
                                }`}
                              >
                                {booking.status.toUpperCase()}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Статистика</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-3xl font-bold text-blue-600">{clients.length}</div>
            <div className="text-sm text-gray-600">Всего клиентов</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-3xl font-bold text-green-600">{bookings.length}</div>
            <div className="text-sm text-gray-600">Всего бронирований</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="text-3xl font-bold text-yellow-600">
              {bookings.filter((b) => b.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-600">Ожидают</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-3xl font-bold text-purple-600">
              ${bookings.reduce((sum, b) => sum + Number(b.total_price), 0).toFixed(2)}
            </div>
            <div className="text-sm text-gray-600">Общая выручка</div>
          </div>
        </div>
      </div>
    </div>
  );
}
