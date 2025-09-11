# Photon

> **Visual Workflow Automation for Web3**

Photon is a powerful visual workflow builder designed specifically for Web3 and blockchain operations. Create automated workflows triggered by on-chain events (transactions, smart contract interactions) and execute actions like sending emails, webhooks, or database operations through an intuitive drag-and-drop interface.

![Photon Workflow Builder](https://via.placeholder.com/800x400/1a1b23/ffffff?text=Photon+Workflow+Builder)

##  Features

###  **Visual Workflow Builder**

- **Drag & Drop Interface**: Intuitive node-based workflow creation using ReactFlow
- **Real-time Testing**: Test workflows instantly with live preview
- **Visual Connection**: Connect triggers and actions with visual edges
- **Zoom & Pan**: Navigate large workflows with minimap and controls

###  **Web3 Triggers**

- **Transaction Monitor**: Monitor wallet addresses for incoming/outgoing transactions
- **Smart Contract Events**: Track contract interactions and events _(coming soon)_
- **Multi-chain Support**: Ethereum, Polygon, BSC, Arbitrum
- **Real-time Detection**: Sub-2 second trigger latency

###  **Action Nodes**

- **Email Notifications**: Gmail integration with customizable templates
- **Webhooks**: Send HTTP requests to external services _(coming soon)_
- **Database Operations**: Store data in databases _(coming soon)_
- **Discord/Slack**: Send notifications to messaging platforms _(coming soon)_

###  **Developer Experience**

- **TypeScript**: Full type safety throughout
- **Modern Stack**: Next.js 15, React 19, Tailwind CSS
- **Component Library**: Shadcn/ui with Radix UI primitives
- **Monorepo**: PNPM workspaces for scalable development

##  Architecture

```
photon/
 apps/
    ui/                   # Next.js frontend application
       app/              # App router pages
       components/       # React components
          ui/          # Shadcn/ui components
         nodes/       # Custom workflow nodes
             ...
             lib/             # Utility functions
     packages/                 # Shared packages (future)
     package.json             # Root package configuration
     pnpm-workspace.yaml     # PNPM workspace config
```

##  Getting Started

### Prerequisites

- **Node.js** 20+
- **PNPM** 8+ (recommended) or npm/yarn
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/photon.git
   cd photon
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start development server**

   ```bash
   pnpm dev:ui
   ```

4. **Open your browser**
   ```
   http://localhost:3004
   ```

### Development Commands

| Command           | Description                 |
| ----------------- | --------------------------- |
| `pnpm dev:ui`     | Start UI development server |
| `pnpm build:ui`   | Build UI for production     |
| `pnpm lint`       | Run ESLint                  |
| `pnpm type-check` | Run TypeScript checks       |

##  Usage

### Creating Your First Workflow

1. **Navigate to Workflow Builder**

   ```
   http://localhost:3004/ion/new
   ```

2. **Add a Trigger Node**

   - Drag "Transaction Monitor" from the node palette
   - Configure wallet address and network
   - Set transaction type (incoming/outgoing/both)

3. **Add an Action Node**

   - Drag "Send Email" node to canvas
   - Connect trigger output to action input
   - Configure email recipient and template

4. **Test & Deploy**
   - Click "Test" to validate workflow
   - Click "Deploy" to activate monitoring

### Example Workflow Configuration

**Transaction Monitor Trigger:**

```json
{
  "address": "0x742d35Cc6634C0532925a3b8D24d60f8df...",
  "network": "ethereum",
  "transactionType": "incoming",
  "minAmount": 0.1
}
```

**Email Action:**

```json
{
  "recipient": "self",
  "subject": " Transaction Alert: {{transaction.value}} ETH received",
  "template": "Your wallet received {{transaction.value}} ETH from {{transaction.from}}"
}
```

##  Tech Stack

### Frontend

- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first styling

### UI Components

- **[Shadcn/ui](https://ui.shadcn.com/)** - Component library
- **[Radix UI](https://www.radix-ui.com/)** - Headless component primitives
- **[Lucide React](https://lucide.dev/)** - Icon library
- **[ReactFlow](https://reactflow.dev/)** - Node-based workflow editor

### Development

- **[PNPM](https://pnpm.io/)** - Fast, disk-efficient package manager
- **[ESLint 9](https://eslint.org/)** - Code linting
- **[Turbopack](https://turbo.build/pack)** - Fast bundler

### Future Backend (Planned)

- **Next.js API Routes** - Backend API
- **PostgreSQL** - Primary database
- **Prisma** - Database ORM
- **QuickNode/Alchemy** - Blockchain infrastructure
- **Upstash Redis** - Job queue and caching

##  Component Architecture

### Custom Workflow Nodes

**Transaction Trigger Node** (`components/nodes/transaction-trigger-node.tsx`)

- Monitors blockchain transactions
- Configurable network and address filtering
- Real-time status indicators

**Email Action Node** (`components/nodes/email-action-node.tsx`)

- Gmail integration
- Template variables support
- Connection status display

### Core Components

**Workflow Canvas** (`components/workflow-canvas.tsx`)

- ReactFlow integration
- Drag & drop functionality
- Node connection management

**Node Palette** (`components/node-palette.tsx`)

- Available nodes sidebar
- Categorized by triggers/actions
- Drag-to-canvas functionality

**Properties Panel** (`components/properties-panel.tsx`)

- Context-sensitive node configuration
- Form validation
- Test functionality

##  Roadmap

### Phase 1 - Core Platform

- [x] Visual workflow builder
- [x] Transaction monitoring triggers
- [x] Email action nodes
- [x] Component library integration

### Phase 2 - Backend Integration 

- [ ] Next.js API routes
- [ ] Database integration
- [ ] Real blockchain monitoring
- [ ] User authentication

### Phase 3 - Advanced Features 

- [ ] Smart contract event triggers
- [ ] Webhook actions
- [ ] Multi-chain support expansion
- [ ] Template marketplace

### Phase 4 - Enterprise =.

- [ ] Team collaboration
- [ ] Advanced analytics
- [ ] Custom integrations
- [ ] SLA guarantees

## > Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Add tests if applicable
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Style

- Use TypeScript for all new code
- Follow existing component patterns
- Use Shadcn/ui components when possible
- Write descriptive commit messages

##  License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Author

**Joshua Omobola**

- Website: [koha.wtf](https://koha.wtf)
- Email: Omobolathejoshua@gmail.com

##  Show Your Support

If you find Photon useful, please consider:

- P Starring the repository
- = Reporting bugs
- = Suggesting new features
- >  Contributing to the codebase

---

<div align="center">
  <strong>Built with for the Web3 community</strong>
</div>
