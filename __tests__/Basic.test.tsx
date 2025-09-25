import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'

// Mock framer-motion completamente
jest.mock('framer-motion', () => ({
  motion: new Proxy({}, {
    get: (target, prop) => {
      return React.forwardRef((props: any, ref: any) => {
        const { children, ...otherProps } = props;
        // Remove props específicos do framer-motion
        const cleanProps = { ...otherProps };
        delete cleanProps.initial;
        delete cleanProps.animate;
        delete cleanProps.transition;
        delete cleanProps.whileHover;
        delete cleanProps.whileTap;
        delete cleanProps.whileInView;
        delete cleanProps.viewport;
        
        return React.createElement(prop as string, { ...cleanProps, ref }, children);
      });
    }
  }),
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock('react-intersection-observer', () => ({
  useInView: () => [jest.fn(), true],
}));

import React from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'

describe('🧪 Testes Básicos - ClipHub', () => {
  
  describe('🧭 Header', () => {
    // Mock scrollIntoView
    beforeEach(() => {
      const mockElement = { scrollIntoView: jest.fn() };
      jest.spyOn(document, 'getElementById').mockImplementation(() => mockElement as any);
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('✅ Deve mostrar o logo ClipHub', () => {
      render(<Header />)
      expect(screen.getByText('ClipHub')).toBeInTheDocument()
    })

    it('✅ Deve ter links de navegação', () => {
      render(<Header />)
      expect(screen.getByText('Como Funciona')).toBeInTheDocument()
      expect(screen.getByText('Benefícios')).toBeInTheDocument()
      expect(screen.getByText('Cadastre-se')).toBeInTheDocument()
    })
  })

  describe('🦸 Hero', () => {
    beforeEach(() => {
      const mockElement = { scrollIntoView: jest.fn() };
      jest.spyOn(document, 'getElementById').mockImplementation(() => mockElement as any);
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('✅ Deve mostrar o título principal', () => {
      render(<Hero />)
      expect(screen.getByText(/Conectamos/i)).toBeInTheDocument()
    })

    it('✅ Deve ter palavras-chave importantes', () => {
      render(<Hero />)
      expect(screen.getAllByText(/Creators/i)[0]).toBeInTheDocument()
      expect(screen.getAllByText(/Editores/i)[0]).toBeInTheDocument()
    })

    it('✅ Deve mostrar botões de ação', () => {
      render(<Hero />)
      expect(screen.getByText(/Quero Fazer Parte/i)).toBeInTheDocument()
      expect(screen.getByText(/Como Funciona/i)).toBeInTheDocument()
    })

    it('✅ Deve exibir estatísticas', () => {
      render(<Hero />)
      expect(screen.getByText('1000+')).toBeInTheDocument()
      expect(screen.getByText('500+')).toBeInTheDocument()
      expect(screen.getByText('24h')).toBeInTheDocument()
    })
  })

  describe('📧 CTA (Call-to-Action)', () => {
    it('✅ Deve mostrar título motivacional', () => {
      render(<CTA />)
      expect(screen.getByText(/Seja um dos/i)).toBeInTheDocument()
      expect(screen.getByText(/Primeiros/i)).toBeInTheDocument()
    })

    it('✅ Deve ter formulário de email', () => {
      render(<CTA />)
      const emailInput = screen.getByPlaceholderText(/melhor e-mail/i)
      expect(emailInput).toBeInTheDocument()
      expect(emailInput).toHaveAttribute('type', 'email')
      expect(emailInput).toBeRequired()
    })

    it('✅ Deve ter botão de cadastro', () => {
      render(<CTA />)
      expect(screen.getByText(/Quero Participar/i)).toBeInTheDocument()
    })

    it('✅ Deve mostrar indicadores de confiança', () => {
      render(<CTA />)
      expect(screen.getByText(/Dados Protegidos/i)).toBeInTheDocument()
      expect(screen.getByText(/Sem Spam/i)).toBeInTheDocument()
      expect(screen.getByText(/Acesso Antecipado/i)).toBeInTheDocument()
    })

    it('✅ Deve ter links sociais', () => {
      render(<CTA />)
      expect(screen.getByText(/Discord Community/i)).toBeInTheDocument()
      expect(screen.getByText(/Instagram/i)).toBeInTheDocument()
    })
  })

  describe('📱 Funcionalidades Gerais', () => {
    it('✅ Componentes devem renderizar sem erros', () => {
      expect(() => {
        render(<Header />)
        render(<Hero />)
        render(<CTA />)
      }).not.toThrow()
    })

    it('✅ Links de navegação devem funcionar', () => {
      const mockElement = { scrollIntoView: jest.fn() };
      jest.spyOn(document, 'getElementById').mockImplementation(() => mockElement as any);

      render(<Header />)
      const link = screen.getByText('Como Funciona')
      fireEvent.click(link)
      
      expect(document.getElementById).toHaveBeenCalledWith('como-funciona')
      
      jest.restoreAllMocks();
    })
  })
})
