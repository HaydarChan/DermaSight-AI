'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar,
  MapPin,
  Settings,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Edit,
  Save,
  X
} from 'lucide-react';

const mockUser = {
  id: '1',
  name: 'Ahmad Rahman',
  email: 'ahmad.rahman@email.com',
  phone: '+62 812-3456-7890',
  dateOfBirth: '1990-05-15',
  address: 'Jl. Sudirman No. 123, Jakarta Pusat',
  joinDate: '2024-01-15',
  totalDiagnoses: 8,
  completedConsultations: 3,
  upcomingAppointments: 1,
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState(mockUser);

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to API
  };

  const handleCancel = () => {
    setUserData(mockUser);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Profil Pengguna
          </h1>
          <p className="text-gray-600">
            Kelola informasi profil dan pengaturan akun Anda.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Overview */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {userData.name}
                  </h3>
                  <p className="text-gray-600 mb-4">Pengguna Aktif</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Total Diagnosis:</span>
                      <Badge variant="outline">{userData.totalDiagnoses}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Konsultasi Selesai:</span>
                      <Badge variant="outline">{userData.completedConsultations}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Janji Mendatang:</span>
                      <Badge variant="outline">{userData.upcomingAppointments}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profil</TabsTrigger>
                <TabsTrigger value="settings">Pengaturan</TabsTrigger>
                <TabsTrigger value="security">Keamanan</TabsTrigger>
                <TabsTrigger value="help">Bantuan</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Informasi Pribadi</CardTitle>
                      {!isEditing ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditing(true)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      ) : (
                        <div className="flex space-x-2">
                          <Button size="sm" onClick={handleSave}>
                            <Save className="w-4 h-4 mr-2" />
                            Simpan
                          </Button>
                          <Button variant="outline" size="sm" onClick={handleCancel}>
                            <X className="w-4 h-4 mr-2" />
                            Batal
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Lengkap
                        </label>
                        <Input
                          value={userData.name}
                          onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <Input
                          type="email"
                          value={userData.email}
                          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nomor Telepon
                        </label>
                        <Input
                          value={userData.phone}
                          onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tanggal Lahir
                        </label>
                        <Input
                          type="date"
                          value={userData.dateOfBirth}
                          onChange={(e) => setUserData({ ...userData, dateOfBirth: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Alamat
                        </label>
                        <Input
                          value={userData.address}
                          onChange={(e) => setUserData({ ...userData, address: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Statistik Penggunaan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{userData.totalDiagnoses}</div>
                        <div className="text-sm text-gray-600">Total Diagnosis</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{userData.completedConsultations}</div>
                        <div className="text-sm text-gray-600">Konsultasi Selesai</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{userData.upcomingAppointments}</div>
                        <div className="text-sm text-gray-600">Janji Mendatang</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pengaturan Notifikasi</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Notifikasi Email</h4>
                        <p className="text-sm text-gray-600">Terima notifikasi melalui email</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Bell className="w-4 h-4 mr-2" />
                        Aktif
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Notifikasi Push</h4>
                        <p className="text-sm text-gray-600">Notifikasi langsung di aplikasi</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Bell className="w-4 h-4 mr-2" />
                        Aktif
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Reminder Janji</h4>
                        <p className="text-sm text-gray-600">Pengingat janji konsultasi</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Bell className="w-4 h-4 mr-2" />
                        Aktif
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Keamanan Akun</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Ubah Password</h4>
                        <p className="text-sm text-gray-600">Perbarui password akun Anda</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Shield className="w-4 h-4 mr-2" />
                        Ubah
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Verifikasi 2FA</h4>
                        <p className="text-sm text-gray-600">Aktifkan autentikasi dua faktor</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Shield className="w-4 h-4 mr-2" />
                        Aktifkan
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Sesi Aktif</h4>
                        <p className="text-sm text-gray-600">Kelola sesi yang sedang aktif</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-2" />
                        Kelola
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="help" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pusat Bantuan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">FAQ</h4>
                        <p className="text-sm text-gray-600">Pertanyaan yang sering diajukan</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <HelpCircle className="w-4 h-4 mr-2" />
                        Lihat
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Hubungi Support</h4>
                        <p className="text-sm text-gray-600">Dapatkan bantuan langsung</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Mail className="w-4 h-4 mr-2" />
                        Kontak
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Tentang Aplikasi</h4>
                        <p className="text-sm text-gray-600">Informasi versi dan lisensi</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <HelpCircle className="w-4 h-4 mr-2" />
                        Info
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Logout Section */}
        <div className="mt-8 text-center">
          <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-2" />
            Keluar dari Akun
          </Button>
        </div>
      </div>
    </div>
  );
}
