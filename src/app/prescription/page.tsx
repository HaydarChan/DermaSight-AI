'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Pill, User, Calendar, Clock, Download, Printer } from 'lucide-react';

export default function PrescriptionPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Resep Obat dari Dokter
          </h1>
          <p className="text-gray-600">
            Lihat dan kelola resep obat dari dokter spesialis kulit.
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Pill className="w-5 h-5 text-blue-600" />
                  <span>Resep - Dermatitis Atopik</span>
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Case ID: CASE-001 | Dr. Sarah Johnson
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Printer className="w-4 h-4 mr-1" />
                  Print
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Medications */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Obat-obatan</h3>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900">Betamethasone 0.1% Cream</h4>
                    <Badge variant="outline" className="text-xs mt-1">Topical</Badge>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span><strong>Dosis:</strong> Oleskan 2x sehari pada area yang terkena</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span><strong>Durasi:</strong> 7 hari</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <span className="w-4 h-4"></span>
                        <span><strong>Cara Pakai:</strong> Gunakan setelah mandi, hindari area mata dan mulut</span>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900">Cetirizine 10mg</h4>
                    <Badge variant="outline" className="text-xs mt-1">Oral</Badge>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span><strong>Dosis:</strong> 1 tablet per hari</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span><strong>Durasi:</strong> 7 hari</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <span className="w-4 h-4"></span>
                        <span><strong>Cara Pakai:</strong> Minum setelah makan</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Instruksi Khusus</h3>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <ul className="space-y-2 text-blue-800">
                    <li>• Hindari mandi dengan air panas</li>
                    <li>• Gunakan sabun yang lembut</li>
                    <li>• Jangan menggaruk area yang gatal</li>
                    <li>• Kontrol kembali dalam 1 minggu</li>
                  </ul>
                </div>
              </div>

              {/* Consultation Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Konsultasi</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span><strong>Dokter:</strong> Dr. Sarah Johnson</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-4 h-4"></span>
                      <span><strong>Spesialisasi:</strong> Dermatologi</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span><strong>Tanggal:</strong> 15 Januari 2024</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span><strong>Kontrol:</strong> 22 Januari 2024</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
