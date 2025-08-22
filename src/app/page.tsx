'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ImageUploader } from '@/components/uploader';
import { DiagnosisResultCard } from '@/components/diagnosis-result';
import { AIChatDialog } from '@/components/ai-chat-dialog';
import { uploadImage } from '@/lib/api';
import type { DiagnosisResult } from '@/types';

export default function DiagnosisPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [showAIChat, setShowAIChat] = useState(false);

  const uploadMutation = useMutation({
    mutationFn: uploadImage,
    onSuccess: (data) => {
      setDiagnosisResult(data.diagnosis);
      toast.success('Diagnosis berhasil!', {
        description: `Lesi terdeteksi: ${data.diagnosis.label}`,
      });
    },
    onError: (error) => {
      toast.error('Gagal mengunggah gambar', {
        description: 'Silakan coba lagi atau hubungi support.',
      });
      console.error('Upload error:', error);
    },
  });

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setDiagnosisResult(null);
    
    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setDiagnosisResult(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const handleUpload = () => {
    if (!selectedImage) return;
    uploadMutation.mutate(selectedImage);
  };

  const handleChatWithAI = () => {
    setShowAIChat(true);
  };

  const handleBookConsultation = () => {
    toast.info('Fitur konsultasi akan segera tersedia', {
      description: 'Anda akan diarahkan ke halaman konsultasi.',
    });
  };

  const handleBookHospital = () => {
    toast.info('Fitur booking rumah sakit akan segera tersedia', {
      description: 'Anda akan diarahkan ke halaman booking.',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            DermaSight AI - Diagnosis Lesi Kulit
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Unggah foto lesi kulit Anda untuk mendapatkan diagnosis awal menggunakan teknologi AI. 
            Setelah diagnosis, Anda dapat chat dengan AI untuk informasi lebih lanjut atau konsultasi dengan dokter.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                1. Upload Foto Lesi Kulit
              </h2>
              <ImageUploader
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
                previewUrl={previewUrl}
                onRemoveImage={handleRemoveImage}
                isUploading={uploadMutation.isPending}
              />
            </div>

            {selectedImage && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Informasi File
                </h3>
                <div className="bg-white p-4 rounded-lg border space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Nama file:</span>
                    <span className="font-medium">{selectedImage.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Ukuran:</span>
                    <span className="font-medium">
                      {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tipe:</span>
                    <span className="font-medium">{selectedImage.type}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedImage && !diagnosisResult && (
              <button
                onClick={handleUpload}
                disabled={uploadMutation.isPending}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {uploadMutation.isPending ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Menganalisis...
                  </div>
                ) : (
                  '2. Mulai Diagnosis AI'
                )}
              </button>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">
              3. Hasil Diagnosis AI
            </h2>
            
            {uploadMutation.isPending && (
              <div className="bg-white p-8 rounded-lg border text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Menganalisis Gambar
                </h3>
                <p className="text-gray-600">
                  AI sedang menganalisis lesi kulit Anda. Mohon tunggu sebentar...
                </p>
              </div>
            )}

            {diagnosisResult && (
              <>
                <DiagnosisResultCard
                  diagnosis={diagnosisResult}
                  onBookConsultation={handleBookConsultation}
                  onBookHospital={handleBookHospital}
                />
                
                {/* Next Steps */}
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">
                    Langkah Selanjutnya
                  </h3>
                  <div className="space-y-3">
                    <button
                      onClick={handleChatWithAI}
                      className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      4. Chat dengan AI untuk Info Lebih Lanjut
                    </button>
                    
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-2">Atau langsung ke langkah berikutnya:</p>
                      <div className="grid gap-2 md:grid-cols-2">
                        <button
                          onClick={handleBookConsultation}
                          className="bg-white text-blue-600 py-2 px-4 rounded border border-blue-200 hover:bg-blue-50 transition-colors"
                        >
                          5. Konsultasi dengan Dokter
                        </button>
                        <button
                          onClick={handleBookHospital}
                          className="bg-white text-blue-600 py-2 px-4 rounded border border-blue-200 hover:bg-blue-50 transition-colors"
                        >
                          6. Booking Rumah Sakit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {!diagnosisResult && !uploadMutation.isPending && (
              <div className="bg-white p-8 rounded-lg border text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Belum ada hasil diagnosis
                </h3>
                <p className="text-gray-600">
                  Upload foto lesi kulit untuk mendapatkan diagnosis AI.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Flow Diagram */}
        <div className="mt-12 bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Alur Diagnosis DermaSight AI
          </h3>
          <div className="grid gap-4 md:grid-cols-6 text-center text-sm">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="font-bold text-blue-600">1</span>
              </div>
              <p className="font-medium">Upload Foto</p>
            </div>
            <div className="flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <span className="font-bold text-green-600">2</span>
              </div>
              <p className="font-medium">Diagnosis AI</p>
            </div>
            <div className="flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <span className="font-bold text-purple-600">3</span>
              </div>
              <p className="font-medium">Chat AI</p>
            </div>
            <div className="flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <span className="font-bold text-orange-600">4</span>
              </div>
              <p className="font-medium">Konsultasi Dokter</p>
            </div>
            <div className="flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <span className="font-bold text-red-600">5</span>
              </div>
              <p className="font-medium">Resep Obat</p>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-medium text-blue-900 mb-4">
            Tips untuk Hasil Terbaik
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-medium text-blue-800">Persiapan Foto</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Pastikan area lesi terlihat jelas</li>
                <li>• Gunakan pencahayaan yang baik</li>
                <li>• Hindari bayangan yang mengganggu</li>
                <li>• Foto dari jarak yang tepat (10-15 cm)</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-blue-800">Yang Perlu Diperhatikan</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Hasil diagnosis bersifat prediktif</li>
                <li>• Konsultasi dokter tetap diperlukan</li>
                <li>• Jangan abaikan gejala yang memburuk</li>
                <li>• Simpan riwayat diagnosis untuk referensi</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* AI Chat Dialog */}
      {showAIChat && diagnosisResult && (
        <AIChatDialog
          diagnosis={diagnosisResult}
          isOpen={showAIChat}
          onClose={() => setShowAIChat(false)}
        />
      )}
    </div>
  );
}
