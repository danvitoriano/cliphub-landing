'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const creatorBenefits = [
  'Mais tempo para focar no conteúdo principal',
  'Cortes profissionais para crescer nas redes sociais',
  'Preços justos e transparentes',
  'Editores pré-selecionados e qualificados',
  'Entrega garantida no prazo',
  'Suporte completo da plataforma'
]

const editorBenefits = [
  'Trabalhos constantes e bem remunerados',
  'Escolha os projetos que mais te interessam',
  'Pagamento garantido pela plataforma',
  'Construa seu portfólio e reputação',
  'Flexibilidade total de horários',
  'Acesso a conteúdo de qualidade'
]

export default function Benefits() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="beneficios" className="section-padding bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Por Que Escolher o <span className="gradient-text">ClipHub</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Benefícios exclusivos para creators e editores que fazem parte da nossa comunidade
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Creators Benefits */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 h-full">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🎮</div>
                <h3 className="text-2xl font-bold text-white">
                  Para Creators & Streamers
                </h3>
              </div>
              
              <div className="space-y-4">
                {creatorBenefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-white text-lg leading-relaxed">{benefit}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className="flex items-center justify-between text-white">
                  <span className="font-semibold">Economia média por mês:</span>
                  <span className="text-2xl font-bold">40+ horas</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Editors Benefits */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-gradient-to-br from-accent-500 to-orange-500 rounded-3xl p-8 h-full">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">✂️</div>
                <h3 className="text-2xl font-bold text-white">
                  Para Editores
                </h3>
              </div>
              
              <div className="space-y-4">
                {editorBenefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-white text-lg leading-relaxed">{benefit}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className="flex items-center justify-between text-white">
                  <span className="font-semibold">Renda média por mês:</span>
                  <span className="text-2xl font-bold">R$ 3.000+</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Social Proof */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-gray-50 rounded-3xl p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Números que Impressionam 📈
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: '95%', label: 'Taxa de Satisfação', icon: '⭐' },
                { number: '24h', label: 'Tempo Médio de Entrega', icon: '⚡' },
                { number: 'R$ 50', label: 'Preço Médio por Corte', icon: '💰' },
                { number: '1000+', label: 'Cortes Já Produzidos', icon: '🎬' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
