'use client';

import React, { useState, useEffect } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  Row, 
  Col, 
  message, 
  Space,
  Typography,
  Divider
} from 'antd';
import { SaveOutlined, FileTextOutlined, FilePdfOutlined } from '@ant-design/icons';
import { apiService } from '@/services/api';
import { LessonPlanFormData, UploadResponse, ExtractedPlan } from '@/types';

const { TextArea } = Input;
const { Title } = Typography;

interface LessonPlanFormProps {
  uploadedFile?: UploadResponse | null;
  onSaveSuccess?: (id: number) => void;
  extractedData?: ExtractedPlan | null;
}

const LessonPlanForm: React.FC<LessonPlanFormProps> = ({ 
  uploadedFile, 
  onSaveSuccess,
  extractedData
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [savedPlanId, setSavedPlanId] = useState<number | null>(null);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  // Preencher campos com texto extraído quando disponível
  useEffect(() => {
    if (uploadedFile?.extracted_text) {
      form.setFieldsValue({
        original_filename: uploadedFile.original_filename,
        extracted_text: uploadedFile.extracted_text,
      });
    }
  }, [uploadedFile, form]);

  // Preencher campos com dados extraídos automaticamente
  useEffect(() => {
    if (extractedData) {
      form.setFieldsValue({
        title: extractedData.title,
        subject: extractedData.subject,
        grade: extractedData.grade,
        duration: extractedData.duration,
        objectives: extractedData.objectives,
        content: extractedData.content,
        activities: extractedData.activities,
        resources: extractedData.resources,
        evaluation: extractedData.evaluation,
        observations: extractedData.observations,
      });
    }
  }, [extractedData, form]);

  const onFinish = async (values: LessonPlanFormData) => {
    setLoading(true);
    
    try {
      const formData = {
        ...values,
        original_filename: uploadedFile?.original_filename || '',
        extracted_text: uploadedFile?.extracted_text || '',
      };

      const response = await apiService.createLessonPlan(formData);
      setSavedPlanId(response.id);
      message.success('Plano de aula salvo com sucesso!');
      
      if (onSaveSuccess) {
        onSaveSuccess(response.id);
      }
    } catch (error: any) {
      console.error('Erro ao salvar:', error);
      message.error(error.response?.data?.error || 'Erro ao salvar plano de aula');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePdf = async () => {
    if (!savedPlanId) {
      message.warning('Salve o plano de aula primeiro!');
      return;
    }

    setGeneratingPdf(true);
    
    try {
      const response = await apiService.generatePDF(savedPlanId);
      message.success('PDF gerado com sucesso!');
      
      // Abrir o PDF em uma nova aba
      const downloadUrl = apiService.downloadFile(response.filename);
      window.open(downloadUrl, '_blank');
    } catch (error: any) {
      console.error('Erro ao gerar PDF:', error);
      message.error(error.response?.data?.error || 'Erro ao gerar PDF');
    } finally {
      setGeneratingPdf(false);
    }
  };

  return (
    <Card>
      <Title level={3} style={{ textAlign: 'center', marginBottom: '24px' }}>
        <FileTextOutlined /> Formulário do Plano de Aula
      </Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
        size="large"
      >
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Título da Aula"
              name="title"
              rules={[{ required: true, message: 'Por favor, insira o título da aula!' }]}
            >
              <Input placeholder="Ex: Introdução à Matemática" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Disciplina"
              name="subject"
              rules={[{ required: true, message: 'Por favor, insira a disciplina!' }]}
            >
              <Input placeholder="Ex: Matemática, Português, História..." />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Série/Ano"
              name="grade"
              rules={[{ required: true, message: 'Por favor, insira a série/ano!' }]}
            >
              <Input placeholder="Ex: 5º Ano, 1º Ensino Médio, 3º Ano..." />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Duração"
              name="duration"
              rules={[{ required: true, message: 'Por favor, insira a duração!' }]}
            >
              <Input placeholder="Ex: 50 minutos, 1 hora, 1h30min..." />
            </Form.Item>
          </Col>
        </Row>

        <Divider />

        <Form.Item
          label="Objetivos"
          name="objectives"
          rules={[{ required: true, message: 'Por favor, insira os objetivos!' }]}
        >
          <TextArea 
            rows={4} 
            placeholder="Descreva os objetivos da aula..."
          />
        </Form.Item>

        <Form.Item
          label="Conteúdo"
          name="content"
          rules={[{ required: true, message: 'Por favor, insira o conteúdo!' }]}
        >
          <TextArea 
            rows={4} 
            placeholder="Descreva o conteúdo que será abordado..."
          />
        </Form.Item>

        <Form.Item
          label="Atividades"
          name="activities"
          rules={[{ required: true, message: 'Por favor, insira as atividades!' }]}
        >
          <TextArea 
            rows={4} 
            placeholder="Descreva as atividades que serão realizadas..."
          />
        </Form.Item>

        <Form.Item
          label="Recursos"
          name="resources"
          rules={[{ required: true, message: 'Por favor, insira os recursos!' }]}
        >
          <TextArea 
            rows={3} 
            placeholder="Liste os recursos necessários (materiais, equipamentos, etc.)..."
          />
        </Form.Item>

        <Form.Item
          label="Avaliação"
          name="evaluation"
          rules={[{ required: true, message: 'Por favor, insira a forma de avaliação!' }]}
        >
          <TextArea 
            rows={3} 
            placeholder="Descreva como será feita a avaliação..."
          />
        </Form.Item>

        <Form.Item
          label="Observações (Opcional)"
          name="observations"
        >
          <TextArea 
            rows={3} 
            placeholder="Observações adicionais..."
          />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginTop: '32px' }}>
          <Space size="large">
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              icon={<SaveOutlined />}
              size="large"
            >
              Salvar Plano de Aula
            </Button>
            
            {savedPlanId && (
              <Button 
                type="default"
                onClick={handleGeneratePdf}
                loading={generatingPdf}
                icon={<FilePdfOutlined />}
                size="large"
              >
                Gerar PDF
              </Button>
            )}
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default LessonPlanForm;

