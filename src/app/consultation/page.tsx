'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageCircle, 
  Video, 
  Calendar, 
  Clock, 
  User, 
  Phone,
  Mail,
  MapPin,
  Star,
  CheckCircle
} from 'lucide-react';

const mockDoctors = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Dermatologi',
    hospital: 'RS Medika Sejahtera',
    rating: 4.8,
    reviews: 127,
    experience: '8 tahun',
    availability: ['Senin', 'Rabu', 'Jumat'],
    consultationFee: 'Rp 150.000',
    image: '/api/placeholder/100/100',
  },
  {
    id: '2',
    name: 'Dr. Ahmad Rahman',
    specialization: 'Dermatologi',
    hospital: 'RS Cipto Mangunkusumo',
    rating: 4.9,
    reviews: 203,
    experience: '12 tahun',
    availability: ['Selasa', 'Kamis', 'Sabtu'],
    consultationFee: 'Rp 200.000',
    image: '/api/placeholder/100/100',
  },
  {
    id: '3',
    name: 'Dr. Maria Garcia',
    specialization: 'Dermatologi',
    hospital: 'RS Siloam',
    rating: 4.7,
    reviews: 89,
    experience: '6 tahun',
    availability: ['Senin', 'Selasa', 'Jumat'],
    consultationFee: 'Rp 175.000',
    image: '/api/placeholder/100/100',
  },
];

export default function ConsultationPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [consultationType, setConsultationType] = useState<'chat' | 'video'>('chat');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Konsultasi dengan Dokter
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dapatkan konsultasi langsung dengan dokter spesialis kulit berpengalaman. 
            Pilih antara konsultasi chat atau video call sesuai kebutuhan Anda.
          </p>
        </div>

        <Tabs defaultValue="chat" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="chat" onClick={() => setConsultationType('chat')}>
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat Konsultasi
            </TabsTrigger>
            <TabsTrigger value="video" onClick={() => setConsultationType('video')}>
              <Video className="w-4 h-4 mr-2" />
              Video Call
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Chat Interface */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Konsultasi Chat</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-96 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                      <div className="text-center">
                        <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          Pilih dokter untuk memulai chat
                        </h3>
                        <p className="text-gray-600">
                          Dokter akan merespons dalam waktu 5-15 menit
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Doctor Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Dokter Tersedia</h3>
                {mockDoctors.map((doctor) => (
                  <Card 
                    key={doctor.id}
                    className={`cursor-pointer transition-all ${
                      selectedDoctor === doctor.id ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                    }`}
                    onClick={() => setSelectedDoctor(doctor.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">
                            {doctor.name}
                          </h4>
                          <p className="text-sm text-gray-600">{doctor.specialization}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm font-medium ml-1">{doctor.rating}</span>
                            </div>
                            <span className="text-sm text-gray-500">({doctor.reviews})</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <Badge variant="outline" className="text-xs">
                              {doctor.consultationFee}
                            </Badge>
                            <div className="flex items-center text-xs text-gray-500">
                              <Clock className="w-3 h-3 mr-1" />
                              {doctor.experience}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="video" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Video Interface */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Video Konsultasi</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-96 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                      <div className="text-center">
                        <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          Video call akan dimulai
                        </h3>
                        <p className="text-gray-600">
                          Pastikan koneksi internet stabil dan kamera siap
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Appointment Booking */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Jadwal Konsultasi</h3>
                <Card>
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Pilih Tanggal
                        </label>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Pilih Waktu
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
                      <Button className="w-full">
                        <Calendar className="w-4 h-4 mr-2" />
                        Booking Konsultasi
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Features Section */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Konsultasi 24/7</h3>
              <p className="text-sm text-gray-600">
                Dapatkan konsultasi kapan saja, di mana saja dengan dokter berpengalaman
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Diagnosis Akurat</h3>
              <p className="text-sm text-gray-600">
                Dokter spesialis kulit dengan pengalaman bertahun-tahun
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Resep Digital</h3>
              <p className="text-sm text-gray-600">
                Dapatkan resep dan rekomendasi pengobatan secara digital
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
