# Sistema PDF Profissional

Sistema completo para extração, processamento e geração de planos de aula a partir de documentos PDF e DOCX.

## 🚀 Funcionalidades

- **Upload de Documentos**: Suporte para PDF, DOCX e DOC
- **Extração Inteligente**: IA para extrair informações de planos de aula
- **Autocomplete Inteligente**: Preenchimento automático de formulários
- **Geração de PDF**: Criação de PDFs padronizados e profissionais
- **Interface Moderna**: UI responsiva com Ant Design
- **Validação de Dados**: Correção automática de problemas de OCR

## 🛠️ Tecnologias

### Backend
- **Python 3.11+**
- **Flask** - Framework web
- **SQLAlchemy** - ORM para banco de dados
- **ReportLab** - Geração de PDFs
- **PyPDF2** - Processamento de PDFs
- **python-docx** - Processamento de documentos Word

### Frontend
- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Ant Design** - Componentes UI
- **Axios** - Cliente HTTP

## 📋 Pré-requisitos

- Python 3.11 ou superior
- Node.js 18 ou superior
- npm ou yarn

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/leonardosilvamelosantos/Sistema-pdf-prof.git
cd Sistema-pdf-prof
```

### 2. Configuração do Backend
```bash
cd backend
pip install -r requirements.txt
python init_db.py
```

### 3. Configuração do Frontend
```bash
cd frontend
npm install
```

## 🎯 Como Usar

### Iniciar o Backend
```bash
cd backend
python app.py
```
O backend estará disponível em: http://localhost:5000

### Iniciar o Frontend
```bash
cd frontend
npm run dev
```
O frontend estará disponível em: http://localhost:3000

## 📁 Estrutura do Projeto

```
Sistema-pdf-prof/
├── backend/
│   ├── app.py              # Aplicação Flask principal
│   ├── config.py           # Configurações
│   ├── init_db.py          # Inicialização do banco
│   ├── requirements.txt    # Dependências Python
│   ├── uploads/            # Arquivos enviados
│   └── generated/          # PDFs gerados
├── frontend/
│   ├── src/
│   │   ├── app/            # Páginas Next.js
│   │   ├── components/     # Componentes React
│   │   ├── services/       # Serviços e APIs
│   │   └── types/          # Definições TypeScript
│   ├── package.json        # Dependências Node.js
│   └── tsconfig.json       # Configuração TypeScript
├── .gitignore              # Arquivos ignorados pelo Git
└── README.md               # Este arquivo
```

## 🔧 API Endpoints

### Upload e Processamento
- `POST /upload` - Upload de arquivo
- `POST /lesson-plans` - Criar plano de aula
- `GET /lesson-plans` - Listar planos
- `GET /lesson-plans/{id}` - Obter plano específico

### Geração de PDF
- `POST /lesson-plans/{id}/generate-pdf` - Gerar PDF
- `GET /download/{filename}` - Download de arquivo

## 🎨 Interface

- **Upload de Arquivos**: Drag & drop com validação
- **Formulário Inteligente**: Autocomplete baseado em IA
- **Lista de Planos**: Visualização organizada
- **Geração de PDF**: Download direto
- **Modal de Detalhes**: Visualização completa

## 🔍 Recursos Avançados

### Extração Inteligente
- Correção automática de erros de OCR
- Detecção de padrões em documentos
- Validação de dados extraídos
- Fallbacks inteligentes

### Geração de PDF
- Layout profissional e padronizado
- Correção automática de problemas
- Formatação consistente
- Metadados completos

## 🚨 Solução de Problemas

### Backend não inicia
- Verifique se o Python 3.11+ está instalado
- Execute `pip install -r requirements.txt`
- Verifique se a porta 5000 está livre

### Frontend não carrega
- Verifique se o Node.js 18+ está instalado
- Execute `npm install`
- Verifique se a porta 3000 está livre

### Erro de CORS
- Certifique-se de que o backend está rodando
- Verifique a configuração do CORS no Flask

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👥 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para suporte, entre em contato através do email: leonardosilvamelosantos@gmail.com

---

**Desenvolvido com ❤️ por Leonardo Silva**