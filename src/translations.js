export const translations = {
  pt: {
    nav: { home: 'Início', destinations: 'Destinos', specs: 'Dados da Missão', contact: 'Contato' },
    footer: { desc: 'Pioneiros no turismo espacial comercial.', quickLinks: 'Links Rápidos', connect: 'Conecte-se', rights: 'Todos os direitos reservados.', careers: 'Carreiras', press: 'Imprensa' },
    home: {
      heroTitle: 'O Futuro é Lá Fora',
      heroSubtitle: 'Experimente a fronteira final com a AstraNova.',
      ctaPlan: 'Planeje sua Viagem', ctaContact: 'Fale Conosco',
      benefitsTitle: 'Por que voar com a AstraNova?',
      benefits: [
        { title: 'Segurança Absoluta', desc: 'Certificação Tripla-A da Federação Galáctica.' },
        { title: 'Conforto Zero-G', desc: 'Suítes orbitais com gravidade artificial.' },
        { title: 'Vistas Inigualáveis', desc: 'Cúpulas panorâmicas de 360 graus.' }
      ]
    },
    destinations: {
      title: 'Nossos Destinos', subtitle: 'Escolha sua próxima aventura.', ctaButton: 'Ver Detalhes',
      notFoundTitle: 'Não encontrou?', notFoundDesc: 'Fretamento privado disponível.', notFoundLink: 'Consulte especialista',
      items: [
        { title: "Orbital Hotel Alpha", description: "Nascer do sol 16 vezes por dia.", price: "$250,000" },
        { title: "Crateras da Lua", description: "Caminhe onde lendas pisaram.", price: "$750,000" },
        { title: "Colônias de Marte", description: "A aventura definitiva.", price: "$2,500,000" }
      ]
    },
    specs: {
      title: 'Dados da Missão', tableTitle: 'Comparativo',
      tableHeaders: ['Destino', 'Gravidade', 'Temp. Média', 'Distância', 'Tempo'],
      tableNote: '* Dados aproximados.', listEquipTitle: 'Equipamentos', listMedicalTitle: 'Restrições Médicas',
      medicalWarning: 'Atenção', medicalDesc: 'Consulte junta médica se tiver:',
      planets: [
        { name: 'Terra (Orbita)', distance: '400 km', travelTime: '3 horas' },
        { name: 'Lua', distance: '384,400 km', travelTime: '3 dias' },
        { name: 'Marte', distance: '225M km', travelTime: '7 meses' },
        { name: 'Europa (Lua)', distance: '628M km', travelTime: '2 anos' }
      ],
      equipment: ["Traje EVA X-9", "Comida Gourmet", "Kit Higiene", "Tablet", "Seguro Vida", "Treino Zero-G"],
      medicalList: ["Problemas cardíacos", "Pressão alta", "Descolamento retina", "Gravidez > 24 sem"]
    },
    contact: {
      title: 'Contate a Base', subtitle: 'Pronto para reservar?',
      labels: { name: 'Nome', email: 'Email', mission: 'Interesse', message: 'Mensagem', submit: 'Enviar' },
      placeholders: { name: 'Major Tom', email: 'tom@space.com', message: 'Dúvidas...' },
      options: { orbit: 'Orbita', moon: 'Lua', mars: 'Marte', other: 'Outro' },
      alert: 'Obrigado, {name}! Mensagem enviada.',
      hqTitle: 'QG Lançamento', hqAddress: 'Endereço', hqPhone: 'Telefone'
    }
  },
  en: {
    nav: { home: 'Home', destinations: 'Destinations', specs: 'Specs', contact: 'Contact' },
    footer: { desc: 'Pioneers in commercial space tourism.', quickLinks: 'Quick Links', connect: 'Connect', rights: 'All rights reserved.', careers: 'Careers', press: 'Press' },
    home: {
      heroTitle: 'The Future is Out There',
      heroSubtitle: 'Experience the final frontier with AstraNova.',
      ctaPlan: 'Plan Your Trip', ctaContact: 'Contact Us',
      benefitsTitle: 'Why fly with AstraNova?',
      benefits: [
        { title: 'Absolute Safety', desc: 'Triple-A certified ships.' },
        { title: 'Zero-G Comfort', desc: 'Orbital suites with artificial gravity.' },
        { title: 'Unmatched Views', desc: '360-degree panoramic domes.' }
      ]
    },
    destinations: {
      title: 'Our Destinations', subtitle: 'Choose your adventure.', ctaButton: 'View Details',
      notFoundTitle: 'Not found?', notFoundDesc: 'Private charters available.', notFoundLink: 'Consult specialist',
      items: [
        { title: "Orbital Hotel Alpha", description: "Sunrise 16 times a day.", price: "$250,000" },
        { title: "Moon Craters", description: "Walk where legends walked.", price: "$750,000" },
        { title: "Mars Colonies", description: "The ultimate adventure.", price: "$2,500,000" }
      ]
    },
    specs: {
      title: 'Mission Specs', tableTitle: 'Comparison',
      tableHeaders: ['Destination', 'Gravity', 'Avg. Temp', 'Distance', 'Time'],
      tableNote: '* Approximate data.', listEquipTitle: 'Included Equipment', listMedicalTitle: 'Medical Restrictions',
      medicalWarning: 'Attention', medicalDesc: 'Consult medical board if:',
      planets: [
        { name: 'Earth (Orbit)', distance: '400 km', travelTime: '3 hours' },
        { name: 'Moon', distance: '384,400 km', travelTime: '3 days' },
        { name: 'Mars', distance: '225M km', travelTime: '7 months' },
        { name: 'Europa (Moon)', distance: '628M km', travelTime: '2 years' }
      ],
      equipment: ["EVA Suit X-9", "Gourmet Food", "Hygiene Kit", "Tablet", "Insurance", "Zero-G Training"],
      medicalList: ["Heart conditions", "High BP", "Retinal detachment", "Pregnancy > 24 wks"]
    },
    contact: {
      title: 'Contact Base', subtitle: 'Ready to book?',
      labels: { name: 'Name', email: 'Email', mission: 'Interest', message: 'Message', submit: 'Send' },
      placeholders: { name: 'Major Tom', email: 'tom@space.com', message: 'Questions...' },
      options: { orbit: 'Orbit', moon: 'Moon', mars: 'Mars', other: 'Other' },
      alert: 'Thank you, {name}! Message sent.',
      hqTitle: 'Launch HQ', hqAddress: 'Address', hqPhone: 'Phone'
    }
  }
};