'use client';

import React, { useState } from 'react';
import {
  Modal,
  Form,
  Input,
  Button,
  Row,
  Col,
  Typography,
  Progress,
  Space,
  Card,
  Divider,
  message
} from 'antd';
import {
  CheckCircleOutlined,
  EditOutlined,
  SaveOutlined,
  CloseOutlined
} from '@ant-design/icons';
import { ExtractedPlan } from '@/types';

const { TextArea } = Input;
const { Title, Text } = Typography;

interface ExtractionModalProps {
  visible: boolean;
  extractedData: ExtractedPlan;
  onAccept: (data: ExtractedPlan) => void;
  onCancel: () => void;
}

const ExtractionModal: React.FC<ExtractionModalProps> = ({
  visible,
  extractedData,
  onAccept,
  onCancel
}) => {
  const [form] = Form.useForm();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Inicializar formulário com dados extraídos
  React.useEffect(() => {
    if (visible && extractedData) {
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
        observations: extractedData.observations
      });
    }
  }, [visible, extractedData, form]);

  const handleAccept = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();
      
      const updatedData: ExtractedPlan = {
        ...extractedData,
        ...values
      };
      
      onAccept(updatedData);
      message.success('Dados aplicados ao formulário com sucesso!');
    } catch (error) {
      console.error('Erro ao validar formulário:', error);
    } finally {
      setLoading(false);
    }
  };

  const getConfidenceColor = (confidence: number): string => {
    if (confidence >= 0.7) return '#52c41a'; // Verde
    if (confidence >= 0.4) return '#faad14'; // Amarelo
    return '#ff4d4f'; // Vermelho
  };

  const getConfidenceText = (confidence: number): string => {
    if (confidence >= 0.7) return 'Alta';
    if (confidence >= 0.4) return 'Média';
    return 'Baixa';
  };

  const renderFieldWithConfidence = (
    label: string,
    fieldName: keyof ExtractedPlan,
    isTextArea: boolean = false,
    rows: number = 3
  ) => {
    const confidence = extractedData.confidence[fieldName];
    const hasContent = extractedData[fieldName] && extractedData[fieldName].trim().length > 0;
    
    return (
      <Form.Item
        label={
          <Space>
            <span>{label}</span>
            {hasContent && (
              <Space size="small">
                <Progress
                  type="circle"
                  size={20}
                  percent={Math.round(confidence * 100)}
                  strokeColor={getConfidenceColor(confidence)}
                  format={() => ''}
                />
                <Text
                  style={{
                    fontSize: '12px',
                    color: getConfidenceColor(confidence)
                  }}
                >
                  {getConfidenceText(confidence)}
                </Text>
              </Space>
            )}
          </Space>
        }
        name={fieldName}
        style={{ marginBottom: '16px' }}
      >
        {isTextArea ? (
          <TextArea
            rows={rows}
            placeholder={`Digite ${label.toLowerCase()}...`}
            disabled={!editing}
          />
        ) : (
          <Input
            placeholder={`Digite ${label.toLowerCase()}...`}
            disabled={!editing}
          />
        )}
      </Form.Item>
    );
  };

  return (
          <Modal
        title={
          <Space>
            <CheckCircleOutlined style={{ color: '#52c41a' }} />
            <span>Informações Extraídas do Documento</span>
          </Space>
        }
        open={visible}
        onCancel={onCancel}
        width={800}
        footer={null}
        destroyOnHidden
      >
      <div style={{ marginBottom: '16px' }}>
        <Text type="secondary">
          Revise as informações extraídas automaticamente do documento. 
          Você pode editar os campos antes de aplicá-los ao formulário.
        </Text>
      </div>

      <Card size="small" style={{ marginBottom: '16px' }}>
        <Row gutter={16}>
          <Col span={12}>
            <Text strong>Resumo da Extração:</Text>
          </Col>
          <Col span={12} style={{ textAlign: 'right' }}>
            <Space>
              <Button
                type={editing ? 'default' : 'primary'}
                icon={editing ? <CloseOutlined /> : <EditOutlined />}
                onClick={() => setEditing(!editing)}
                size="small"
              >
                {editing ? 'Cancelar Edição' : 'Editar Campos'}
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Form
        form={form}
        layout="vertical"
        size="small"
      >
        <Row gutter={16}>
          <Col xs={24} md={12}>
            {renderFieldWithConfidence('Título da Aula', 'title')}
          </Col>
          <Col xs={24} md={12}>
            {renderFieldWithConfidence('Disciplina', 'subject')}
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            {renderFieldWithConfidence('Série/Ano', 'grade')}
          </Col>
          <Col xs={24} md={12}>
            {renderFieldWithConfidence('Duração', 'duration')}
          </Col>
        </Row>

        <Divider />

        {renderFieldWithConfidence('Objetivos', 'objectives', true, 4)}
        {renderFieldWithConfidence('Conteúdo', 'content', true, 4)}
        {renderFieldWithConfidence('Atividades', 'activities', true, 4)}
        {renderFieldWithConfidence('Recursos', 'resources', true, 3)}
        {renderFieldWithConfidence('Avaliação', 'evaluation', true, 3)}
        {renderFieldWithConfidence('Observações', 'observations', true, 3)}
      </Form>

      <Divider />

      <div style={{ textAlign: 'right' }}>
        <Space>
          <Button onClick={onCancel}>
            Cancelar
          </Button>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={handleAccept}
            loading={loading}
          >
            Aplicar ao Formulário
          </Button>
        </Space>
      </div>
    </Modal>
  );
};

export default ExtractionModal;
