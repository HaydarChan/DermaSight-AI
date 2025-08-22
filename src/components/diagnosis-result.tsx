'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  AlertTriangle, 
  Info, 
  Stethoscope, 
  Shield, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Calendar,
  Pill
} from 'lucide-react';
import { formatConfidence, getStatusColor, getStatusText } from '@/lib/utils';
import type { DiagnosisResult } from '@/types';

interface DiagnosisResultCardProps {
  diagnosis: DiagnosisResult;
  onBookConsultation?: () => void;
  onBookHospital?: () => void;
}

export function DiagnosisResultCard({
  diagnosis,
  onBookConsultation,
  onBookHospital,
}: DiagnosisResultCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceLevel = (confidence: number) => {
    if (confidence >= 0.8) return 'Tinggi';
    if (confidence >= 0.6) return 'Sedang';
    return 'Rendah';
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-xl">{diagnosis.label}</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className={getStatusColor('completed')}>
                {getStatusText('completed')}
              </Badge>
              <span className="text-sm text-gray-500">
                {new Date(diagnosis.createdAt).toLocaleDateString('id-ID')}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
            aria-label={showDetails ? 'Hide details' : 'Show details'}
          >
            {showDetails ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Confidence Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Tingkat Kepercayaan</h3>
            <span className={`font-semibold ${getConfidenceColor(diagnosis.confidence)}`}>
              {formatConfidence(diagnosis.confidence)}
            </span>
          </div>
          <Progress value={diagnosis.confidence * 100} className="h-2" />
          <p className="text-sm text-gray-600">
            Tingkat kepercayaan: <span className="font-medium">{getConfidenceLevel(diagnosis.confidence)}</span>
          </p>
        </div>

        {/* Heatmap */}
        <div className="space-y-3">
          <h3 className="font-medium">Area yang Terdeteksi</h3>
          <div className="relative">
            <img
              src={diagnosis.heatmapUrl}
              alt="Heatmap deteksi"
              className="w-full h-48 object-cover rounded-lg border"
            />
            <Button
              variant="outline"
              size="sm"
              className="absolute top-2 right-2"
              onClick={() => window.open(diagnosis.heatmapUrl, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              Lihat Detail
            </Button>
          </div>
        </div>

        {/* Education Tabs */}
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Deskripsi</TabsTrigger>
            <TabsTrigger value="symptoms">Gejala</TabsTrigger>
            <TabsTrigger value="treatment">Pengobatan</TabsTrigger>
            <TabsTrigger value="prevention">Pencegahan</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="space-y-3">
            <div className="flex items-start space-x-2">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-gray-900">{diagnosis.education.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{diagnosis.education.description}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="symptoms" className="space-y-3">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-gray-900">Gejala yang Perlu Diperhatikan</h4>
                <ul className="text-sm text-gray-600 mt-2 space-y-1">
                  {diagnosis.education.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="treatment" className="space-y-3">
            <div className="flex items-start space-x-2">
              <Stethoscope className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-gray-900">Pengobatan yang Disarankan</h4>
                <ul className="text-sm text-gray-600 mt-2 space-y-1">
                  {diagnosis.education.treatment.map((treatment, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                      <span>{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="prevention" className="space-y-3">
            <div className="flex items-start space-x-2">
              <Shield className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-gray-900">Langkah Pencegahan</h4>
                <ul className="text-sm text-gray-600 mt-2 space-y-1">
                  {diagnosis.education.prevention.map((prevention, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                      <span>{prevention}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          <Button
            onClick={onBookConsultation}
            className="flex-1"
            variant="outline"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Konsultasi Dokter
          </Button>
          <Button
            onClick={onBookHospital}
            className="flex-1"
            variant="outline"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Booking Rumah Sakit
          </Button>
          <Button
            onClick={() => window.location.href = '/prescription'}
            className="flex-1"
          >
            <Pill className="w-4 h-4 mr-2" />
            Lihat Resep
          </Button>
        </div>

        {/* Disclaimer */}
        <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
          <strong>Disclaimer:</strong> Hasil diagnosis ini hanya bersifat prediktif dan tidak menggantikan konsultasi dengan dokter. 
          Untuk diagnosis yang akurat, silakan berkonsultasi dengan dokter spesialis kulit.
        </div>
      </CardContent>
    </Card>
  );
}
