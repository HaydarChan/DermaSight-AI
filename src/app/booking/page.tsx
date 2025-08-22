'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Clock, 
  Calendar,
  User,
  Mail,
  MessageSquare,
  CheckCircle,
  Star
} from 'lucide-react';

const mockHospitals = [
  {
    id: '1',
    name: 'RS Medika Sejahtera',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat',
    phone: '(021) 555-0123',
    specialties: ['Dermatologi', 'Bedah Umum', 'Poli Gigi'],
    rating: 4.7,
    reviews: 342,
    availability: 'Senin - Jumat, 08:00 - 17:00',
    image: '/api/placeholder/300/200',
  },
  {
    id: '2',
    name: 'RS Cipto Mangunkusumo',
    address: 'Jl. Diponegoro No. 71, Jakarta Pusat',
    phone: '(021) 150-0133',
    specialties: ['Dermatologi', 'Kardiologi', 'Neurologi'],
    rating: 4.9,
    reviews: 567,
    availability: 'Senin - Sabtu, 07:00 - 20:00',
    image: '/api/placeholder/300/200',
  },
  {
    id: '3',
    name: 'RS Siloam',
    address: 'Jl. Garnisun Dalam No. 2, Jakarta Selatan',
    phone: '(021) 2996-2888',
    specialties: ['Dermatologi', 'Ortopedi', 'Poli Mata'],
    rating: 4.6,
    reviews: 289,
    availability: 'Senin - Jumat, 08:00 - 18:00',
    image: '/api/placeholder/300/200',
  },
];

export default function BookingPage() {
  const [selectedHospital, setSelectedHospital] = useState<string | null>(null);
  const [bookingType, setBookingType] = useState<'in-person' | 'teledermatology'>('in-person');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Booking Rumah Sakit
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pilih rumah sakit dan jadwal untuk konsultasi langsung atau teledermatology. 
            Kami akan membantu Anda mendapatkan perawatan terbaik.
          </p>
        </div>

        <Tabs defaultValue="in-person" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger 
              value="in-person" 
              onClick={() => setBookingType('in-person')}
            >
              <Building2 className="w-4 h-4 mr-2" />
              Kunjungan Langsung
            </TabsTrigger>
            <TabsTrigger 
              value="teledermatology" 
              onClick={() => setBookingType('teledermatology')}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Teledermatology
            </TabsTrigger>
          </TabsList>

          <TabsContent value="in-person" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Hospital Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Pilih Rumah Sakit</h3>
                {mockHospitals.map((hospital) => (
                  <Card 
                    key={hospital.id}
                    className={`cursor-pointer transition-all ${
                      selectedHospital === hospital.id ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                    }`}
                    onClick={() => setSelectedHospital(hospital.id)}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-gray-900">{hospital.name}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-sm font-medium ml-1">{hospital.rating}</span>
                              </div>
                              <span className="text-sm text-gray-500">({hospital.reviews} ulasan)</span>
                            </div>
                          </div>
                          <Badge variant="outline">Dermatologi</Badge>
                        </div>
                        
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{hospital.address}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>{hospital.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>{hospital.availability}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {hospital.specialties.map((specialty) => (
                            <Badge key={specialty} variant="secondary" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Booking Form */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Formulir Booking</h3>
                <Card>
                  <CardContent className="p-6">
                    <form className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Lengkap
                        </label>
                        <Input placeholder="Masukkan nama lengkap" />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <Input type="email" placeholder="email@example.com" />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nomor Telepon
                        </label>
                        <Input placeholder="081234567890" />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tanggal Kunjungan
                        </label>
                        <Input 
                          type="date" 
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Waktu Kunjungan
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>09:00 - 09:30</option>
                          <option>09:30 - 10:00</option>
                          <option>10:00 - 10:30</option>
                          <option>10:30 - 11:00</option>
                          <option>14:00 - 14:30</option>
                          <option>14:30 - 15:00</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Keluhan
                        </label>
                        <Textarea 
                          placeholder="Jelaskan keluhan Anda..."
                          rows={3}
                        />
                      </div>
                      
                      <Button type="submit" className="w-full">
                        <Calendar className="w-4 h-4 mr-2" />
                        Booking Appointment
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="teledermatology" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Teledermatology Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Teledermatology</h3>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">Konsultasi Online</h4>
                          <p className="text-sm text-gray-600">
                            Konsultasi dengan dokter spesialis kulit melalui video call
                          </p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="font-medium text-gray-900">Keuntungan:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Tidak perlu keluar rumah</li>
                          <li>• Hemat waktu dan biaya transport</li>
                          <li>• Konsultasi lebih fleksibel</li>
                          <li>• Resep digital langsung</li>
                        </ul>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-medium text-blue-900 mb-2">Persiapan Konsultasi:</h5>
                        <ul className="text-sm text-blue-800 space-y-1">
                          <li>• Pastikan koneksi internet stabil</li>
                          <li>• Siapkan foto lesi kulit yang jelas</li>
                          <li>• Siapkan riwayat keluhan</li>
                          <li>• Pastikan ruangan cukup terang</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Teledermatology Form */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Formulir Teledermatology</h3>
                <Card>
                  <CardContent className="p-6">
                    <form className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Lengkap
                        </label>
                        <Input placeholder="Masukkan nama lengkap" />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <Input type="email" placeholder="email@example.com" />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nomor Telepon
                        </label>
                        <Input placeholder="081234567890" />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tanggal Konsultasi
                        </label>
                        <Input 
                          type="date" 
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Waktu Konsultasi
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>09:00 - 09:30</option>
                          <option>09:30 - 10:00</option>
                          <option>10:00 - 10:30</option>
                          <option>10:30 - 11:00</option>
                          <option>14:00 - 14:30</option>
                          <option>14:30 - 15:00</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Keluhan
                        </label>
                        <Textarea 
                          placeholder="Jelaskan keluhan Anda..."
                          rows={3}
                        />
                      </div>
                      
                      <Button type="submit" className="w-full">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Booking Teledermatology
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Benefits Section */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Booking Mudah</h3>
              <p className="text-sm text-gray-600">
                Proses booking yang cepat dan mudah dalam beberapa langkah
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Jadwal Fleksibel</h3>
              <p className="text-sm text-gray-600">
                Pilih waktu yang sesuai dengan jadwal Anda
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Dokter Spesialis</h3>
              <p className="text-sm text-gray-600">
                Konsultasi dengan dokter spesialis kulit berpengalaman
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
