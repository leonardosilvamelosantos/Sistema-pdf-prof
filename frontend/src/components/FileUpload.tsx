'use client';

import React, { useState } from 'react';
import { Upload, Button, message, Card, Typography, Space, Spin } from 'antd';
import { InboxOutlined, FileTextOutlined, UploadOutlined, RobotOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { apiService } from '@/services/api';
import { UploadResponse, ExtractedPlan } from '@/types';
import { extractLessonPlanInfo } from '@/services/textExtractor';
import ExtractionModal from './ExtractionModal';

const { Dragger } = Upload;
const { Title, Paragraph, Text } = Typography;

interface FileUploadProps {
  onUploadSuccess: (data: UploadResponse) => void;
  onExtractSuccess?: (data: ExtractedPlan) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUploadSuccess, onExtractSuccess }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<UploadResponse | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [extractionModalVisible, setExtractionModalVisible] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedPlan | null>(null);

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    accept: '.pdf,.docx,.doc',
    beforeUpload: async (file) => {
      const isValidType = file.type === 'application/pdf' || 
                         file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
                         file.type === 'application/msword';
      
      if (!isValidType) {
        message.error('Você só pode enviar arquivos PDF ou Word!');
        return false;
      }

      const isLt16M = file.size / 1024 / 1024 < 16;
      if (!isLt16M) {
        message.error('O arquivo deve ter menos de 16MB!');
        return false;
      }

      setUploading(true);
      
      try {
        const response = await apiService.uploadFile(file);
        setUploadedFile(response);
        onUploadSuccess(response);
        message.success('Arquivo enviado com sucesso!');
      } catch (error: any) {
        console.error('Erro no upload:', error);
        message.error(error.response?.data?.error || 'Erro ao enviar arquivo');
      } finally {
        setUploading(false);
      }

      return false; // Prevent default upload behavior
    },
    showUploadList: false,
  };

  const handleNewUpload = () => {
    setUploadedFile(null);
    setExtractedData(null);
    setExtractionModalVisible(false);
  };

  const handleExtractInfo = async () => {
    if (!uploadedFile?.extracted_text) {
      message.error('Nenhum texto extraído disponível para análise');
      return;
    }

    setExtracting(true);
    
    try {
      // Log do texto extraído para debug
      console.log('📄 Texto extraído do documento:', uploadedFile.extracted_text);
      
      // Extrair informações usando o parser
      const extracted = extractLessonPlanInfo(uploadedFile.extracted_text);
      
      // Log do resultado para debug
      console.log('🤖 Dados extraídos:', extracted);
      
      setExtractedData(extracted);
      setExtractionModalVisible(true);
      message.success('Informações extraídas com sucesso!');
    } catch (error) {
      console.error('Erro ao extrair informações:', error);
      message.error('Erro ao extrair informações do documento');
    } finally {
      setExtracting(false);
    }
  };

  const handleAcceptExtraction = (data: ExtractedPlan) => {
    setExtractionModalVisible(false);
    if (onExtractSuccess) {
      onExtractSuccess(data);
    }
    message.success('Informações aplicadas ao formulário!');
  };

  const handleCancelExtraction = () => {
    setExtractionModalVisible(false);
  };



  return (
    <>
      {uploadedFile ? (
        <Card>
          <Space direction="vertical" style={{ width: '100%' }}>
            <div style={{ textAlign: 'center' }}>
              <FileTextOutlined style={{ fontSize: '48px', color: '#52c41a' }} />
              <Title level={4} style={{ marginTop: '16px' }}>
                Arquivo Enviado com Sucesso!
              </Title>
            </div>
            
            <div>
              <Text strong>Arquivo Original:</Text>
              <br />
              <Text>{uploadedFile.original_filename}</Text>
            </div>

            {uploadedFile.extracted_text && (
              <div>
                <Text strong>Texto Extraído (prévia):</Text>
                <Paragraph 
                  ellipsis={{ rows: 4, expandable: true, symbol: 'Ver mais' }}
                  style={{ 
                    backgroundColor: '#f5f5f5', 
                    padding: '12px', 
                    borderRadius: '6px',
                    marginTop: '8px'
                  }}
                >
                  {uploadedFile.extracted_text}
                </Paragraph>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <Space>
                <Button 
                  type="primary"
                  onClick={handleExtractInfo}
                  loading={extracting}
                  icon={<RobotOutlined />}
                >
                  Extrair do Documento
                </Button>
                <Button 
                  type="default" 
                  onClick={handleNewUpload}
                  icon={<UploadOutlined />}
                >
                  Enviar Outro Arquivo
                </Button>
              </Space>
            </div>
          </Space>
        </Card>
      ) : (
        <Card>
          <Spin spinning={uploading} tip="Enviando arquivo...">
            <Dragger {...uploadProps} style={{ padding: '20px' }}>
              <p className="ant-upload-drag-icon">
                <InboxOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
              </p>
              <div className="ant-upload-text">
                <Title level={4}>Clique ou arraste um arquivo para esta área</Title>
              </div>
              <p className="ant-upload-hint">
                Suporte para arquivos PDF, Word (.docx) ou Word (.doc).
                <br />
                Tamanho máximo: 16MB
              </p>
            </Dragger>
          </Spin>
        </Card>
      )}

      <ExtractionModal
        visible={extractionModalVisible}
        extractedData={extractedData || {
          title: '',
          subject: '',
          grade: '',
          duration: '',
          objectives: '',
          content: '',
          activities: '',
          resources: '',
          evaluation: '',
          observations: '',
          confidence: {
            title: 0,
            subject: 0,
            grade: 0,
            duration: 0,
            objectives: 0,
            content: 0,
            activities: 0,
            resources: 0,
            evaluation: 0,
            observations: 0
          }
        }}
        onAccept={handleAcceptExtraction}
        onCancel={handleCancelExtraction}
      />
    </>
  );
};

export default FileUpload;

