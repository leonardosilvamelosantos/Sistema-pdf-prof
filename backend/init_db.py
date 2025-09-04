#!/usr/bin/env python3
"""
Script para inicializar o banco de dados da aplicação
"""

import os
import sys
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Adicionar o diretório atual ao path para importar os módulos
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import Base, LessonPlan

def init_database():
    """Inicializa o banco de dados criando todas as tabelas"""
    
    # Criar engine do banco de dados
    engine = create_engine('sqlite:///lesson_plans.db')
    
    # Criar todas as tabelas
    Base.metadata.create_all(engine)
    
    print("✅ Banco de dados inicializado com sucesso!")
    print("📁 Arquivo do banco: lesson_plans.db")
    print("📋 Tabelas criadas:")
    print("   - lesson_plans")
    
    # Verificar se as tabelas foram criadas
    Session = sessionmaker(bind=engine)
    session = Session()
    
    try:
        # Testar uma consulta simples
        count = session.query(LessonPlan).count()
        print(f"📊 Número de planos de aula no banco: {count}")
        
    except Exception as e:
        print(f"❌ Erro ao verificar o banco de dados: {e}")
    finally:
        session.close()

def create_directories():
    """Cria os diretórios necessários para a aplicação"""
    
    directories = ['uploads', 'generated']
    
    for directory in directories:
        if not os.path.exists(directory):
            os.makedirs(directory)
            print(f"📁 Diretório criado: {directory}")
        else:
            print(f"📁 Diretório já existe: {directory}")

if __name__ == '__main__':
    print("🚀 Inicializando aplicação...")
    print("=" * 50)
    
    # Criar diretórios necessários
    create_directories()
    print()
    
    # Inicializar banco de dados
    init_database()
    print()
    
    print("=" * 50)
    print("✅ Inicialização concluída!")
    print()
    print("Para executar a aplicação:")
    print("  python3 app.py")
    print()
    print("A API estará disponível em:")
    print("  http://localhost:5000")

