/**
 * Conteúdo editável da landing.
 *
 * Este arquivo é a fonte única: a landing usa os valores abaixo quando o painel
 * não está configurado ou não respondeu no build, e o painel (pasta `painel/`)
 * os importa como ponto de partida dos formulários.
 *
 * Marcação aceita nos textos: *destaque* e **negrito**.
 */

export type IconCard = { icon: string; title: string; desc: string };

export type Founder = {
  name: string;
  title: string;
  cref: string;
  photo: string;
  /** Enquadramento vertical da foto, de 0 (topo) a 100 (base). */
  photoPosition: number;
  bio: string;
  tags: string[];
};

export type Testimonial = {
  name: string;
  emoji: string;
  stars: number;
  text: string;
};

export type FaqItem = { question: string; answer: string };

export type SiteContent = {
  geral: {
    navLogo: string;
    footerLogo: string;
    whatsapp: string;
    email: string;
    instagramUrl: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    weekdayOpen: string;
    weekdayClose: string;
    saturdayOpen: string;
    saturdayClose: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    proofTitle: string;
    proofText: string;
    image: string;
    card1Icon: string;
    card1Title: string;
    card1Text: string;
    card2Icon: string;
    card2Title: string;
    card2Text: string;
  };
  about: {
    eyebrow: string;
    title: string;
    text: string;
    image: string;
    statNumber: string;
    statLabel: string;
    values: IconCard[];
  };
  specialties: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: IconCard[];
  };
  differentials: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    items: IconCard[];
  };
  founders: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Founder[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: IconCard[];
    closingText: string;
    cta: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  cta: {
    icon: string;
    title: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    formText: string;
  };
};

export type SectionKey = keyof SiteContent;

export const defaultContent: SiteContent = {
  geral: {
    navLogo: "/images/nav-logo.png",
    footerLogo: "/images/footer-logo.png",
    whatsapp: "+55 16 99440-3306",
    email: "desenvolvimento.luna@gmail.com",
    instagramUrl: "https://www.instagram.com/luna.fisioped",
    street: "R. Antônio Tôrres Penedo, 460 - São Joaquim",
    city: "Franca",
    state: "SP",
    zip: "14406-352",
    weekdayOpen: "08:00",
    weekdayClose: "18:00",
    saturdayOpen: "08:00",
    saturdayClose: "12:00",
  },
  hero: {
    badge: "Fisioterapia Pediátrica",
    title: "Fisioterapia *especializada* para o desenvolvimento infantil *em Franca-SP*",
    subtitle:
      "Na LUNA, em Franca-SP, cada criança é única. Acompanhamos cada fase da infância com fisioterapia pediátrica especializada, técnica, carinho e respeito ao tempo de cada pequeno.",
    primaryCta: "Agendar avaliação",
    secondaryCta: "Conhecer a LUNA",
    proofTitle: "Diversas famílias atendidas",
    proofText: "com amor e cuidado",
    image: "/images/capa-luna.jpeg",
    card1Icon: "🌱",
    card1Title: "Estimulação Precoce",
    card1Text: "Especialidade",
    card2Icon: "💜",
    card2Title: "Atendimento humanizado",
    card2Text: "Nossa essência",
  },
  about: {
    eyebrow: "Nossa história",
    title: "Nascemos da *paixão* pelo desenvolvimento infantil",
    text: `A LUNA nasceu do encontro de duas fisioterapeutas que, além de colegas de profissão, compartilhavam o mesmo sonho: criar um espaço onde crianças pudessem se desenvolver sendo completamente respeitadas em seu tempo e em sua singularidade.

Fundada em 2026 por **Mariana Lemes** e **Evelyn Guilherme**, o espaço surgiu da experiência prática e do olhar sensível de ambas para as reais **necessidades das famílias**, especialmente nos primeiros anos de vida das crianças.

Nosso propósito vai além do tratamento: queremos que cada família que passe pela **LUNA** saia com mais confiança, mais informação e com a certeza de que seu filho está sendo cuidado com técnica, carinho e respeito absoluto.`,
    image: "/images/historia.JPG",
    statNumber: "4",
    statLabel: "Fisioterapeutas pediátricas",
    values: [
      { icon: "💡", title: "Técnica", desc: "Conhecimento atualizado" },
      { icon: "🤗", title: "Acolhimento", desc: "Presença e cuidado" },
      { icon: "🌱", title: "Respeito", desc: "Ao tempo de cada um" },
    ],
  },
  specialties: {
    eyebrow: "Áreas de atuação",
    title: "Cuidado especializado para *cada necessidade*",
    subtitle:
      "Trabalhamos com as principais demandas do desenvolvimento infantil, oferecendo tratamentos baseados em evidências e cheios de cuidado.",
    items: [
      {
        icon: "🔄",
        title: "Torcicolo Muscular",
        desc: "Tratamento eficaz para o torcicolo congênito ou adquirido, com abordagem gentil e efetiva, devolvendo mobilidade e qualidade de vida ao bebê.",
      },
      {
        icon: "👶",
        title: "Assimetria Craniana",
        desc: "Avaliação e tratamento da plagiocefalia e outras assimetrias do crânio de forma segura e não invasiva, acompanhando o crescimento do bebê.",
      },
      {
        icon: "🏃",
        title: "Atraso no Desenvolvimento Motor",
        desc: "Identificação precoce e acompanhamento para crianças que apresentam atraso em marcos como sentar, engatinhar, andar ou outras habilidades motoras.",
      },
      {
        icon: "🧠",
        title: "Alterações Neurológicas e Genéticas",
        desc: "Atendimento especializado para crianças com condições como paralisia cerebral, síndrome de Down, autismo e outras alterações que impactam o desenvolvimento motor.",
      },
      {
        icon: "🌱",
        title: "Estimulação Precoce",
        desc: "Programa de estimulação baseado em evidências científicas para potencializar o desenvolvimento cognitivo, motor e sensorial nos primeiros anos de vida.",
      },
      {
        icon: "🫁",
        title: "Fisioterapia Respiratória Pediátrica",
        desc: "Suporte para crianças com secreção, chiado, bronquiolite, pneumonias de repetição e outras condições respiratórias, com técnicas seguras para melhorar a ventilação e o conforto respiratório.",
      },
      {
        icon: "📚",
        title: "Mentorias e Consultorias",
        desc: "Orientação personalizada para famílias e profissionais da saúde, com suporte prático e emocional para quem cuida e acompanha o desenvolvimento infantil.",
      },
    ],
  },
  differentials: {
    eyebrow: "Por que a LUNA?",
    title: "O que nos torna *diferentes*",
    text: "Mais do que uma clínica de fisioterapia, a LUNA é um espaço de cuidado integral. Nossa abordagem combina a mais alta qualidade técnica com um ambiente que acolhe tanto as crianças quanto as famílias.",
    cta: "Quero saber mais",
    items: [
      {
        icon: "🤝",
        title: "Atendimento humanizado",
        desc: "Cada família é recebida com escuta ativa, presença e acolhimento. Porque por trás de cada diagnóstico, há uma criança e uma família que precisam se sentir seguros.",
      },
      {
        icon: "🎓",
        title: "Profissionais especializadas",
        desc: "Mariana e Evelyn são fisioterapeutas com formação específica em pediatria, em constante atualização para oferecer o que há de melhor em evidências científicas.",
      },
      {
        icon: "🏡",
        title: "Ambiente acolhedor",
        desc: "A LUNA foi pensada para que crianças se sintam em casa — um espaço colorido, seguro, sensorial e feito para brincar enquanto se desenvolve.",
      },
      {
        icon: "⏰",
        title: "Respeito ao tempo individual",
        desc: "Não existe um único cronograma de desenvolvimento. Cada criança tem seu ritmo — e aqui, esse ritmo é celebrado, não apressado.",
      },
    ],
  },
  founders: {
    eyebrow: "Quem somos",
    title: "As mentes e os *corações* por trás da LUNA",
    subtitle:
      "Duas profissionais unidas pela paixão pelo desenvolvimento infantil e pelo desejo de fazer a diferença na vida das famílias.",
    items: [
      {
        name: "Mariana Lemes",
        title: "Fisioterapeuta Pediátrica",
        cref: "CREFITO-3/381986-F",
        photo: "/images/mariana.JPG",
        photoPosition: 24,
        bio: "Olá, meu nome é Mariana Lemes Diamantino, fisioterapeuta pela UFTM, especializada em neuropediatria pela UFSCar e sócia fundadora da LUNA - Centro de Desenvolvimento Infantil. Minha paixão pela neurologia infantil surgiu na graduação e se fortaleceu ao longo da trajetória acadêmica, com participação em projetos e pesquisas voltados ao desenvolvimento motor na infância. Também fundei a United Women in Health, ONG parceira da Embaixada dos EUA no Brasil, com o propósito de desenvolver e conectar mulheres líderes na área da saúde (@unwheth). Na LUNA, ofereço um atendimento individualizado, humanizado e baseado em evidências, acolhendo cada família com escuta, clareza e direcionamento seguro para o desenvolvimento do seu filho",
        tags: ["Torcicolo", "Desenvolvimento", "Assimetria craniana"],
      },
      {
        name: "Evelyn Guilherme",
        title: "Fisioterapeuta Pediátrica",
        cref: "CREFITO-3/234042-F",
        photo: "/images/evelyn.JPG",
        photoPosition: 20,
        bio: "Olá, meu nome é Evelyn Maria Guilherme, Fisioterapeuta, Mestre e Doutora em Neurociências, com Especialização em Neuropediatria pela Universidade Federal de São Carlos. Minha trajetória foi construída entre a pesquisa e a clínica, com dedicação à neurologia infantil e ao acompanhamento cuidadoso do desenvolvimento das crianças. Em 2024 iniciei minha experiência mais transformadora: a maternidade. Tornar-me mãe ampliou minha sensibilidade e fortaleceu ainda mais meu compromisso com um cuidado atento, individualizado e respeitoso às necessidades de cada criança e de sua família. Acredito em uma atuação fundamentada em evidências, mas guiada pelo olhar humano, acompanhando de perto cada etapa do desenvolvimento com responsabilidade, acolhimento e propósito",
        tags: ["Torcicolo", "Desenvolvimento", "Assimetria craniana"],
      },
    ],
  },
  howItWorks: {
    eyebrow: "Como funciona",
    title: "Da primeira consulta ao *acompanhamento contínuo*",
    subtitle:
      "Entendemos que cada família chega com dúvidas e anseios. Por isso, nosso processo foi pensado para ser claro, acolhedor e transparente do início ao fim.",
    items: [
      {
        icon: "📋",
        title: "Avaliação inicial",
        desc: "Tudo começa com uma conversa. Na primeira consulta, conhecemos a criança, ouvimos a família e realizamos uma avaliação completa do desenvolvimento motor, identificando necessidades e potencialidades.",
      },
      {
        icon: "🗺️",
        title: "Plano de tratamento",
        desc: "A partir da avaliação, criamos um plano terapêutico individualizado, feito sob medida para o seu filho. Definimos objetivos claros, técnicas e a frequência de atendimentos mais adequada.",
      },
      {
        icon: "🤸",
        title: "Atendimento e evolução",
        desc: "O tratamento acontece em sessões lúdicas e envolventes, onde a criança aprende brincando. Utilizamos técnicas baseadas em evidências, sempre respeitando o ritmo e o prazer de cada paciente.",
      },
      {
        icon: "📈",
        title: "Acompanhamento familiar",
        desc: "Você não está sozinho nessa jornada. Orientamos as famílias com exercícios para casa, tiramos dúvidas e celebramos cada conquista.",
      },
    ],
    closingText: "Pronto para dar o primeiro passo?",
    cta: "Agendar avaliação inicial",
  },
  testimonials: {
    eyebrow: "Depoimentos",
    title: "O que as famílias *falam da LUNA*",
    subtitle: "Cada história é única. Cada conquista, nossa maior recompensa.",
    items: [
      {
        name: "João Vieira",
        emoji: "👨",
        stars: 5,
        text: "A Luna oferece um ambiente cuidadosamente planejado, que transmite conforto e segurança. A equipe é extremamente qualificada, atenciosa e dedicada, proporcionando um atendimento humanizado e de elevada qualidade",
      },
      {
        name: "Maria Eduarda Dionízio",
        emoji: "👨‍👩‍👦",
        stars: 5,
        text: "Um espaço acolhedor e cuidadosamente planejado para melhor atender nossos filhos, tudo pensado no conforto e praticidade para os pequenos. Eu indico de olhos fechados, o centro de desenvolvimento infantil Luna é um lugar incrível, com profissionais extremamente qualificadas e atenciosas, que estão sempre em constante evolução para oferecer um atendimento único para cada criança!",
      },
      {
        name: "Lucas José",
        emoji: "👨",
        stars: 5,
        text: "Excelente ambiente, moderno e muito acolhedor. O consultório é lindo e passa total confiança, mas o grande diferencial são as profissionais, que são incríveis e muito bem capacitadas. Um lugar de confiança para quem precisa do melhor cuidado na fisioterapia infantil. Recomendo!",
      },
    ],
  },
  faq: {
    eyebrow: "Dúvidas Frequentes",
    title: "Perguntas sobre fisioterapia pediátrica em Franca-SP",
    subtitle:
      "Reunimos as respostas mais comuns para ajudar sua família a dar o próximo passo com segurança.",
    items: [
      {
        question: "Como saber se meu filho precisa de fisioterapia pediátrica?",
        answer:
          "Sinais como atraso para sentar, engatinhar ou andar, assimetrias posturais, torcicolo, prematuridade e dificuldades motoras podem indicar necessidade de avaliação com fisioterapeuta pediátrico.",
      },
      {
        question: "A LUNA atende apenas em Franca-SP?",
        answer:
          "A clínica fica em Franca-SP e recebe famílias da cidade e da região. O primeiro passo é agendar uma avaliação para entendermos as necessidades da criança.",
      },
      {
        question: "Quais casos vocês atendem na fisioterapia infantil?",
        answer:
          "Atendemos estimulação precoce, atraso motor, assimetrias cranianas e posturais, torcicolo congênito e outras demandas do desenvolvimento neuropsicomotor.",
      },
      {
        question: "Como funciona o agendamento da avaliação?",
        answer:
          "Você pode agendar pelo WhatsApp ou pelo formulário do site. A equipe entra em contato para confirmar horário e orientar os documentos necessários.",
      },
    ],
  },
  cta: {
    icon: "🌙",
    title: "O desenvolvimento do seu filho começa com *um passo*",
    text: "Agende a avaliação inicial e deixe que a LUNA cuide do desenvolvimento do seu pequeno com todo o respeito e carinho que ele merece.",
    primaryCta: "Falar pelo WhatsApp",
    secondaryCta: "Enviar mensagem",
    note: "Respondemos em até 24 horas • Sem compromisso",
  },
  contact: {
    eyebrow: "Fale com a gente",
    title: "Estamos aqui para *te ouvir*",
    subtitle:
      "Tem dúvidas? Quer saber se seu filho precisa de acompanhamento? Entre em contato — adoramos conversar com as famílias.",
    formTitle: "Envie uma mensagem",
    formText: "Preencha o formulário para recebermos por e-mail.",
  },
};
