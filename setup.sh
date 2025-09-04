#!/bin/bash

# Sistema PDF Profissional - Script de Configuração
# Autor: Leonardo Silva

set -e  # Parar em caso de erro

echo "🚀 Iniciando configuração do Sistema PDF Profissional..."
echo "=================================================="

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Verificar se Python está instalado
print_status "Verificando Python..."
if ! command -v python3 &> /dev/null; then
    print_error "Python 3 não encontrado. Por favor, instale Python 3.11+"
    exit 1
fi

PYTHON_VERSION=$(python3 --version | cut -d' ' -f2 | cut -d'.' -f1,2)
print_success "Python $PYTHON_VERSION encontrado"

# Verificar se Node.js está instalado
print_status "Verificando Node.js..."
if ! command -v node &> /dev/null; then
    print_error "Node.js não encontrado. Por favor, instale Node.js 18+"
    exit 1
fi

NODE_VERSION=$(node --version)
print_success "Node.js $NODE_VERSION encontrado"

# Configurar Backend
echo ""
print_status "📦 Configurando Backend (Python/Flask)..."
cd backend

print_status "Instalando dependências Python..."
if pip3 install -r requirements.txt; then
    print_success "Dependências Python instaladas com sucesso!"
else
    print_error "Erro ao instalar dependências Python"
    exit 1
fi

print_status "Inicializando banco de dados..."
if python3 init_db.py; then
    print_success "Banco de dados inicializado com sucesso!"
else
    print_error "Erro ao inicializar banco de dados"
    exit 1
fi

# Configurar Frontend
echo ""
print_status "📦 Configurando Frontend (Next.js)..."
cd ../frontend

print_status "Instalando dependências Node.js..."
if npm install; then
    print_success "Dependências Node.js instaladas com sucesso!"
else
    print_error "Erro ao instalar dependências Node.js"
    exit 1
fi

# Criar scripts de execução
echo ""
print_status "📝 Criando scripts de execução..."

cd ..

# Script para iniciar backend
cat > start_backend.sh << 'EOF'
#!/bin/bash
echo "🚀 Iniciando Backend (Flask)..."
cd backend
python3 app.py
EOF

# Script para iniciar frontend
cat > start_frontend.sh << 'EOF'
#!/bin/bash
echo "🚀 Iniciando Frontend (Next.js)..."
cd frontend
npm run dev
EOF

# Script para iniciar ambos
cat > start_all.sh << 'EOF'
#!/bin/bash
echo "🚀 Iniciando Sistema Completo..."
echo "Backend será iniciado em background..."

# Iniciar backend em background
cd backend
python3 app.py &
BACKEND_PID=$!

echo "Backend iniciado (PID: $BACKEND_PID)"
echo "Aguardando 3 segundos..."
sleep 3

# Iniciar frontend
echo "Iniciando frontend..."
cd ../frontend
npm run dev

# Cleanup quando o script for interrompido
trap "echo 'Parando serviços...'; kill $BACKEND_PID 2>/dev/null; exit" INT TERM
EOF

# Tornar scripts executáveis
chmod +x start_backend.sh start_frontend.sh start_all.sh

print_success "Scripts criados:"
echo "  - start_backend.sh  (apenas backend)"
echo "  - start_frontend.sh (apenas frontend)"
echo "  - start_all.sh      (sistema completo)"

echo ""
echo "=================================================="
print_success "✅ Configuração concluída com sucesso!"
echo ""
echo "Para executar o sistema:"
echo "  1. Backend apenas:     ./start_backend.sh"
echo "  2. Frontend apenas:    ./start_frontend.sh"
echo "  3. Sistema completo:   ./start_all.sh"
echo ""
echo "URLs de acesso:"
echo "  - Frontend: http://localhost:3000"
echo "  - Backend:  http://localhost:5000"
echo ""
echo "📖 Consulte o README.md para mais informações"
echo "🎉 Bom uso do sistema!"