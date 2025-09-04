import axios from 'axios';
import { LessonPlan, LessonPlanFormData, UploadResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Upload de arquivo
  uploadFile: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  // Criar plano de aula
  createLessonPlan: async (data: LessonPlanFormData): Promise<{ message: string; id: number }> => {
    const response = await api.post('/lesson-plans', data);
    return response.data;
  },

  // Listar planos de aula
  getLessonPlans: async (): Promise<LessonPlan[]> => {
    const response = await api.get('/lesson-plans');
    return response.data;
  },

  // Buscar plano de aula específico
  getLessonPlan: async (id: number): Promise<LessonPlan> => {
    const response = await api.get(`/lesson-plans/${id}`);
    return response.data;
  },

  // Gerar PDF
  generatePDF: async (id: number): Promise<{ message: string; filename: string; download_url: string }> => {
    const response = await api.post(`/lesson-plans/${id}/generate-pdf`);
    return response.data;
  },

  // Download de arquivo
  downloadFile: (filename: string): string => {
    return `${API_BASE_URL}/download/${filename}`;
  },

  // Preview de arquivo
  previewFile: (filename: string): string => {
    return `${API_BASE_URL}/preview/${filename}`;
  },

  // Testar conexão com a API
  testConnection: async (): Promise<{ message: string }> => {
    const response = await api.get('/');
    return response.data;
  },
};

export default apiService;

