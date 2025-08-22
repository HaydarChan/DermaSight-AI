'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CaseList } from '@/components/case-list';
import { getCases } from '@/lib/api';

export default function HistoryPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data: casesData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['cases', page, searchQuery],
    queryFn: () => getCases(page, 12),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1); // Reset to first page when searching
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Terjadi kesalahan
          </h2>
          <p className="text-gray-600 mb-4">
            Gagal memuat riwayat diagnosis. Silakan coba lagi.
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
            Riwayat Diagnosis
          </h1>
          <p className="text-gray-600">
            Lihat semua diagnosis lesi kulit yang telah Anda lakukan sebelumnya.
          </p>
        </div>

        <CaseList
          cases={casesData?.cases || []}
          total={casesData?.total || 0}
          page={page}
          limit={12}
          isLoading={isLoading}
          onPageChange={handlePageChange}
          onSearch={handleSearch}
        />
      </div>
    </div>
  );
}
