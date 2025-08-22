'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter, 
  Calendar, 
  Eye,
  ChevronLeft,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { formatConfidence, formatDate, getStatusColor, getStatusText } from '@/lib/utils';
import type { Case } from '@/types';

interface CaseListProps {
  cases: Case[];
  total: number;
  page: number;
  limit: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
  onSearch?: (query: string) => void;
}

export function CaseList({
  cases,
  total,
  page,
  limit,
  isLoading = false,
  onPageChange,
  onSearch,
}: CaseListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const totalPages = Math.ceil(total / limit);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onPageChange(newPage);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Memuat riwayat diagnosis...</span>
      </div>
    );
  }

  if (cases.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Belum ada riwayat diagnosis
          </h3>
          <p className="text-gray-600 mb-4">
            Mulai dengan mengunggah foto lesi kulit untuk mendapatkan diagnosis AI.
          </p>
          <Link href="/">
            <Button>
              Mulai Diagnosis
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <form onSubmit={handleSearch} className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Cari berdasarkan diagnosis..."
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

      {/* Cases Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((caseItem) => (
          <Card key={caseItem.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg line-clamp-1">
                    {caseItem.diagnosis.label}
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className={getStatusColor(caseItem.status)}>
                      {getStatusText(caseItem.status)}
                    </Badge>
                    <span className="text-sm text-gray-500">
                      {formatConfidence(caseItem.diagnosis.confidence)}
                    </span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Image Preview */}
              <div className="relative">
                <img
                  src={caseItem.imageUrl}
                  alt="Lesi kulit"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
                  <Link href={`/history/${caseItem.id}`}>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="opacity-0 hover:opacity-100 transition-opacity"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Lihat Detail
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Case Info */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Tanggal:</span>
                  <span className="font-medium">{formatDate(caseItem.createdAt)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">ID Kasus:</span>
                  <span className="font-mono text-xs">{caseItem.id.slice(0, 8)}...</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Link href={`/history/${caseItem.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    Detail
                  </Button>
                </Link>
                <Button size="sm" className="flex-1">
                  Konsultasi
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Menampilkan {((page - 1) * limit) + 1} - {Math.min(page * limit, total)} dari {total} kasus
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
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
                return (
                  <Button
                    key={pageNum}
                    variant={pageNum === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageChange(pageNum)}
                    className="w-8 h-8 p-0"
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Selanjutnya
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
