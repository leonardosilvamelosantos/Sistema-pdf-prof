'use client';

import React, { useState } from 'react';
import { 
  Layout, 
  Typography, 
  Steps, 
  Row, 
  Col, 
  Card,
  Space,
  Divider
} from 'antd';
import { 
  UploadOutlined, 
  FormOutlined, 
  BookOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import FileUpload from '@/components/FileUpload';
import LessonPlanForm from '@/components/LessonPlanForm';
import LessonPlanList from '@/components/LessonPlanList';
import { UploadResponse, ExtractedPlan } from '@/types';

const { Content } = Layout;
const { Title, Paragraph } = Typography;
const { Step } = Steps;

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<UploadResponse | null>(null);
  const [extractedData, setExtractedData] = useState<ExtractedPlan | null>(null);
  const [refreshList, setRefreshList] = useState(0);

  const handleUploadSuccess = (data: UploadResponse) => {
    setUploadedFile(data);
    setCurrentStep(1);
  };

  const handleSaveSuccess = (id: number) => {
    setCurrentStep(2);
    setRefreshList(prev => prev + 1);
  };

  const handleExtractSuccess = (data: ExtractedPlan) => {
    setExtractedData(data);
    setCurrentStep(1);
  };

  const steps = [
    {
      title: 'Upload do Arquivo',
      description: 'Envie seu plano de aula em PDF ou Word',
      icon: <UploadOutlined />,
    },
    {
      title: 'Preencher Formulário',
      description: 'Complete os dados do plano de aula',
      icon: <FormOutlined />,
    },
    {
      title: 'Visualizar e Gerar PDF',
      description: 'Veja seus planos salvos e gere PDFs padronizados',
      icon: <BookOutlined />,
    },
  ];

  return (
    <Layout className="main-container">
      <Content>
        <div className="content-wrapper">
          {/* Header */}
          <div className="header-section">
            <Title level={1}>
              <FileTextOutlined /> Sistema de Planos de Aula
            </Title>
            <Paragraph style={{ fontSize: '16px', margin: 0 }}>
              Transforme seus planos de aula desorganizados em documentos padronizados e profissionais
            </Paragraph>
          </div>

          {/* Steps */}
          <Card className="steps-container">
            <Steps current={currentStep} size="small">
              {steps.map((step, index) => (
                <Step
                  key={index}
                  title={step.title}
                  description={step.description}
                  icon={step.icon}
                />
              ))}
            </Steps>
          </Card>

          {/* Content Sections */}
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={12}>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                {/* Upload Section */}
                <Card 
                  title={
                    <Space>
                      <UploadOutlined />
                      <span>1. Upload do Arquivo</span>
                    </Space>
                  }
                  className="section-card upload-section"
                >
                  <FileUpload 
                    onUploadSuccess={handleUploadSuccess}
                    onExtractSuccess={handleExtractSuccess}
                  />
                </Card>

                {/* Form Section */}
                <Card 
                  title={
                    <Space>
                      <FormOutlined />
                      <span>2. Formulário do Plano de Aula</span>
                    </Space>
                  }
                  className="section-card form-section"
                >
                  <LessonPlanForm 
                    uploadedFile={uploadedFile}
                    onSaveSuccess={handleSaveSuccess}
                    extractedData={extractedData}
                  />
                </Card>
              </Space>
            </Col>

            <Col xs={24} lg={12}>
              {/* List Section */}
              <Card 
                title={
                  <Space>
                    <BookOutlined />
                    <span>3. Planos de Aula Salvos</span>
                  </Space>
                }
                className="section-card list-section"
              >
                <LessonPlanList key={refreshList} />
              </Card>
            </Col>
          </Row>

          {/* Footer */}
          <Divider />
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <Paragraph type="secondary">
              Sistema desenvolvido para facilitar a organização e padronização de planos de aula
            </Paragraph>
          </div>
        </div>
      </Content>
    </Layout>
  );
}

