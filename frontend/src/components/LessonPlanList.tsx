'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  List, 
  Button, 
  Typography, 
  Space, 
  Tag, 
  message,
  Modal,
  Descriptions,
  Empty,
  Spin
} from 'antd';
import { 
  EyeOutlined, 
  FilePdfOutlined, 
  BookOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  UserOutlined
} from '@ant-design/icons';
import { apiService } from '@/services/api';
import { LessonPlan } from '@/types';

const { Title, Text, Paragraph } = Typography;

const LessonPlanList: React.FC = () => {
  const [lessonPlans, setLessonPlans] = useState<LessonPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<LessonPlan | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState<number | null>(null);

  useEffect(() => {
    loadLessonPlans();
  }, []);

  const loadLessonPlans = async () => {
    try {
      const plans = await apiService.getLessonPlans();
      setLessonPlans(plans);
    } catch (error: any) {
      console.error('Erro ao carregar planos:', error);
      message.error('Erro ao carregar planos de aula');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (planId: number) => {
    try {
      const plan = await apiService.getLessonPlan(planId);
      setSelectedPlan(plan);
      setModalVisible(true);
    } catch (error: any) {
      console.error('Erro ao carregar detalhes:', error);
      message.error('Erro ao carregar detalhes do plano');
    }
  };

  const handleGeneratePdf = async (planId: number) => {
    setGeneratingPdf(planId);
    
    try {
      const response = await apiService.generatePDF(planId);
      message.success('PDF gerado com sucesso!');
      
      // Abrir o PDF em uma nova aba
      const downloadUrl = apiService.downloadFile(response.filename);
      window.open(downloadUrl, '_blank');
    } catch (error: any) {
      console.error('Erro ao gerar PDF:', error);
      message.error('Erro ao gerar PDF');
    } finally {
      setGeneratingPdf(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <Spin size="large" />
          <div style={{ marginTop: '16px' }}>
            <Text>Carregando planos de aula...</Text>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <Title level={3} style={{ marginBottom: '24px' }}>
          <BookOutlined /> Meus Planos de Aula
        </Title>

        {lessonPlans.length === 0 ? (
          <Empty 
            description="Nenhum plano de aula encontrado"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <List
            itemLayout="vertical"
            size="large"
            dataSource={lessonPlans}
            renderItem={(plan) => (
              <List.Item
                key={plan.id}
                actions={[
                  <Button 
                    key="view"
                    type="link" 
                    icon={<EyeOutlined />}
                    onClick={() => handleViewDetails(plan.id!)}
                  >
                    Ver Detalhes
                  </Button>,
                  <Button 
                    key="pdf"
                    type="link" 
                    icon={<FilePdfOutlined />}
                    loading={generatingPdf === plan.id}
                    onClick={() => handleGeneratePdf(plan.id!)}
                  >
                    Gerar PDF
                  </Button>
                ]}
              >
                <List.Item.Meta
                  title={
                    <Space direction="vertical" size="small" style={{ width: '100%' }}>
                      <Text 
                        strong 
                        style={{ 
                          fontSize: '16px',
                          whiteSpace: 'normal',
                          wordBreak: 'break-word',
                          lineHeight: '1.4',
                          display: 'block'
                        }}
                      >
                        {plan.title}
                      </Text>
                      <Space wrap>
                        <Tag color="blue">{plan.subject}</Tag>
                        <Tag color="green">{plan.grade}</Tag>
                      </Space>
                    </Space>
                  }
                  description={
                    <Space direction="vertical" size="small">
                      <Space>
                        <ClockCircleOutlined />
                        <Text type="secondary">Duração: {plan.duration}</Text>
                      </Space>
                      {plan.created_at && (
                        <Space>
                          <CalendarOutlined />
                          <Text type="secondary">
                            Criado em: {formatDate(plan.created_at)}
                          </Text>
                        </Space>
                      )}
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Card>

      <Modal
        title={
          <Space>
            <BookOutlined />
            <span>Detalhes do Plano de Aula</span>
          </Space>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            Fechar
          </Button>,
          <Button 
            key="pdf" 
            type="primary" 
            icon={<FilePdfOutlined />}
            loading={generatingPdf === selectedPlan?.id}
            onClick={() => selectedPlan && handleGeneratePdf(selectedPlan.id!)}
          >
            Gerar PDF
          </Button>
        ]}
        width={800}
      >
        {selectedPlan && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Título">
              <Text style={{ 
                whiteSpace: 'normal',
                wordBreak: 'break-word',
                lineHeight: '1.4'
              }}>
                {selectedPlan.title}
              </Text>
            </Descriptions.Item>
            <Descriptions.Item label="Disciplina">
              <Tag color="blue">{selectedPlan.subject}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Série/Ano">
              <Tag color="green">{selectedPlan.grade}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Duração">
              {selectedPlan.duration}
            </Descriptions.Item>
            <Descriptions.Item label="Objetivos">
              <Paragraph>{selectedPlan.objectives}</Paragraph>
            </Descriptions.Item>
            <Descriptions.Item label="Conteúdo">
              <Paragraph>{selectedPlan.content}</Paragraph>
            </Descriptions.Item>
            <Descriptions.Item label="Atividades">
              <Paragraph>{selectedPlan.activities}</Paragraph>
            </Descriptions.Item>
            <Descriptions.Item label="Recursos">
              <Paragraph>{selectedPlan.resources}</Paragraph>
            </Descriptions.Item>
            <Descriptions.Item label="Avaliação">
              <Paragraph>{selectedPlan.evaluation}</Paragraph>
            </Descriptions.Item>
            {selectedPlan.observations && (
              <Descriptions.Item label="Observações">
                <Paragraph>{selectedPlan.observations}</Paragraph>
              </Descriptions.Item>
            )}
            {selectedPlan.original_filename && (
              <Descriptions.Item label="Arquivo Original">
                {selectedPlan.original_filename}
              </Descriptions.Item>
            )}
            {selectedPlan.created_at && (
              <Descriptions.Item label="Data de Criação">
                {formatDate(selectedPlan.created_at)}
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Modal>
    </>
  );
};

export default LessonPlanList;

