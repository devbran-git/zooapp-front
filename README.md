# ZooApp - Sistema de Gerenciamento de Zoológico

Aplicação front-end web para gerenciamento de animais e cuidados em zoológicos, desenvolvida como solução para desafio técnico.

## Tecnologias Utilizadas

### Frontend

- React 19 com TypeScript
- Vite (build tool)
- React Router DOM (navegação)
- Tailwind CSS (estilização)
- Axios (requisições HTTP)
- React Hook Form (gerenciamento de formulários)
- Zod (validação de schemas)
- Sonner (notificações toast)
- Lucide React (ícones)
- Date-fns (manipulação de datas)

## Estrutura do Projeto

```
zoo-app-frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes base (Button, Input, Card, etc)
│   │   ├── layout/          # Layout (Sidebar, Header, MainLayout)
│   │   └── features/        # Componentes específicos (AnimalCard, FilterBar, etc)
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Animals/         # Listagem, formulário e detalhes
│   │   └── Cares/           # Listagem e formulário
│   ├── contexts/            # Context API (AnimalsContext, CaresContext)
│   ├── hooks/               # Hooks customizados
│   ├── services/            # Chamadas à API
│   ├── types/               # TypeScript interfaces
│   ├── schemas/             # Validação Zod
│   ├── utils/               # Funções auxiliares
│   ├── App.tsx
│   └── main.tsx
```

## Funcionalidades Implementadas

### Requisitos Obrigatórios

- CRUD completo de Animais (nome, descrição, data de nascimento, espécie, habitat, país de origem)
- CRUD completo de Cuidados (nome, descrição, frequência)
- Interface responsiva e intuitiva
- Consumo de API REST com métodos GET, POST, PUT e DELETE
- Validação de formulários

### Diferenciais Implementados

- Validação tanto no frontend quanto no backend utilizando Zod
- Filtros de animais por habitat, espécie e país de origem
- Dashboard com estatísticas e visualizações:
  - Total de animais, cuidados, habitats e espécies
  - Distribuição de animais por habitat, espécie e país
  - Lista de cuidados cadastrados
- Associação entre animais e cuidados
- Modais de confirmação para exclusões
- Estados de loading e feedback visual (toasts)
- Empty states informativos
- Design system consistente com Tailwind CSS

## Instalação e Configuração

### Pré-requisitos

- Node.js 18 ou superior
- NPM ou Yarn
- Backend configurado e rodando

### Backend

Conforme [repositório](https://github.com/devbran-git/zooap-back)

### Frontend

1. Instalar dependências:

```bash
cd zooapp-front
npm install
```

2. Configurar variável de ambiente (`.env`):

```
conforme arquivo .env.example
```

3. Iniciar aplicação:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## Scripts Disponíveis

```bash
npm run dev      # Inicia aplicação em modo desenvolvimento
npm run build    # Build de produção
npm run preview  # Preview do build de produção
npm run lint     # Verifica problemas de código
```

## Endpoints da API

### Animais

- `GET /animals` - Lista animais (filtros opcionais: habitat, species, originCountry)
- `GET /animals/:id` - Busca animal por ID
- `POST /animals` - Cria novo animal
- `PUT /animals/:id` - Atualiza animal
- `DELETE /animals/:id` - Remove animal

### Cuidados

- `GET /cares` - Lista todos os cuidados
- `GET /cares/:id` - Busca cuidado por ID
- `POST /cares` - Cria novo cuidado
- `PUT /cares/:id` - Atualiza cuidado
- `DELETE /cares/:id` - Remove cuidado

### Associações

- `POST /animal-care/:animalId/cares/:careId` - Associa cuidado a animal
- `DELETE /animal-care/:animalId/cares/:careId` - Remove associação
- `GET /animal-care/:animalId/cares` - Lista cuidados de um animal
- `GET /animal-care/care/:careId/animals` - Lista animais de um cuidado

## Validações

As validações são compartilhadas entre frontend e backend através de schemas Zod:

### Animal

- Nome: obrigatório, máximo 100 caracteres
- Descrição: obrigatório, máximo 500 caracteres
- Data de nascimento: formato YYYY-MM-DD
- Espécie: obrigatório, máximo 100 caracteres
- Habitat: obrigatório, máximo 100 caracteres
- País de origem: obrigatório, máximo 100 caracteres

### Cuidado

- Nome: obrigatório, máximo 100 caracteres
- Descrição: obrigatório, máximo 500 caracteres
- Frequência: obrigatório, máximo 50 caracteres

## Arquitetura e Padrões

- **Componentização**: Componentes reutilizáveis e especializados
- **Context API**: Gerenciamento de estado global para Animals e Cares
- **Custom Hooks**: Abstrações para acesso aos contexts
- **Service Layer**: Camada de serviços para comunicação com API
- **Type Safety**: TypeScript strict mode
- **Validação**: React Hook Form + Zod resolver
- **Error Handling**: Tratamento centralizado de erros
- **Loading States**: Feedback visual em todas as operações assíncronas

## Boas Práticas Implementadas

- Separação de responsabilidades (SoC)
- DRY (Don't Repeat Yourself)
- Código limpo e legível
- Nomenclatura consistente
- Tratamento de erros adequado
- Feedback visual ao usuário
- Validação client-side e server-side
- Responsividade mobile-first
- Acessibilidade básica (semântica HTML)
- Componentização e reutilização

## Observações Técnicas

- A aplicação utiliza Context API para gerenciamento de estado, adequado ao escopo do projeto
- Validações são compartilhadas entre frontend e backend através de schemas Zod
- O design system é baseado em cores verdes (tema natureza/zoológico)
- A sidebar é responsiva com menu hambúrguer em telas menores
- Todas as operações de escrita (POST, PUT, DELETE) exibem feedback ao usuário
- Filtros de animais são aplicados via query params na API
- A associação entre animais e cuidados impede duplicação

## Licença

Projeto desenvolvido para fins de avaliação técnica.
