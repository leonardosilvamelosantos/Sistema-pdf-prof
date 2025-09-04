"""
Configurações do Sistema PDF Profissional
"""
import os
from pathlib import Path

# Diretório base do projeto
BASE_DIR = Path(__file__).parent.parent

# Configurações do Flask
class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    DEBUG = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    
    # Configurações de upload
    UPLOAD_FOLDER = BASE_DIR / 'backend' / 'uploads'
    GENERATED_FOLDER = BASE_DIR / 'backend' / 'generated'
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    ALLOWED_EXTENSIONS = {'pdf', 'docx', 'doc'}
    
    # Configurações do banco de dados
    DATABASE_URL = os.environ.get('DATABASE_URL') or 'sqlite:///lesson_plans.db'
    
    # Configurações de CORS
    CORS_ORIGINS = os.environ.get('CORS_ORIGINS', 'http://localhost:3000').split(',')
    
    # Configurações de PDF
    PDF_PAGE_SIZE = 'A4'
    PDF_MARGIN = 1.0  # inches
    
    @staticmethod
    def init_app(app):
        """Inicializar configurações da aplicação"""
        # Criar diretórios se não existirem
        Config.UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)
        Config.GENERATED_FOLDER.mkdir(parents=True, exist_ok=True)

class DevelopmentConfig(Config):
    DEBUG = True
    DATABASE_URL = 'sqlite:///lesson_plans_dev.db'

class ProductionConfig(Config):
    DEBUG = False
    DATABASE_URL = os.environ.get('DATABASE_URL') or 'sqlite:///lesson_plans.db'

class TestingConfig(Config):
    TESTING = True
    DATABASE_URL = 'sqlite:///:memory:'

# Configuração por ambiente
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}