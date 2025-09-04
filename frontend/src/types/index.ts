export interface LessonPlan {
  id?: number;
  title: string;
  subject: string;
  grade: string;
  duration: string;
  objectives: string;
  content: string;
  activities: string;
  resources: string;
  evaluation: string;
  observations?: string;
  original_filename?: string;
  extracted_text?: string;
  created_at?: string;
}

export interface UploadResponse {
  message: string;
  filename: string;
  original_filename: string;
  extracted_text: string;
  file_path: string;
}

export interface ApiResponse<T = any> {
  message?: string;
  error?: string;
  data?: T;
}

export interface LessonPlanFormData {
  title: string;
  subject: string;
  grade: string;
  duration: string;
  objectives: string;
  content: string;
  activities: string;
  resources: string;
  evaluation: string;
  observations?: string;
  original_filename?: string;
  extracted_text?: string;
}

export interface ExtractedPlan {
  title: string;
  subject: string;
  grade: string;
  duration: string;
  objectives: string;
  content: string;
  activities: string;
  resources: string;
  evaluation: string;
  observations?: string;
  confidence: {
    title: number;
    subject: number;
    grade: number;
    duration: number;
    objectives: number;
    content: number;
    activities: number;
    resources: number;
    evaluation: number;
    observations?: number;
  };
}

