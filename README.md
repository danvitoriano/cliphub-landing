# 🚀 ClipHub - Hub de Creators para Cortes de Lives

Uma landing page moderna e profissional construída com **Next.js 14**, **Tailwind CSS** e **Framer Motion**.

## 🌟 Características

- ⚡ **Performance Superior** com Next.js 14 e App Router
- 🎨 **Design Moderno** com Tailwind CSS
- ✨ **Animações Fluidas** com Framer Motion
- 📱 **Totalmente Responsivo** 
- 🔍 **SEO Otimizado** com metadados dinâmicos
- 🚀 **Deploy Fácil** na Vercel

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React moderno
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Framer Motion** - Animações profissionais
- **React Intersection Observer** - Animações on-scroll

## 🚀 Como Executar

### 1. Instalar Dependências
```bash
npm install
```

### 2. Executar em Desenvolvimento
```bash
npm run dev
```

### 3. Abrir no Navegador
```
http://localhost:3000
```

## 📦 Build para Produção

```bash
npm run build
npm start
```

## 🌐 Deploy na Vercel

### Deploy Automático:
1. Acesse [vercel.com](https://vercel.com)
2. Conecte seu repositório GitHub
3. Deploy automático a cada commit!

### Deploy Manual:
```bash
npm install -g vercel
vercel
```

## 📁 Estrutura do Projeto

```
/
├── app/                    # App Router (Next.js 14)
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/            # Componentes React
│   ├── Header.tsx         # Cabeçalho
│   ├── Hero.tsx           # Seção hero
│   ├── HowItWorks.tsx     # Como funciona
│   ├── Benefits.tsx       # Benefícios
│   ├── CTA.tsx            # Call-to-action
│   └── Footer.tsx         # Rodapé
├── public/                # Arquivos estáticos
└── ...                    # Configs
```

## 🎨 Customização

### Cores
Edite `tailwind.config.js` para alterar o esquema de cores:

```javascript
colors: {
  primary: {
    500: '#667eea', // Cor principal
    // ...
  }
}
```

### Conteúdo
Edite os componentes em `/components` para alterar textos e funcionalidades.

### Animações
As animações estão configuradas em cada componente usando Framer Motion.

## 📧 Integração com Email Marketing

### Mailchimp
```bash
npm install @mailchimp/mailchimp_marketing
```

### ConvertKit
```bash
npm install convertkit-js
```

### EmailJS (Mais Simples)
```bash
npm install @emailjs/browser
```

## 📈 Analytics

### Google Analytics
Adicione em `app/layout.tsx`:

```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

// No componente
<GoogleAnalytics gaId="GA_MEASUREMENT_ID" />
```

### Vercel Analytics
```bash
npm install @vercel/analytics
```

## 🔧 Próximos Passos

1. ✅ **Integrar Email Marketing** (Mailchimp/ConvertKit)
2. ✅ **Adicionar Google Analytics**
3. ✅ **Configurar domínio personalizado**
4. ✅ **Adicionar sistema de blog**
5. ✅ **Implementar dashboard admin**

## 🐛 Troubleshooting

### Erro de Build
```bash
rm -rf .next
npm run build
```

### Problemas de Dependency
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📞 Suporte

Para dúvidas sobre desenvolvimento:
- **Email**: dev@cliphub.com.br
- **Discord**: [ClipHub Community](https://discord.gg/cliphub)

---

🏆 **Feito com Next.js e muito ☕ para revolucionar o mundo dos creators!**
