'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Send, 
  Bot, 
  User, 
  X,
  MessageCircle,
  BookOpen,
  Stethoscope
} from 'lucide-react';
import type { DiagnosisResult } from '@/types';

interface AIChatDialogProps {
  diagnosis: DiagnosisResult;
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export function AIChatDialog({ diagnosis, isOpen, onClose }: AIChatDialogProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: `Halo! Saya AI asisten DermaSight. Saya melihat Anda telah mendiagnosis "${diagnosis.label}" dengan tingkat kepercayaan ${(diagnosis.confidence * 100).toFixed(1)}%. 

Saya siap membantu Anda memahami lebih lanjut tentang kondisi ini. Apa yang ingin Anda ketahui?`,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue, diagnosis);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const generateAIResponse = (userInput: string, diagnosis: DiagnosisResult): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('gejala') || input.includes('tanda')) {
      return `Gejala umum dari ${diagnosis.label}:\n\n${diagnosis.education.symptoms.map(s => `• ${s}`).join('\n')}\n\nApakah Anda mengalami gejala-gejala tersebut?`;
    }
    
    if (input.includes('pengobatan') || input.includes('obat') || input.includes('terapi')) {
      return `Pengobatan yang disarankan untuk ${diagnosis.label}:\n\n${diagnosis.education.treatment.map(t => `• ${t}`).join('\n')}\n\nNamun, pengobatan yang tepat harus ditentukan oleh dokter berdasarkan kondisi Anda.`;
    }
    
    if (input.includes('pencegahan') || input.includes('hindari')) {
      return `Langkah pencegahan untuk ${diagnosis.label}:\n\n${diagnosis.education.prevention.map(p => `• ${p}`).join('\n')}\n\nMencegah selalu lebih baik daripada mengobati!`;
    }
    
    if (input.includes('dokter') || input.includes('konsultasi')) {
      return `Ya, sangat disarankan untuk berkonsultasi dengan dokter spesialis kulit untuk diagnosis yang lebih akurat dan pengobatan yang tepat. Diagnosis AI ini hanya bersifat prediktif dan tidak menggantikan pemeriksaan dokter.`;
    }
    
    if (input.includes('serius') || input.includes('berbahaya')) {
      return `Setiap kondisi kulit memiliki tingkat keparahan yang berbeda. Untuk ${diagnosis.label}, penting untuk:\n\n• Memantau perubahan gejala\n• Menghindari faktor pemicu\n• Segera konsultasi ke dokter jika gejala memburuk\n• Jangan menggaruk atau mengiritasi area yang terkena`;
    }
    
    return `Terima kasih atas pertanyaannya tentang ${diagnosis.label}. Saya dapat membantu Anda dengan informasi tentang:\n\n• Gejala dan tanda-tanda\n• Pengobatan yang disarankan\n• Langkah pencegahan\n• Kapan harus ke dokter\n\nSilakan tanyakan hal spesifik yang ingin Anda ketahui!`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl h-[600px] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Bot className="w-5 h-5 text-blue-600" />
            <span>Chat dengan AI - {diagnosis.label}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 flex flex-col">
          {/* Chat Messages */}
          <ScrollArea className="flex-1 p-4 border rounded-lg mb-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.type === 'ai' && (
                        <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-4 h-4" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Actions */}
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Pertanyaan cepat:</p>
            <div className="flex flex-wrap gap-2">
              {[
                'Apa gejala-gejalanya?',
                'Bagaimana pengobatannya?',
                'Kapan harus ke dokter?',
                'Apakah berbahaya?'
              ].map((question) => (
                <Button
                  key={question}
                  variant="outline"
                  size="sm"
                  onClick={() => setInputValue(question)}
                  className="text-xs"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="flex space-x-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Tanyakan tentang kondisi kulit Anda..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              size="sm"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-xs text-gray-500">
            AI asisten untuk informasi edukasi. Tidak menggantikan saran medis.
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4 mr-1" />
              Tutup
            </Button>
            <Button size="sm">
              <Stethoscope className="w-4 h-4 mr-1" />
              Konsultasi Dokter
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
