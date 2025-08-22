'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter, 
  Eye,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Calendar,
  User,
  FileText
} from 'lucide-react';
import { formatConfidence, formatDate, getStatusColor, getStatusText } from '@/lib/utils';
import { getCases } from '@/lib/api';

export default function AdminPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data: casesData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['admin-cases', page, searchQuery],
    queryFn: () => getCases(page, 20),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Terjadi kesalahan
          </h2>
          <p className="text-gray-600 mb-4">
            Gagal memuat data kasus. Silakan coba lagi.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Kelola dan monitor semua kasus diagnosis lesi kulit.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 mb-8 md:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Kasus</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {casesData?.total || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Hari Ini</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {casesData?.cases?.filter(c => 
                      new Date(c.createdAt).toDateString() === new Date().toDateString()
                    ).length || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Pasien Aktif</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {new Set(casesData?.cases?.map(c => c.patientId) || []).size}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rata-rata Confidence</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {casesData?.cases?.length 
                      ? (casesData.cases.reduce((acc, c) => acc + c.diagnosis.confidence, 0) / casesData.cases.length * 100).toFixed(1) + '%'
                      : '0%'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <form onSubmit={handleSearch} className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Cari berdasarkan ID kasus, diagnosis, atau pasien..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </form>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </Button>
        </div>

        {/* Cases Table */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Kasus</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                <span className="ml-2 text-gray-600">Memuat data kasus...</span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">ID Kasus</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Pasien</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Diagnosis</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Confidence</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Tanggal</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {casesData?.cases?.map((caseItem) => (
                      <tr key={caseItem.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <span className="font-mono text-sm">{caseItem.id.slice(0, 8)}...</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm">{caseItem.patientId}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium">{caseItem.diagnosis.label}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`font-medium ${
                            caseItem.diagnosis.confidence >= 0.8 ? 'text-green-600' :
                            caseItem.diagnosis.confidence >= 0.6 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {formatConfidence(caseItem.diagnosis.confidence)}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="outline" className={getStatusColor(caseItem.status)}>
                            {getStatusText(caseItem.status)}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-600">
                            {formatDate(caseItem.createdAt)}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            Detail
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {casesData && casesData.total > 20 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-600">
                  Menampilkan {((page - 1) * 20) + 1} - {Math.min(page * 20, casesData.total)} dari {casesData.total} kasus
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page <= 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Sebelumnya
                  </Button>
                  <span className="text-sm text-gray-600">
                    Halaman {page} dari {Math.ceil(casesData.total / 20)}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page >= Math.ceil(casesData.total / 20)}
                  >
                    Selanjutnya
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
