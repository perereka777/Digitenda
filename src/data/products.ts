import type { Category, Product } from "../types";

/**
 * Catálogo DIGITENDA — 47 ofertas reais extraídas dos anúncios Mercado Livre (links meli.la).
 * Fonte: card em destaque de cada link + PDP oficial do anúncio (nome, preço, preço anterior,
 * parcelamento, nota, avaliações, descrição integral, ficha técnica e galeria de fotos).
 * Fotos baixadas para public/images/products/ para não depender de hotlink do CDN.
 *
 * Revisão de preços e disponibilidade: os valores mudam no marketplace. Para atualizar,
 * reler os 47 links meli.la e regerar este arquivo + as imagens locais.
 * Os vínculos de redirecionamento e UTM ficam isolados em src/config/commerce.ts.
 */

export const categories: Category[] = [
  {
    id: "casa-organizacao",
    slug: "casa-organizacao",
    name: "Casa & Organização",
    shortName: "Casa",
    description: "Soluções práticas para organizar, iluminar e cuidar dos ambientes.",
    image: "/images/categories/casa-organizacao.jpg",
    imageAlt: "Ambiente residencial organizado em tons neutros",
  },
  {
    id: "tech-acessorios",
    slug: "tech-acessorios",
    name: "Tech & Acessórios",
    shortName: "Tech",
    description: "Periféricos, áudio e acessórios úteis para estudo e trabalho.",
    image: "/images/categories/tech-acessorios.jpg",
    imageAlt: "Mesa de trabalho com notebooks, periféricos e acessórios tech",
  },
  {
    id: "dia-a-dia",
    slug: "dia-a-dia",
    name: "Dia a Dia",
    shortName: "Dia a Dia",
    description: "Itens de rotina escolhidos pela durabilidade e praticidade.",
    image: "/images/categories/dia-a-dia.jpg",
    imageAlt: "Planejamento da rotina com agenda e itens do dia a dia",
  },
];

export function getCategoryName(categoryId: string): string {
  return categories.find((c) => c.id === categoryId)?.name ?? "Curadoria";
}

export const products: Product[] = [
  {
    id: "prod-fone-tws",
    sku: "DIG-TECH-001",
    slug: "fone-bluetooth-tws-case",
    name: "Fone Ouvido Bluetooth 5.4 Sem Fio Portatil Estojo De Carregamento Anti Ruido Resistente a agua Compatível Com Ios Samsung Galaxy Android Tws Wireless Air Premium Microfone Touch Marca Pro Phone See",
    shortDescription: "Fone de ouvido Bluetooth 5.4 sem fio com estojo de carregamento, microfone integrado e resistência à água, marca Pro Phone See.",
    description: `AVISO LEGAL: A marca PRO PHONE SEE é titular exclusiva deste catálogo (MLB58519492) e encontra-se regularmente registrada no Instituto Nacional da Propriedade Industrial (INPI), sob a Classificação Internacional de Nice – NCL (12), Classe 09, Registro nº 930705750, nos termos da Lei nº 9.279/96. Qualquer ato que vise à apropriação, descaracterização da titularidade ou restrição indevida do uso desta marca, por qualquer meio, configura violação marcária, concorrência desleal e má-fé, sujeitando o infrator às medidas judiciais cabíveis, inclusive indenização por perdas e danos.
Quer liberdade para ouvir música, atender chamadas e viver com estilo sem fios atrapalhando?
O Fone de Ouvido Bluetooth é a escolha perfeita para quem busca praticidade, conforto e som potente em um design moderno e ergonômico. Com conexão sem fio via Bluetooth, ele oferece estabilidade de sinal e compatibilidade com diversos dispositivos, garantindo uma experiência de áudio clara e envolvente. Seu design leve e anatômico proporciona conforto mesmo após horas de uso, sendo ideal para o dia a dia, esportes e viagens.
CARACTERÍSTICAS DE DESTAQUE:
• Som estéreo claro, com graves definidos e agudos equilibrados
• Conectividade Bluetooth estável e rápida
• Microfone integrado para chamadas com clareza
• Marca: Pro Phone See® – Marca Fundadora do Catálogo – Marca registrada no INPI | NCL (12) – Classe 09 | Registro nº 930705750 | Catálogo MLB58519492
• Design ergonômico e confortável para uso prolongado
• Leve e portátil, fácil de transportar
• Controles de música e chamadas diretamente no fone
• Compatível com smartphones, tablets, notebooks e outros dispositivos Bluetooth
COMPATIBILIDADE:
• Sistemas: Android, iOS, Windows, macOS
• Dispositivos: Smartphones, tablets, notebooks, PCs e outros com Bluetooth
• Conexão: Sem fio via Bluetooth
PERGUNTAS FREQUENTES (FAQ):
1. Precisa instalar algum aplicativo?
Não. Basta parear via Bluetooth e começar a usar.
2. Funciona em qualquer celular?
Sim, é compatível com qualquer dispositivo que tenha Bluetooth.
3. É bom para esportes e treinos?
Sim, o design leve e anatômico garante firmeza e conforto.
4. O fone é recarregável?
Sim, possui bateria interna com autonomia média de 3 a 5 horas de uso (varia conforme volume e utilização).
DIFERENCIAIS DO PRODUTO:
• Compacto, leve e confortável
• Som potente e estéreo de qualidade
• Bateria recarregável de longa duração para o dia a dia
• Microfone embutido para chamadas nítidas
• Compatível com diversos dispositivos sem fio
CUIDADOS E MANUTENÇÃO:
• Evite contato com líquidos e umidade
• Limpe apenas com pano seco e macio
• Não exponha à luz solar direta por longos períodos
• Guarde em local seco quando não estiver em uso
ESPECIFICAÇÕES TÉCNICAS :
• Conectividade: Bluetooth
• Autonomia: 3 a 5 horas de uso contínuo
• Alcance: até 10 metros
• Sensibilidade: 95 ± 3 dB
• Impedância: 32
• Frequência de resposta: 20Hz ~ 20kHz
• Material: ABS resistente
• Peso: ~180g (produto) / ~250g (com caixa)
O QUE VEM NA EMBALAGEM:
1x Fone de Ouvido Bluetooth
1x Cabo USB para carregamento
1x Manual de uso básico
Prático, potente e confortável.
O Fone de Ouvido Bluetooth é a escolha certa para quem busca liberdade, som de qualidade e Estilo no dia a dia.
Autorização do titular: para este catálogo, somente o vendedor Mercado Livre ID 426308070 está autorizado pelo titular a utilizar a marca PRO PHONE SEE®; qualquer utilização por terceiros é indevida e sujeita a medidas cabíveis.`,
    highlights: [
      "Conexão Bluetooth 5.4 estável e pareamento sem instalar aplicativo",
      "Estojo de carregamento portátil incluso",
      "Microfone integrado e controles de música e chamadas no fone",
      "Bateria recarregável com autonomia média de 3 a 5 horas de uso",
      "Compatível com Android, iOS, Windows e macOS",
    ],
    categoryId: "tech-acessorios",
    price: 49.7,
    compareAtPrice: 78.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-fone-tws-1.jpg", alt: "Fone Ouvido Bluetooth 5.4 Sem Fio Portatil Estojo De Carregamento Anti Ruido Resistente a agua Compatível Com Ios Samsung Galaxy Android Tws Wireless Air Premium Microfone Touch Marca Pro Phone See — imagem 1" },
      { src: "/images/products/meli-prod-fone-tws-2.jpg", alt: "Fone Ouvido Bluetooth 5.4 Sem Fio Portatil Estojo De Carregamento Anti Ruido Resistente a agua Compatível Com Ios Samsung Galaxy Android Tws Wireless Air Premium Microfone Touch Marca Pro Phone See — imagem 2" },
      { src: "/images/products/meli-prod-fone-tws-3.jpg", alt: "Fone Ouvido Bluetooth 5.4 Sem Fio Portatil Estojo De Carregamento Anti Ruido Resistente a agua Compatível Com Ios Samsung Galaxy Android Tws Wireless Air Premium Microfone Touch Marca Pro Phone See — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: false,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 23142,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Pro Phone See (registro INPI nº 930705750, Classe 09)" },
      { label: "Conexão", value: "Bluetooth 5.4 sem fio" },
      { label: "Estojo", value: "Estojo de carregamento portátil incluso" },
      { label: "Microfone", value: "Integrado para chamadas" },
      { label: "Bateria", value: "Recarregável, autonomia média de 3 a 5 horas (varia conforme volume e uso)" },
      { label: "Compatibilidade", value: "Android, iOS, Windows, macOS e dispositivos Bluetooth" },
      { label: "Resistência", value: "Resistente à água (conforme anúncio)" },
    ],
    curationNote: "Anúncio Pro Phone See com 37% OFF sobre o preço anterior; frete grátis, envio Full e loja oficial indicados no anúncio.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["fone", "bluetooth", "5.4", "tws", "auricular", "earbuds", "musica", "chamadas", "sem fio", "pro phone see", "estojo"],
  },
  {
    id: "prod-mouse-wireless",
    sku: "DIG-TECH-003",
    slug: "mouse-sem-fio-ergonomico",
    name: "Mouse Sem Fio Bluetooth Ergonomico Gamer Recarregavel 2.4G + BT Duplo Modo 1600 DPI Bateria 600mAh Longa Duracao Portatil Leve Para Windows7/8/9/10/11 - Branco",
    shortDescription: "Mouse ergonômico recarregável Basike Ba-MOU393 com conexão dupla Bluetooth e 2.4GHz, 3 níveis de DPI e bateria de 600mAh.",
    description: `Mouse Sem Fio Bluetooth Ergonomico Gamer Recarregavel 2.4G Duplo Modo 1600 DPI - Basike Ba-MOU393
Trabalhe, estude e jogue com muito mais conforto e praticidade. O mouse sem fio ergonômico e recarregável Basike oferece conexão dupla Bluetooth e 2.4G, bateria de longa duração e precisão ajustável — tudo em um só dispositivo.
CONEXÃO DUPLA (BT + 2.4GHz)
Altere facilmente entre Bluetooth e o receptor USB de 2.4GHz. Compatível com Windows, macOS e Android — perfeito para PC, notebook e tablet.
DESIGN ERGONÔMICO E CONFORTÁVEL
Corpo curvado com apoio para o polegar e curvas ideais para longas horas de uso, seja no trabalho, nos estudos ou nos jogos. Mais estabilidade, sem deslizamentos e muito confortável.
BATERIA RECARREGÁVEL 600mAh
Mouse gamer recarregável com bateria de longa duração e carregamento rápido via USB-C. Sem pilhas — basta recarregar e continuar usando.
PRECISÃO COM DPI AJUSTÁVEL
3 níveis de sensibilidade: 800 / 1000 / 1600 DPI — do uso diário aos jogos e-sports.
ULTRA LEVE E PORTÁTIL
Apenas 90g. Mouse portátil, perfeito para levar na mochila e usar onde quiser.
CONTEÚDO DA EMBALAGEM:
1x Mouse Sem Fio Basike Ba-MOU393
1x Receptor USB 2.4G
1x Cabo de carregamento USB-C
ESPECIFICAÇÕES TÉCNICAS:
Modelo: Ba-MOU393
Conexão: Bluetooth + 2.4GHz
Resolução: 800 / 1000 / 1600 DPI
Bateria: 600mAh recarregável
Dimensões: 115 x 73 x 44 mm
Compatibilidade: Para Windows / macOS / Android`,
    highlights: [
      "Conexão dupla: Bluetooth e receptor USB 2.4GHz",
      "Bateria recarregável 600mAh com carregamento via USB-C",
      "3 níveis de sensibilidade: 800 / 1000 / 1600 DPI",
      "Design ergonômico de apenas 90g",
      "Compatível com Windows, macOS e Android",
    ],
    categoryId: "tech-acessorios",
    price: 78.89,
    compareAtPrice: 121.38,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-mouse-wireless-1.jpg", alt: "Mouse Sem Fio Bluetooth Ergonomico Gamer Recarregavel 2.4G + BT Duplo Modo 1600 DPI Bateria 600mAh Longa Duracao Portatil Leve Para Windows7/8/9/10/11 - Branco — imagem 1" },
      { src: "/images/products/meli-prod-mouse-wireless-2.jpg", alt: "Mouse Sem Fio Bluetooth Ergonomico Gamer Recarregavel 2.4G + BT Duplo Modo 1600 DPI Bateria 600mAh Longa Duracao Portatil Leve Para Windows7/8/9/10/11 - Branco — imagem 2" },
      { src: "/images/products/meli-prod-mouse-wireless-3.jpg", alt: "Mouse Sem Fio Bluetooth Ergonomico Gamer Recarregavel 2.4G + BT Duplo Modo 1600 DPI Bateria 600mAh Longa Duracao Portatil Leve Para Windows7/8/9/10/11 - Branco — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: false,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 14,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Basike Ba-MOU393" },
      { label: "Conexão", value: "Bluetooth + 2.4GHz (receptor USB incluso)" },
      { label: "Resolução", value: "800 / 1000 / 1600 DPI" },
      { label: "Bateria", value: "600mAh recarregável via USB-C" },
      { label: "Dimensões", value: "115 x 73 x 44 mm" },
      { label: "Peso", value: "90g" },
      { label: "Compatibilidade", value: "Windows / macOS / Android" },
      { label: "Conteúdo", value: "1x mouse, 1x receptor USB 2.4G, 1x cabo USB-C" },
    ],
    curationNote: "Anúncio com 35% OFF sobre o preço anterior; conexão dupla para alternar entre Bluetooth e 2.4GHz sem trocar de aparelho.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["mouse", "sem fio", "bluetooth", "ergonomico", "gamer", "recarregavel", "basike", "1600 dpi", "2.4g"],
  },
  {
    id: "prod-umidificador-difusor",
    sku: "DIG-HOME-003",
    slug: "umidificador-difusor-aromas",
    name: "Mini Umidificador Portátil De Ar Egg Uso Doméstico Pequeno",
    shortDescription: "Mini umidificador de ar ultrassônico portátil Egg, reservatório de 220 mL, operação silenciosa e função difusor de aromas.",
    description: `Transforme o ar do seu espaço com este umidificador compacto e silencioso, ideal para quem busca mais conforto no dia a dia. Seu design moderno combina com qualquer ambiente, enquanto a névoa suave melhora a sensação do ar de forma contínua.
Funcionamento silencioso
Design moderno e elegante
Fácil de usar
Ideal para casa e escritório
Perfeito para deixar seu ambiente mais agradável todos os dias.
OBS: Cor enviada de forma sortida conforme disponibilidade em estoque.
Garantia do vendedor: 90 dias`,
    highlights: [
      "Umidificador ultrassônico de funcionamento silencioso",
      "Reservatório de 220 mL",
      "Com difusor de aromas",
      "Filtro removível e voltagem bivolt",
      "Garantia do vendedor de 90 dias",
    ],
    categoryId: "casa-organizacao",
    price: 29.47,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-umidificador-difusor-1.jpg", alt: "Mini Umidificador Portátil De Ar Egg Uso Doméstico Pequeno — imagem 1" },
      { src: "/images/products/meli-prod-umidificador-difusor-2.jpg", alt: "Mini Umidificador Portátil De Ar Egg Uso Doméstico Pequeno — imagem 2" },
      { src: "/images/products/meli-prod-umidificador-difusor-3.jpg", alt: "Mini Umidificador Portátil De Ar Egg Uso Doméstico Pequeno — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.6,
    reviewCount: 3732,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / linha", value: "UMI / USB" },
      { label: "Tipo de produto", value: "Mini umidificador de ar ultrassônico USB portátil 250ml" },
      { label: "Capacidade do reservatório", value: "220 mL" },
      { label: "Com difusor de aromas", value: "Sim" },
      { label: "Com operação silenciosa", value: "Sim" },
      { label: "Com filtro removível", value: "Sim" },
      { label: "Temperatura do vapor", value: "Ambiente" },
      { label: "Voltagem da bateria", value: "Bivolt" },
      { label: "Cor", value: "Enviada sortida conforme disponibilidade em estoque" },
      { label: "Garantia", value: "90 dias do vendedor" },
    ],
    curationNote: "Anúncio classificado como mais vendido; a cor é enviada sortida conforme disponibilidade em estoque, informado pelo vendedor.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["umidificador", "ar", "egg", "portatil", "ultrassonico", "220 ml", "difusor", "silencioso", "usb"],
  },
  {
    id: "prod-garrafa-termica",
    sku: "DIG-DAY-001",
    slug: "garrafa-termica-inox-1l",
    name: "Garrafa Isotérmica Inox Vácuo Premium Antivazamento 1 Litro Chumbo",
    shortDescription: "Garrafa térmica isotérmica de inox 316 a vácuo, 1 litro, cor chumbo, com sistema antivazamento e pintura fosca.",
    description: `Envio No Mesmo Dia - Produto Original com Garantia e Nota Fiscal
Garrafa Térmica de Inox á Vácuo 1 LITRO - Qualidade Premium
Quer uma garrafa térmica com isolamento legítimo a vácuo com a mesma qualidade e durabilidade daquela marca famosa mas custando um quarto do preço? Esta garrafa é pra você!
Entenda rapidamente os diferenciais de qualidade deste produto:
1. ISOLAMENTO VERDADEIRO A VÁCUO: O segredo das garrafas térmicas de qualidade é o vácuo. É ele que faz com que as garrafas térmicas não percam temperatura, por isso é importante que a vedação á vácuo seja boa, não basta ser parede dupla, tem que ser selada á vácuo.
2. PRESERVA TEMPERATURA MUITO TEMPO: Devido a seu ótimo isolamento preserva por muito tempo tanto quente quanto frio.
Frio: Preserva 24 horas frio.
Quente: Preserva 3 horas muito quente, 6 horas quente e 12 horas morno.
3. MATERIAL NOBRE: É fabricada com dupla camada de INOX 316, o inox de melhor qualidade que existe e o mesmo utilizado nas garrafas das marcas famosas.
4. ANTIVASAMENTO: Possui um sistema antivazamento com silicone térmica.
5. DESIGN MODERNO: Seu lindo modelo, moderno e elegante é a prova que uma garrafa de qualidade não precisa ser feia. Possui o mesmo tipo de pintura fosca que as garrafas de marcas conhecidas que evita riscos e não descasca ou desbota.
Aproveite o valor promocional de lançamento e compre agora uma garrafa de qualidade por um preço muito abaixo do mercado.
Garantia de fábrica: 3 meses`,
    highlights: [
      "Isolamento verdadeiro a vácuo",
      "Dupla camada de inox 316",
      "Preserva frio por 24 horas; quente por 3h e morno por até 12h",
      "Sistema antivazamento com silicone térmica",
      "Pintura fosca resistente a riscos, sem descascar ou desbotar",
    ],
    categoryId: "dia-a-dia",
    price: 49.35,
    compareAtPrice: 66.7,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-garrafa-termica-1.jpg", alt: "Garrafa Isotérmica Inox Vácuo Premium Antivazamento 1 Litro Chumbo — imagem 1" },
      { src: "/images/products/meli-prod-garrafa-termica-2.jpg", alt: "Garrafa Isotérmica Inox Vácuo Premium Antivazamento 1 Litro Chumbo — imagem 2" },
      { src: "/images/products/meli-prod-garrafa-termica-3.jpg", alt: "Garrafa Isotérmica Inox Vácuo Premium Antivazamento 1 Litro Chumbo — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: false,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 2823,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Ravara" },
      { label: "Capacidade", value: "1 litro" },
      { label: "Material", value: "Dupla camada de inox 316" },
      { label: "Isolamento", value: "A vácuo" },
      { label: "Conservação", value: "Frio: 24h | Quente: 3h muito quente, 6h quente, 12h morno" },
      { label: "Vedação", value: "Sistema antivazamento com silicone térmica" },
      { label: "Acabamento", value: "Pintura fosca" },
      { label: "Cor", value: "Chumbo" },
      { label: "Garantia", value: "3 meses de fábrica" },
    ],
    curationNote: "Oferta com 26% OFF sobre o preço anterior; o fabricante informa garantia de fábrica de 3 meses.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["garrafa", "termica", "isotermica", "inox", "316", "vacuo", "1 litro", "chumbo", "ravara"],
  },
  {
    id: "prod-organizador-gaveta",
    sku: "DIG-HOME-001",
    slug: "kit-organizadores-gaveta",
    name: "Kit 7 Organizador Multiuso Modular Gaveta Rebirth Maquiagem",
    shortDescription: "Kit com 7 organizadores modulares de acrílico cristal Rebirth para gavetas, mesa, closet, cozinha e maquiagem.",
    description: `Organize seus espaços com eficiência utilizando o Kit 7 Organizador Multiuso Modular Gavetas Acrílico Cristal Rebirth. Ideal para manter tudo no lugar certo e facilitar a localização de objetos em diferentes ambientes da casa ou escritório. Utilize em:
- Gaveta de cozinha
- Mesa de estudos
- Closet
- Quarto
- Ferramentas
- Dispensa
- Maquiagem
- Escritório
Com tamanhos variados, a organização torna-se prática e adaptável a qualquer necessidade:
- 8,7x11,7x5,5 - 4 unidades
- 8,7x23,7x5,5 - 2 unidades
- 17,5x23,4x5,5 - 1 unidade
Feito em acrílico resistente, este kit proporciona uma solução durável para a organização do seu lar.`,
    highlights: [
      "7 peças modulares em acrílico resistente",
      "3 tamanhos para se adaptar a diferentes gavetas",
      "Uso em gaveta de cozinha, mesa de estudos, closet, quarto e escritório",
      "Acabamento cristal que facilita localizar objetos",
    ],
    categoryId: "casa-organizacao",
    price: 29.9,
    compareAtPrice: 59.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-organizador-gaveta-1.jpg", alt: "Kit 7 Organizador Multiuso Modular Gaveta Rebirth Maquiagem — imagem 1" },
      { src: "/images/products/meli-prod-organizador-gaveta-2.jpg", alt: "Kit 7 Organizador Multiuso Modular Gaveta Rebirth Maquiagem — imagem 2" },
      { src: "/images/products/meli-prod-organizador-gaveta-3.jpg", alt: "Kit 7 Organizador Multiuso Modular Gaveta Rebirth Maquiagem — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: false,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 3417,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Rebirth" },
      { label: "Material", value: "Acrílico resistente (cristal)" },
      { label: "Quantidade", value: "7 unidades" },
      { label: "Medida 1", value: "8,7 x 11,7 x 5,5 cm — 4 unidades" },
      { label: "Medida 2", value: "8,7 x 23,7 x 5,5 cm — 2 unidades" },
      { label: "Medida 3", value: "17,5 x 23,4 x 5,5 cm — 1 unidade" },
    ],
    curationNote: "Oferta com 50% OFF sobre o preço anterior; kit de 7 peças modulares conforme as medidas da descrição oficial.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["organizador", "gaveta", "kit 7", "acrilico", "cristal", "rebirth", "maquiagem", "modular"],
  },
  {
    id: "prod-luminaria-mesa",
    sku: "DIG-HOME-002",
    slug: "luminaria-mesa-articulada",
    name: "Luminária De Mesa Dapon Articulada Abajur Modelo Pixar Com Base e Garra Cor Preto",
    shortDescription: "Luminária de mesa articulada Dapon modelo Pixar, preta, com base e garra em C, braço ajustável e iluminação LED bivolt.",
    description: `Luminária De Mesa Dapon Articulada - Abajur Modelo Pixar
Ilumine seu espaço com a Luminária de Mesa Dapon Articulada, uma combinação perfeita de estilo e funcionalidade. Este abajur no modelo Pixar é ideal para quem busca uma iluminação flexível e eficiente, adaptando-se perfeitamente a qualquer ambiente, seja no escritório, na sala de leitura ou no quarto.
Especificações Técnicas:
Frequência: 50/60Hz
Voltagem: 110/220V Bivolt
Certificações: CE e RoHs
Suporte: Base e Garra
Peso Aproximado: 1,35kg
Cabo: 1,5m
Altura Máxima: Aproximadamente 68 centímetros
Design Flexível e Estável
Com seu braço articulado, você pode ajustar a luminária para direcionar a luz conforme desejar, proporcionando conforto visual. Sua base ponderada garante estabilidade, permitindo que a luminária permaneça firme em qualquer posição.
Controle Prático
O interruptor On/Off localizado no cabo facilita o uso diário, permitindo ligar e desligar a luz com apenas um toque.
Materiais de Alta Qualidade
Construída com material metálico resistente, a luminária Dapon não só é durável, mas também traz uma elegância ao seu espaço.
Garra e Base Inclusas
Acompanha uma garra em C, ideal para fixar a luminária em diferentes locais, economizando espaço e evitando marcas de desgaste.
Conteúdo da Embalagem:
1x Luminária de mesa Dapon
1x Base
1x Clip para prender na lateral da mesa`,
    highlights: [
      "Braço articulado para direcionar a luz conforme o uso",
      "Acompanha base ponderada e garra em C para fixar na mesa",
      "Interruptor On/Off localizado no cabo",
      "Estrutura metálica resistente",
      "Bivolt 110/220V, 50/60Hz",
    ],
    categoryId: "casa-organizacao",
    price: 73.38,
    compareAtPrice: 109.9,
    maxInstallments: 1,
    installmentLabel: "R$ 73,38 no Pix · ou R$ 78,90 em outros meios",
    images: [
      { src: "/images/products/meli-prod-luminaria-mesa-1.jpg", alt: "Luminária De Mesa Dapon Articulada Abajur Modelo Pixar Com Base e Garra Cor Preto — imagem 1" },
      { src: "/images/products/meli-prod-luminaria-mesa-2.jpg", alt: "Luminária De Mesa Dapon Articulada Abajur Modelo Pixar Com Base e Garra Cor Preto — imagem 2" },
      { src: "/images/products/meli-prod-luminaria-mesa-3.jpg", alt: "Luminária De Mesa Dapon Articulada Abajur Modelo Pixar Com Base e Garra Cor Preto — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: false,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 15217,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Dapon AT-1002" },
      { label: "Cor", value: "Preto" },
      { label: "Tecnologia", value: "LED" },
      { label: "Voltagem", value: "110/220V Bivolt (50/60Hz)" },
      { label: "Altura total", value: "68 cm" },
      { label: "Diâmetro / largura", value: "15 cm" },
      { label: "Material", value: "Estrutura de metal e tela de alumínio" },
      { label: "Suporte", value: "Base e garra em C inclusas" },
      { label: "Peso aproximado", value: "1,35 kg" },
      { label: "Cabo", value: "1,5m com interruptor On/Off" },
      { label: "Certificações", value: "CE e RoHs" },
    ],
    curationNote: "Preço de R$ 73,38 no Pix (ou R$ 78,90 em outros meios), com 33% OFF sobre o preço anterior exibido no anúncio.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["luminaria", "mesa", "articulada", "dapon", "abajur", "pixar", "bivolt", "garra", "led"],
  },
  {
    id: "prod-mochila-urbana",
    sku: "DIG-DAY-002",
    slug: "mochila-urbana-impermeavel",
    name: "Mochila Viagem Impermeavel Executiva Grande Para Notebook Cor Cinza Desenho do tecido Liso",
    shortDescription: "Mochila executiva grande para viagem e notebook, impermeável, cor cinza, com fechamento seguro e tecido liso.",
    description: `Aproveite para levar tudo o que você precisa para passar um tempo fora de casa. Escolha o melhor produto que se adapte ao que você procura, sempre buscando qualidade e praticidade para aproveitar todos os seus planos.
Versatilidade e conforto
Use essa mochila para viajar e caminhar por onde quiser com tudo o que você precisa. É o complemento ideal para descobrir novos destinos.
Segurança e tranquilidade
Com esse mecanismo, você poderá caminhar e viajar com a confiança de que suas coisas estão seguras. Aproveite seus passeios sem se preocupar com perder seus objetos mais valiosos.`,
    highlights: [
      "Tecido impermeável para viagens e uso diário",
      "Espaço para notebook e itens de viagem",
      "Mecanismo de fechamento para segurança dos pertences",
      "Cor cinza com tecido liso",
    ],
    categoryId: "dia-a-dia",
    price: 109.99,
    compareAtPrice: 249.98,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-mochila-urbana-1.jpg", alt: "Mochila Viagem Impermeavel Executiva Grande Para Notebook Cor Cinza Desenho do tecido Liso — imagem 1" },
      { src: "/images/products/meli-prod-mochila-urbana-2.jpg", alt: "Mochila Viagem Impermeavel Executiva Grande Para Notebook Cor Cinza Desenho do tecido Liso — imagem 2" },
      { src: "/images/products/meli-prod-mochila-urbana-3.jpg", alt: "Mochila Viagem Impermeavel Executiva Grande Para Notebook Cor Cinza Desenho do tecido Liso — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: false,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 1845,
    stockStatus: "in_stock",
    specs: [
      { label: "Uso", value: "Viagem, caminhada e dia a dia" },
      { label: "Compartimento", value: "Para notebook" },
      { label: "Material", value: "Tecido impermeável" },
      { label: "Cor", value: "Cinza" },
      { label: "Desenho do tecido", value: "Liso" },
    ],
    curationNote: "Anúncio classificado como mais vendido, com 56% OFF sobre o preço anterior exibido no Mercado Livre.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["mochila", "viagem", "impermeavel", "executiva", "notebook", "cinza", "grande"],
  },
  {
    id: "prod-caixa-som",
    sku: "DIG-TECH-004",
    slug: "caixa-som-bluetooth-portatil",
    name: "Caixa De Som Bluetooth A'gold 20w - À Prova D'àgua",
    shortDescription: "Caixa de som Bluetooth A'gold modelo SM 38, 20W, à prova d'água, com luzes LED, rádio FM e bateria recarregável.",
    description: `A Caixa de Som Alfa Gold, modelo SM 38, possui 20W de potência de saída, proporcionando áudio claro e envolvente. Com design portátil e elegante, é adequada para diversos ambientes.
O dispositivo conta com conectividade Bluetooth, luzes LED integradas e rádio FM. A bateria interna é recarregável, com autonomia de até 4 horas de reprodução e tempo de carregamento de 2 horas.
Compacta e leve, a estrutura facilita o transporte para viagens e encontros ao ar livre. O equipamento opera em voltagem 127/220v.
Aviso legal
• A duração da bateria depende do uso que se dê ao produto.`,
    highlights: [
      "20W de potência de saída",
      "Conectividade Bluetooth, luzes LED integradas e rádio FM",
      "Bateria interna recarregável com até 4 horas de reprodução",
      "Tempo de carregamento de 2 horas",
      "Opera em voltagem 127/220V",
    ],
    categoryId: "tech-acessorios",
    price: 118.88,
    maxInstallments: 4,
    installmentLabel: "4x de R$ 29,72 sem juros",
    images: [
      { src: "/images/products/meli-prod-caixa-som-1.jpg", alt: "Caixa De Som Bluetooth A'gold 20w - À Prova D'àgua — imagem 1" },
      { src: "/images/products/meli-prod-caixa-som-2.jpg", alt: "Caixa De Som Bluetooth A'gold 20w - À Prova D'àgua — imagem 2" },
      { src: "/images/products/meli-prod-caixa-som-3.jpg", alt: "Caixa De Som Bluetooth A'gold 20w - À Prova D'àgua — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: false,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 27,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "A'gold (Alfa Gold) SM 38" },
      { label: "Potência", value: "20W de saída" },
      { label: "Conectividade", value: "Bluetooth" },
      { label: "Recursos", value: "Luzes LED integradas e rádio FM" },
      { label: "Bateria", value: "Recarregável, até 4 horas de reprodução" },
      { label: "Carregamento", value: "2 horas" },
      { label: "Voltagem", value: "127/220V" },
    ],
    curationNote: "Preço de R$ 118,88 com parcelamento real de 4x de R$ 29,72 sem juros informado no anúncio.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["caixa de som", "bluetooth", "20w", "agold", "alfa gold", "sm 38", "prova d'agua", "led", "radio fm"],
  },
  {
    id: "prod-teclado-mecanico",
    sku: "DIG-TECH-002",
    slug: "teclado-mecanico-compacto",
    name: "Teclado Mecanico Gamer 65% Pcyes Mecka Switch Red Black Vulcan",
    shortDescription: "Teclado mecânico gamer 65% Pcyes Mecka Black Vulcan, layout ABNT2 com 68 teclas, knob e switches Outemu Red.",
    description: `Teclado Mecânico 65% Mecka Black Vulcan
Layout Compacto 65% com 68 teclas e Knob.
Layout ABNT2.
Switches mecânicos Outemu Red.
Keycaps dual-color confeccionadas com o método double shot injection.
Iluminação Rainbow em blocos.
Anti-ghosting 100%.
Cabo removível USB de 1,8m (USB x Type C).
Medidas aproximadas do produto: 310 x 100 x 40 mm.
Medidas aproximadas da embalagem: 345 x 45 x 140 mm.`,
    highlights: [
      "Layout compacto 65% com 68 teclas e knob",
      "Switches mecânicos Outemu Red",
      "Keycaps dual-color fabricados por double shot injection",
      "Iluminação Rainbow em blocos e anti-ghosting 100%",
      "Cabo removível USB de 1,8m (USB x Type-C)",
    ],
    categoryId: "tech-acessorios",
    price: 133,
    compareAtPrice: 237,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-teclado-mecanico-1.jpg", alt: "Teclado Mecanico Gamer 65% Pcyes Mecka Switch Red Black Vulcan — imagem 1" },
      { src: "/images/products/meli-prod-teclado-mecanico-2.jpg", alt: "Teclado Mecanico Gamer 65% Pcyes Mecka Switch Red Black Vulcan — imagem 2" },
      { src: "/images/products/meli-prod-teclado-mecanico-3.jpg", alt: "Teclado Mecanico Gamer 65% Pcyes Mecka Switch Red Black Vulcan — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: false,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 110,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Pcyes Mecka Black Vulcan" },
      { label: "Layout", value: "Compacto 65%, 68 teclas e knob, ABNT2" },
      { label: "Switches", value: "Mecânicos Outemu Red" },
      { label: "Keycaps", value: "Dual-color, método double shot injection" },
      { label: "Iluminação", value: "Rainbow em blocos" },
      { label: "Anti-ghosting", value: "100%" },
      { label: "Cabo", value: "Removível USB de 1,8m (USB x Type-C)" },
      { label: "Dimensões", value: "Aproximadamente 310 x 100 x 40 mm" },
    ],
    curationNote: "Anúncio com 43% OFF sobre o preço anterior; formato 65% com knob e layout ABNT2 conforme a descrição oficial.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["teclado", "mecanico", "gamer", "65%", "pcyes", "mecka", "outemu red", "abnt2", "vulcan"],
  },
  {
    id: "prod-smartwatch-partner",
    sku: "DIG-TECH-005",
    slug: "smartwatch-amoled-chamadas",
    name: "Smartwatch NOVANTE Rosa com Alexa e Chamadas Bluetooth, Tela AMOLED de 1.85\" para Esporte",
    shortDescription: "Smartwatch NOVANTE rosa com Alexa integrada, chamadas Bluetooth, tela AMOLED de 1,85\", resistência IP68 e monitor cardíaco e SpO2.",
    description: `Presente perfeito para este Natal!
Época de presentear quem amamos! Este Natal, escolha um smartwatch NOVANTE: esportes,notificações, assistente de voz e acompanhamento de saúde. Um presente moderno, útil e que vai ser usado todos os dias.
Estilo e Inteligência para a Elite Urbana: Seu Smartwatch Esportivo de Design Curvo
Relógio Inteligente Smartwatch Alexa Chamadas Bluetooth NOVANTE Rosa Digital Feminino Masculino Esportivo Notificações Instantâneas Agua IP68 350mAh 1.85 AMOLED Codificador Monitor Cardíaco Spo2
No caminho para o trabalho pela movimentada Avenida Paulista, você já imaginou dizer apenas "Alexa, toque meu podcast favorito" e ter seu relógio organizando a manhã para você? Durante uma reunião importante, não gostaria de atender aquela ligação crucial com um simples gesto, sem precisar procurar o celular na bolsa? Da academia pela manhã ao escritório à noite, das explorações urbanas de fim de semana ao gerenciamento diário da saúde, você precisa de mais que um relógio: precisa de um parceiro inteligente que una design moderno, tecnologia de ponta e cuidado com o bem-estar. Este smartwatch de design curvo e sofisticado foi criado sob medida para você.
Por que ele é a escolha ideal para a elite urbana?
1.Pergunta: Como liberar as mãos e acessar informações e controlar dispositivos de forma eficiente na correria do dia a dia?
Resposta: Com o assistente de voz Amazon Alexa integrado, você realiza tarefas como tocar música, consultar a previsão do tempo, definir lembretes e controlar dispositivos inteligentes apenas com comandos de voz. Seja dirigindo, cozinhando ou se exercitando, um simples comando para a Alexa traz eficiência e conveniência para o seu momento.
2.Pergunta: Como não perder chamadas importantes durante reuniões ou treinos, mantendo a discrição e o profissionalismo?
Resposta: O relógio suporta chamadas via Bluetooth, com microfone e alto-falante de alta sensibilidade. Atenda ou faça ligações diretamente do pulso, consulte o histórico de chamadas e use o discador. A comunicação flui com elegância, mesmo com as mãos ocupadas.
Detalhes das Principais Vantagens do Produto
1.Assistente de Voz Inteligente: Alexa Integrada
Com a Alexa integrada, acesse informações, controle funções do relógio, toque música, consulte o clima e muito mais por comandos de voz. A experiência "mãos-livres" torna seu dia a dia mais produtivo.
2.Chamadas Bluetooth Descomplicadas
Atenda e faça chamadas diretamente do relógio. Microfone, alto-falante, discador e histórico de chamadas garantem que você nunca perca uma comunicação importante, esteja onde estiver.
3.Notificações de Apps e Mensagens
Receba alertas de mensagens de texto (SMS) e notificações de diversos aplicativos diretamente no pulso. Visualize informações cruciais rapidamente e mantenha-se conectado sem esforço.
4.Tela Grande e Experiência Fluida
Tela AMOLED de 1,85 polegadas com resolução 320x385, suporte a 16 bits de cor e taxa de atualização de 40FPS para uma navegação suave. O design curso e moderno chama a atenção em qualquer ocasião.
5.GPS Integrado
GPS integrado (conectado ao celular) para registrar com precisão seus percursos de corrida, caminhada e ciclismo. Explore novas rotas e acompanhe seu desempenho com dados confiáveis.
6.Ferramentas Práticas: Previsão do Tempo e Mais
Acompanhe a previsão do tempo para planejar seus compromissos. Controle de música, calendário, calculadora, jogos casuais, controle de câmera e localizador de celular são algumas das utilidades que facilitam seu dia.
7.Música Local: Download e Reprodução Offline
Baixe suas músicas favoritas e ouça-as diretamente do relógio via fones de ouvido Bluetooth. Desfrute de sua trilha sonora durante corridas ou deslocamentos sem precisar carregar o celular.
8.Resistência à Água Confiável: IP68
Classificação IP68: resistente ao suor, respingos, chuva e até mesmo para natação. Use-o com tranquilidade em todas as situações, do dia a dia aos esportes aquáticos.
9.Mais de 100 Modos de Esporte e Suporte Profissional para Corrida
Oferece 12 modos padrão, com possibilidade de alternar entre mais de 100 opções. Inclui planos e programas de corrida para elevar seu desempenho. Compatível com Strava para sincronizar dados com a comunidade global.
10.Monitoramento Completo da Saúde 24 Horas por Dia
Monitore continuamente frequência cardíaca (precisão superior a 95%), oxigenação sanguínea (SpO2) com alerta de baixo oxigênio, nível de estresse com alerta, e qualidade do sono. Acompanhamento do ciclo menstrual e exercícios respiratórios. Alertas de frequência cardíaca muito alta ou baixa. Adaptado para todos os tons de pele.
11.Bateria de Longa Duração
Bateria de 350mAh oferece autonomia de 5 a 7 dias em cenários de uso com chamadas Bluetooth. Carregamento magnético rápido em cerca de 2,5 horas (25°C). Chega de se preocupar com recargas diárias.
12.Mostradores Personalizáveis e Experiência Enriqueceda
Um mostrador local + 4 na nuvem, totalizando mais de 100 opções de mostradores na nuvem. O app oferece mais de 100 estilos: esportivos, digitais, minimalistas, mecânicos e muito mais. A coroa rotativa proporciona uma interação mais rica e intuitiva.
SmartwatchRelógio PretoGPS AutônomoInteligenteBluetoothEsportivosmartwatch inteligenterelogio smartwatchrelogio smartwatch redondorelogio digitalrelogio digital femininosmartwatch masculinosmartbandpulseira para smartwatch
Controle de música Spotify no pulso:
Conectado ao celular por Bluetooth, o relógio permite pausar, avançar ou voltar faixas e ajustar o volume do Spotify direto no pulso, sem precisar pegar o celular.
Sincronização com Strava:
Vincule uma vez. Ao final do treino, seus dados vão automaticamente para o Strava.
Especificações Técnicas e Conteúdo da Embalagem
1.Especificações Principais
-Tela: AMOLED de 1,85", resolução 320x385, 16 bits de cor, 40FPS
-Bateria: 350mAh, autonomia de 5 a 7 dias (com chamadas Bluetooth)
-Resistência à Água: IP68
-Bluetooth: BLE 5.3
-Recursos Integrados: Assistente de voz Alexa, GPS (conectado ao celular), armazenamento e reprodução de música local
2.Saúde e Esporte
-Monitoramento de Saúde: Frequência cardíaca 24h (95%+ precisão), SpO2, estresse, sono, ciclo menstrual, exercícios respiratórios
-Modos de Esporte: 12 padrão, 100+ opções (alternáveis)
-Reconhecimento Automático de Atividades: Caminhada, corrida, elíptico, remo (com ícones animados)
-Programas de Corrida: Planos e treinos personalizados
-Compatível com Strava
3.Funções Inteligentes
-Assistente de Voz: Alexa integrada
-Comunicação: Chamadas Bluetooth, histórico de chamadas, notificações de SMS
-Ferramentas Úteis: Previsão do tempo, controle de música, calendário, calculadora, jogos casuais, controle de câmera, localizador de celular
-Alertas Multifuncionais: Chamadas, SMS, notificações de apps
4.Sistemas Compatíveis
-Android 6.0 ou superior, iOS 12.0 ou superior
5.Conteúdo da Embalagem
-Smartwatch, cabo de carregamento magnético, manual de instruções
-Compre agora e ganhe uma pulseira de relógio trançada grátis.
Adquira agora e deixe que este smartwatch de design curvo, com Alexa integrada, música offline e monitoramento completo da saúde, seja o toque de inteligência e estilo na sua rotina de elite. Da sala de reuniões à academia, das ruas da cidade aos fins de semana ao ar livre, ele entende seus comandos e acompanha cada passo da sua jornada.
Declaração sobre diferentes níveis de impermeabilização:
- 3ATM: Resistente apenas a respingos, chuva e água ao lavar as mãos. Não use para nadar, no mar, banho quente, sauna, surfe ou mergulho. Não aperte os botões dentro da água.
-5ATM: Suporta contato curto com água doce rasa. Não é indicado para natação prolongada, água salgada, banho quente, sauna, surfe ou mergulho. Não aperte os botões dentro da água.
-IP68: Proteção contra poeira e imersão breve em água doce. Não significa que pode nadar, entrar no mar, banho quente, sauna, surfe ou mergulhar. Não aperte os botões dentro da água.
Se o relógio entrar em contato com água salgada ou sabão, enxágue com água limpa e seque imediatamente.
Danos por entrada de água não estão cobertos pela garantia.Impactos, rachaduras na carcaça ou apertar botões debaixo d'água comprometem a vedação.`,
    highlights: [
      "Assistente de voz Amazon Alexa integrado",
      "Chamadas Bluetooth com microfone, alto-falante, discador e histórico",
      "Tela AMOLED de 1,85\"",
      "Resistência à água IP68",
      "Bateria de 350mAh",
      "Monitor cardíaco e SpO2",
    ],
    categoryId: "tech-acessorios",
    price: 209.39,
    compareAtPrice: 599,
    maxInstallments: 12,
    installmentLabel: "12x de R$ 20,73",
    images: [
      { src: "/images/products/meli-prod-smartwatch-partner-1.jpg", alt: "Smartwatch NOVANTE Rosa com Alexa e Chamadas Bluetooth, Tela AMOLED de 1.85\" para Esporte — imagem 1" },
      { src: "/images/products/meli-prod-smartwatch-partner-2.jpg", alt: "Smartwatch NOVANTE Rosa com Alexa e Chamadas Bluetooth, Tela AMOLED de 1.85\" para Esporte — imagem 2" },
      { src: "/images/products/meli-prod-smartwatch-partner-3.jpg", alt: "Smartwatch NOVANTE Rosa com Alexa e Chamadas Bluetooth, Tela AMOLED de 1.85\" para Esporte — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: true,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 1690,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "NOVANTE" },
      { label: "Tela", value: "AMOLED de 1,85\"" },
      { label: "Assistente de voz", value: "Amazon Alexa integrada" },
      { label: "Chamadas", value: "Bluetooth, com microfone, alto-falante, discador e histórico" },
      { label: "Resistência à água", value: "IP68" },
      { label: "Bateria", value: "350mAh" },
      { label: "Monitoramento", value: "Monitor cardíaco e SpO2" },
      { label: "Cor", value: "Rosa" },
    ],
    curationNote: "Anúncio com 65% OFF sobre o preço anterior; parcelamento de 12x de R$ 20,73 informado no card do Mercado Livre.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["smartwatch", "novante", "alexa", "amoled", "chamadas", "bluetooth", "ip68", "spo2", "rosa"],
  },
  {
    id: "prod-bolsa-termica",
    sku: "DIG-DAY-003",
    slug: "bolsa-termica-marmita",
    name: "Bolsa Térmica Fitness Master Black Multiuso Porta Marmita Frasqueira Everbags Preto",
    shortDescription: "Bolsa térmica Everbags Fitness Master Black para até 4 refeições, 7 L, isolamento em espuma PAC e alça de ombro regulável.",
    description: `Bolsa Térmica Master Everbags
As refeições e bebidas são transportadas em um recipiente com capacidade térmica e higiene adequada. A Bolsa Térmica Master mantém a conservação de alimentos e bebidas, contando com aberturas práticas para o uso diário.
CARACTERÍSTICAS:
• Capacidade: até 4 refeições.
• Revestimento Externo: Tecido Oxford na cor Preto, zíper Preto.
• Revestimento Interno: Espuma PAC de isolamento térmico, revestida de folha de PVC.
• Bolsos Laterais com zíper: adequados para barras de cereais e objetos pessoais.
• Bolso frontal com zíper: ideal para talheres e itens de higiene.
• Transporte: alça de ombro regulável e alça de mão acolchoada.
Medidas Aproximadas:
• Altura: 21 cm
• Largura: 22 cm
• Profundidade: 15 cm
• Peso: 310 gramas
• Capacidade: 7 L
OBSERVAÇÕES TÉCNICAS:
Ao transportar alimentos congelados ou muito frios por um longo período, pode ocorrer umidade no revestimento externo, característica que não danifica o produto.
TEMPO DE CONSERVAÇÃO:
O tempo de conservação indicado é de até 16 horas para alimentos previamente resfriados ou congelados, considerando o período até atingirem 20 graus. Para alimentos aquecidos, o uso recomendado é de até 3 horas. O tempo pode variar conforme fatores externos, temperatura ambiente e modo de uso.
LIMPEZA E CUIDADOS:
• Evite transportar excesso de peso.
• Embale objetos com cantos cortantes.
• Utilize apenas pano úmido ou esponja com sabão neutro para a limpeza.
• Não utilize detergentes, secadores, máquinas secadoras ou lavadoras.
• Conserve em local seco e arejado.`,
    highlights: [
      "Capacidade para até 4 refeições (7 L)",
      "Isolamento em espuma PAC revestida de folha de PVC",
      "Até 16 horas para alimentos resfriados ou congelados; até 3 horas para aquecidos",
      "Bolsos laterais e frontal com zíper",
      "Alça de ombro regulável e alça de mão acolchoada",
    ],
    categoryId: "dia-a-dia",
    price: 69.2,
    compareAtPrice: 78.9,
    maxInstallments: 3,
    installmentLabel: "3x de R$ 23,07 sem juros",
    images: [
      { src: "/images/products/meli-prod-bolsa-termica-1.jpg", alt: "Bolsa Térmica Fitness Master Black Multiuso Porta Marmita Frasqueira Everbags Preto — imagem 1" },
      { src: "/images/products/meli-prod-bolsa-termica-2.jpg", alt: "Bolsa Térmica Fitness Master Black Multiuso Porta Marmita Frasqueira Everbags Preto — imagem 2" },
      { src: "/images/products/meli-prod-bolsa-termica-3.jpg", alt: "Bolsa Térmica Fitness Master Black Multiuso Porta Marmita Frasqueira Everbags Preto — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 14690,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Everbags Fitness Master Black" },
      { label: "Capacidade", value: "Até 4 refeições / 7 L" },
      { label: "Revestimento externo", value: "Tecido Oxford preto com zíper preto" },
      { label: "Revestimento interno", value: "Espuma PAC de isolamento térmico revestida de folha de PVC" },
      { label: "Bolsos", value: "2 laterais e 1 frontal, todos com zíper" },
      { label: "Transporte", value: "Alça de ombro regulável e alça de mão acolchoada" },
      { label: "Medidas", value: "21 cm (A) x 22 cm (L) x 15 cm (P)" },
      { label: "Peso", value: "310 gramas" },
      { label: "Conservação", value: "Até 16h para resfriados/congelados; até 3h para aquecidos" },
    ],
    curationNote: "Anúncio com 12% OFF e parcelamento de 3x de R$ 23,07 sem juros, com medidas e tempo de conservação informados pelo fabricante.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["bolsa termica", "marmita", "everbags", "fitness master", "7l", "porta marmita", "frasqueira"],
  },
  {
    id: "prod-planner-semanal",
    sku: "DIG-DAY-004",
    slug: "planner-semanal-visao-mensal-semanal",
    name: "Planner Semanal Sem Data - Visão Mensal E Visão Semanal",
    shortDescription: "Planner semanal sem data e capa dura, 224 páginas em papel 90g, formato A5, com visão mensal e visão semanal, da Miolo Print.",
    description: `Bem-vindo ao seu novo parceiro na jornada da organização e realização pessoal! Apresentamos nosso incrível Planner Semanal Permanente, uma fusão perfeita entre funcionalidade, estilo e qualidade.
Feito com papel de alta gramatura (90g), cada página do nosso planner oferece uma experiência de escrita suave e macia, incentivando seus pensamentos e idéias a fluírem livremente. A capa dura, com um acabamento holográfico, não apenas protege suas páginas, mas também adiciona um toque de elegância e sofisticação ao seu dia a dia.
Com 224 páginas cuidadosamente projetadas, este planner vai além do básico. Oferecendo um calendário completo para os anos de 2025 e 2026, você terá uma visão clara dos seus compromissos futuros.
Organização é a chave para o sucesso, e nosso planner oferece todas as ferramentas necessárias. Desde seções para contatos e datas importantes até áreas dedicadas para metas e planejamento anual, você terá tudo o que precisa para alcançar seus objetivos de forma estratégica.
Mas não paramos por aí. Incluímos também recursos exclusivos para ajudá-lo a manter o equilíbrio e a perspectiva. Com a roda da vida, você poderá avaliar e melhorar diferentes áreas da sua vida!
Desenvolvido de maneira que aberto você consiga uma visão mensal ou semanal completa, garantindo seus planejamentos sempre visíveis e permitindo que esteja um passo a frente de seus agendamentos e compromissos.
Agora é a sua vez de transformar seus sonhos em realidade. Dê o próximo passo em direção ao sucesso pessoal e profissional com o nosso Planner Semanal. Não espere mais, comece a sua jornada hoje!
Garantia do vendedor: 7 dias`,
    highlights: [
      "224 páginas em papel de alta gramatura (90g)",
      "Capa dura com acabamento holográfico e encadernação Wire-O",
      "Aberto oferece visão mensal ou semanal completa",
      "Calendário completo para os anos de 2025 e 2026",
      "Seções de contatos, datas importantes, metas, planejamento anual e roda da vida",
    ],
    categoryId: "dia-a-dia",
    price: 39.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-planner-semanal-1.jpg", alt: "Planner Semanal Sem Data - Visão Mensal E Visão Semanal — imagem 1" },
      { src: "/images/products/meli-prod-planner-semanal-2.jpg", alt: "Planner Semanal Sem Data - Visão Mensal E Visão Semanal — imagem 2" },
      { src: "/images/products/meli-prod-planner-semanal-3.jpg", alt: "Planner Semanal Sem Data - Visão Mensal E Visão Semanal — imagem 3" },
    ],
    badges: ["curadoria"],
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 213,
    stockStatus: "in_stock",
    specs: [
      { label: "Fabricante", value: "Miolo Print" },
      { label: "Tipo de produto", value: "Agenda / planner semanal permanente, sem data" },
      { label: "Formato", value: "A5 — 21 cm x 15 cm" },
      { label: "Material da capa", value: "Capa dura" },
      { label: "Encadernação", value: "Wire-O" },
      { label: "Quantidade de folhas", value: "224" },
      { label: "Papel", value: "Alta gramatura (90g)" },
      { label: "É personalizado", value: "Não" },
      { label: "Garantia", value: "7 dias do vendedor" },
    ],
    curationNote: "Planner não datado com 224 páginas e visão mensal/semanal; garantia do vendedor de 7 dias informada no anúncio.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["planner", "semanal", "sem data", "visao mensal", "capa dura", "224 paginas", "a5", "miolo print", "organizacao"],
  },
  {
    id: "prod-aspirador-partner",
    sku: "DIG-HOME-004",
    slug: "aspirador-vertical-karcher-vcl-2",
    name: "Aspirador de Pó Vertical Karcher VCL 2 1000W 2 em 1 com Filtro HEPA 500ml Branco 127v",
    shortDescription: "Aspirador de pó vertical e de mão 2 em 1 Kärcher VCL 2, 1000W, filtro HEPA, reservatório de 500 mL, branco, 127V.",
    description: `O Aspirador de Pó Vertical 2 em 1 Kärcher VCL 2 transforma a limpeza do dia a dia em uma tarefa rápida e sem esforço. Com design ergonômico e alta potência de sucção, ele é ideal para quem busca praticidade para manter a casa sempre limpa, dos pisos aos cantinhos mais difíceis, sem levantar poeira e com muito mais agilidade.
Com 1000W de potência, o VCL 2 garante uma limpeza eficiente em pisos frios, tapetes e carpetes. Seu sistema 2 em 1 permite o uso como aspirador vertical ou portátil, oferecendo versatilidade para limpar desde o chão até móveis e estofados. Equipado com filtro HEPA, ele retém até 99,9% das impurezas, garantindo um ar mais puro dentro de casa. Compacto e leve, é fácil de usar, armazenar e ainda economiza tempo com alta performance.
Detalhes:
2 em 1: Aspirador Vertical e de Mão: Use como aspirador vertical para limpar pisos ou como aspirador de mão para superfícies como sofás, cortinas, estofados e até locais altos, como tetos, bibliotecas e armários.
Filtro HEPA: Eficiência superior na filtragem, eliminando vírus e bactérias, garantindo um ambiente mais saudável.
Praticidade e Facilidade de Uso: Montagem rápida e intuitiva. Além disso, sua estrutura leve e ergonômica aliada ao cabo elétrico de 5 metros proporciona mais mobilidade na rotina de limpeza.
Versatilidade na Limpeza Pesada: A turbina localizada na parte superior facilita a limpeza em locais de difícil acesso, como embaixo de móveis e camas, além de alcançar áreas elevadas, como tetos e armários.
Baixo Nível de Ruído: Desempenho eficiente com menor nível de ruído, garantindo mais conforto e tranquilidade durante o uso.
Reservatório Lavável: O reservatório de sujeira é removível e lavável, facilitando a manutenção do aspirador sem necessidade de contato direto com a sujeira.
Dados Técnicos:
Potência (W): 1000
Tensão: 127V
Filtro: HEPA
Capacidade do reservatório (ml): 500
Nível de ruído (dB): 89
Peso sem embalagem: 1,7 kg
Dimensões sem embalagem (C x L x A): 235 x 175 x 1200 mm
Dimensões com embalagem (C x L x A): 241 x 181 x 446 mm
Comprimento do cabo elétrico: 5 m
EAN: 7891374301472
NCM: 85081100
Itens Inclusos:
1 Aspirador de Pó Vertical Kärcher VCL 2
1 Filtro HEPA
1 Manual de Instruções
Certificações / Normas:
Norma IEC 60335-2-79
Portaria Inmetro: 371/2009`,
    highlights: [
      "2 em 1: aspirador vertical e aspirador de mão",
      "1000W de potência para pisos frios, tapetes e carpetes",
      "Filtro HEPA que retém até 99,9% das impurezas",
      "Reservatório removível e lavável de 500 mL",
      "Cabo elétrico de 5 metros",
      "Peso de 1,7 kg sem embalagem",
    ],
    categoryId: "casa-organizacao",
    price: 249,
    compareAtPrice: 399.9,
    maxInstallments: 12,
    installmentLabel: "12x de R$ 24,65",
    images: [
      { src: "/images/products/meli-prod-aspirador-partner-1.jpg", alt: "Aspirador de Pó Vertical Karcher VCL 2 1000W 2 em 1 com Filtro HEPA 500ml Branco 127v — imagem 1" },
      { src: "/images/products/meli-prod-aspirador-partner-2.jpg", alt: "Aspirador de Pó Vertical Karcher VCL 2 1000W 2 em 1 com Filtro HEPA 500ml Branco 127v — imagem 2" },
      { src: "/images/products/meli-prod-aspirador-partner-3.jpg", alt: "Aspirador de Pó Vertical Karcher VCL 2 1000W 2 em 1 com Filtro HEPA 500ml Branco 127v — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: false,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 7397,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Kärcher VCL 2" },
      { label: "Potência", value: "1000W" },
      { label: "Tensão", value: "127V" },
      { label: "Filtro", value: "HEPA" },
      { label: "Capacidade do reservatório", value: "500 mL" },
      { label: "Cor", value: "Branco" },
      { label: "Tipo", value: "Vertical/De mão, 2 em 1, sem saco" },
      { label: "Alimentação", value: "Corrente elétrica (com fio)" },
      { label: "Nível de ruído", value: "89 dB" },
      { label: "Peso sem embalagem", value: "1,7 kg" },
      { label: "Comprimento do cabo", value: "5 m" },
      { label: "Dimensões sem embalagem", value: "235 x 175 x 1200 mm" },
    ],
    curationNote: "Anúncio Kärcher com 37% OFF e parcelamento de 12x de R$ 24,65; versão 127V com cabo elétrico de 5 m.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["aspirador", "vertical", "karcher", "vcl 2", "1000w", "hepa", "2 em 1", "500ml", "127v"],
  },
  {
    id: "prod-link-1yzrF85",
    sku: "DIG-HOME-005",
    slug: "jogo-panelas-brinox-ceramic-life-6-pecas",
    name: "Brinox - Jogo de Panelas Antiaderente Ceramic Life 6 Peças Easy - Carbono",
    shortDescription: "Jogo de 6 panelas antiaderentes Brinox Ceramic Life Easy, revestimento cerâmico Pro-Ceramic Premium e Mineral Resist, cor carbono.",
    description: `Jogo de 6 panelas cerâmicas antiaderente Life Easy Brinox. Produtos de alta tecnologia que ampliam as possibilidades nas preparações culinárias. Mantenha seus pratos saudáveis e livres de metais pesados com o conjunto de panelas Life Easy Brinox, que conta com revestimentos internos cerâmicos Pro Ceramic Premium e Mineral Resist, exigindo menos óleo no preparo e proporcionando refeições mais saudáveis. As panelas, caçarolas e frigideiras possuem tecnologia que evita que os alimentos grudem e facilita a limpeza. O conjunto inclui uma panela com tampa de 16cm de diâmetro por 8,2 cm de altura e capacidade de 1,4L, uma panela com tampa de 18cm de diâmetro e 9,2 cm de altura com capacidade de 2,1 litros, uma caçarola com tampa de 20 cm por 9,5 cm com capacidade de 2,55 litros, uma tapioqueira de 22 cm de diâmetro com capacidade de 0,5 litros, uma frigideira de 20 cm de diâmetro com capacidade de 0,6 litros e um fervedor para 1,24 litros. Versáteis, as panelas foram projetadas para serem utilizadas em diversos tipos de fogões: gás, vitrocerâmico e elétrico.
EXCELENTE PROPRIEDADE ANTIADERENTE: O revestimento cerâmico Pro-Ceramic Premium oferece alta capacidade antiaderente, facilitando o cozimento dos alimentos sem grudar e a limpeza subsequente. A frigideira conta com revestimento Mineral Resist, que proporciona resistência extra a altas temperaturas.
SAUDÁVEL E LIVRE DE METAIS PESADOS: Os revestimentos internos cerâmicos Pro Ceramic Premium e Mineral Resist permitem cozinhar com menos óleo, contribuindo para uma alimentação mais saudável. Livres de PFOA e metais pesados, evitam a contaminação dos alimentos com elementos químicos nocivos.
DICA PARA MAIOR DURABILIDADE DO PRODUTO: Para otimizar o desempenho e prolongar a vida útil, antes do primeiro uso, recomenda-se untar a parte interna com óleo ou outra gordura e aquecer em fogo baixo. Após esfriar, descartar o conteúdo e lavar com água morna e sabão neutro, utilizando esponja macia.
Composição: Jogo de panelas 6 peças Ceramic Life Easy, incluindo 01 Panela com tampa de 16cm de diâmetro e 8,2 cm de altura e capacidade de 1,4L, 01 Panela com tampa de 18cm de diâmetro e 9,2 cm de altura com capacidade de 2,1 litros, 01 Caçarola com tampa de 20 cm por 9,5 cm com capacidade de 2,55 litros, 01 Tapioqueira de 22 cm de diâmetro com capacidade de 0,5 litros, 01 Frigideira de 20 cm de diâmetro com capacidade de 0,6 litros e 01 Fervedor para 1,24 litros.
SOBRE A MARCA: A Brinox é uma marca do Grupo Brinox, um dos principais fabricantes de utilidades domésticas no Brasil. Com um amplo portfólio de mais de 2.500 produtos, a empresa oferece itens como panelas, talheres, lixeiras e utensílios diversos para o lar.`,
    highlights: [
      "6 peças: panela com tampa 16cm, panela com tampa 18cm, caçarola com tampa 20cm, tapioqueira 22cm, frigideira 20cm e fervedor",
      "Revestimento interno cerâmico Pro-Ceramic Premium",
      "Frigideira com revestimento Mineral Resist para altas temperaturas",
      "Livre de PFOA e metais pesados, permite cozinhar com menos óleo",
      "Apto para fogões a gás, vitrocerâmico e elétrico; não indicado para indução",
      "Cabos de baquelite e apto para lava-louças",
    ],
    categoryId: "casa-organizacao",
    price: 289.99,
    compareAtPrice: 899.99,
    maxInstallments: 12,
    installmentLabel: "12x de R$ 28,37",
    images: [
      { src: "/images/products/meli-prod-link-1yzrF85-1.jpg", alt: "Brinox - Jogo de Panelas Antiaderente Ceramic Life 6 Peças Easy - Carbono — imagem 1" },
      { src: "/images/products/meli-prod-link-1yzrF85-2.jpg", alt: "Brinox - Jogo de Panelas Antiaderente Ceramic Life 6 Peças Easy - Carbono — imagem 2" },
      { src: "/images/products/meli-prod-link-1yzrF85-3.jpg", alt: "Brinox - Jogo de Panelas Antiaderente Ceramic Life 6 Peças Easy - Carbono — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 767,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Brinox Ceramic Life Easy" },
      { label: "Quantidade de peças", value: "6" },
      { label: "Cor", value: "Preto/Vermelho (carbono)" },
      { label: "Materiais", value: "Cerâmica" },
      { label: "Revestimento", value: "Pro-Ceramic Premium e Mineral Resist (frigideira)" },
      { label: "Material do cabo", value: "Baquelite" },
      { label: "Fogões compatíveis", value: "Gás, vitrocerâmico e elétrico (não adequado para indução)" },
      { label: "Lava-louças", value: "Apto" },
      { label: "Composição", value: "Panela 16cm c/ tampa (1,4L), panela 18cm c/ tampa (2,1L), caçarola 20cm c/ tampa (2,55L), tapioqueira 22cm (0,5L), frigideira 20cm (0,6L) e fervedor (1,24L)" },
    ],
    curationNote: "Oferta com 67% OFF sobre o preço anterior e parcelamento de 12x de R$ 28,37; anúncio vendido por Mimorada.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["panelas", "brinox", "ceramic life", "easy", "6 pecas", "antiaderente", "carbono", "ceramica", "jogo de panelas"],
  },
  {
    id: "prod-link-2Yi962f",
    sku: "DIG-TECH-018",
    slug: "controle-sem-fio-joystick-redfin-bluetooth-ps4-pc",
    name: "Controle Sem Fio Joystick REDFIN Bluetooth Compatível Para Ps4 Videogame Tv Samsung Pc P4 Ps 4 Manete Pc Gamer Tv Smart Controle Bluetooth Celular Headset Sem Fio Com P2 Marca Redfin",
    shortDescription: "Controle sem fio Redfin com Bluetooth, vibração, touchpad e entrada P2 para headset, compatível com PS4, PC e TV Smart.",
    description: `Contem:
1 Controle Sem Fio Multiuso Compatível Com Playstation 4 PS4 | PC | TV Smart | Bluetooth
Jogue com liberdade. Conecte com tudo.
Compatível com os principais dispositivos do mercado, este controle entrega praticidade, conforto e performance para quem exige mais na hora do jogo ou do entretenimento.
Compatibilidade ampla
Controle Genérico Compatível Com Playstation 4 PS4, computadores com Windows 7, 8, 10 e 11, TVs Smart e aparelhos Samsung com Bluetooth. Um único controle que atende todas as suas necessidades.
Conexão sem fio via Bluetooth
A liberdade que você merece. Basta emparelhar e começar a usar, sem a limitação de fios ou configurações complicadas.
Função de vibração realista
O controle vibra conforme a ação dos jogos, proporcionando uma experiência mais envolvente e dinâmica.
Touchpad integrado
Mais controle na palma da mão. Ideal para jogos que utilizam gestos ou comandos extras, e também para navegação em menus de forma intuitiva.
Design ergonômico e confortável
Pensado para sessões prolongadas, o formato anatômico se adapta bem às mãos e oferece conforto mesmo após horas de uso.
Uso versátil
Perfeito para quem alterna entre videogame, computador e TV. Um só dispositivo para controlar tudo com eficiência.
Mais economia, menos complicação
Evite o custo de comprar vários controles diferentes. Tenha um só que resolve tudo de forma prática.
Fácil de usar
Conectou, jogou. A configuração é rápida, simples e intuitiva para qualquer tipo de usuário.`,
    highlights: [
      "Compatível com PS4, Windows 7/8/10/11 e TVs Smart Samsung com Bluetooth",
      "Conexão sem fio via Bluetooth, sem instalação de aplicativo",
      "Função de vibração e touchpad integrado",
      "Entrada P2 para headset e design ergonômico para sessões longas",
    ],
    categoryId: "tech-acessorios",
    price: 59.9,
    compareAtPrice: 114.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-2Yi962f-1.jpg", alt: "Controle Sem Fio Joystick REDFIN Bluetooth Compatível Para Ps4 Videogame Tv Samsung Pc P4 Ps 4 Manete Pc Gamer Tv Smart Controle Bluetooth Celular Headset Sem Fio Com P2 Marca Redfin — imagem 1" },
      { src: "/images/products/meli-prod-link-2Yi962f-2.jpg", alt: "Controle Sem Fio Joystick REDFIN Bluetooth Compatível Para Ps4 Videogame Tv Samsung Pc P4 Ps 4 Manete Pc Gamer Tv Smart Controle Bluetooth Celular Headset Sem Fio Com P2 Marca Redfin — imagem 2" },
      { src: "/images/products/meli-prod-link-2Yi962f-3.jpg", alt: "Controle Sem Fio Joystick REDFIN Bluetooth Compatível Para Ps4 Videogame Tv Samsung Pc P4 Ps 4 Manete Pc Gamer Tv Smart Controle Bluetooth Celular Headset Sem Fio Com P2 Marca Redfin — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 55441,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Redfin" },
      { label: "Tipo", value: "Controle sem fio / joystick genérico" },
      { label: "Conexão", value: "Bluetooth sem fio" },
      { label: "Compatibilidade", value: "PlayStation 4 (PS4), Windows 7/8/10/11, TVs Smart e aparelhos Samsung com Bluetooth" },
      { label: "Recursos", value: "Vibração, touchpad integrado e entrada P2 para headset" },
      { label: "Conteúdo da embalagem", value: "1 controle sem fio multiuso" },
    ],
    curationNote: "Oferta com 47% OFF sobre o preço anterior; anúncio genérico Redfin para PS4, PC e TV Smart.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["controle", "joystick", "redfin", "bluetooth", "ps4", "pc", "manete", "sem fio", "gamer", "headset", "p2"],
  },
  {
    id: "prod-link-32doTyG",
    sku: "DIG-HOME-019",
    slug: "lavadora-alta-pressao-wap-wl-1800-1400w-1500psi",
    name: "Lavadora de Alta Pressão Compacta WAP WL 1800 1400W 1500PSI 360L/h 127V",
    shortDescription: "Lavadora de alta pressão WAP WL 1800, 1400W, 1500PSI, 360L/h, 127V, com bico regulável e Sistema Stop Total.",
    description: `LAVADORA DE ALTA PRESSÃO WAP WL 1800 1400W 1500PSI 127V AMARELA
A Lavadora de Alta Pressão WAP WL 1800 é a escolha ideal para quem busca praticidade, economia e alto desempenho na limpeza residencial. Compacta, portátil e potente, ela oferece 1400W de potência, 1500PSI de pressão e vazão máxima de 360L/h para facilitar a limpeza de carros, calçadas, paredes, jardins e outras superfícies do dia a dia.
POR QUE ESCOLHER A LAVADORA DE ALTA PRESSÃO WAP WL 1800?
• Limpeza eficiente e rápida: Com 1500PSI de pressão, ajuda a remover sujeiras com mais facilidade em diferentes tipos de superfícies.
• Compacta e fácil de guardar: Possui apenas 34 cm de altura, ocupando pouco espaço no armazenamento.
• Mais economia de água: Economiza até 80% de água em comparação com métodos tradicionais de limpeza.
• Ideal para uso residencial: Perfeita para limpeza de automóveis, calçadas, paredes, quintais, jardins e áreas externas.
• Bico regulável: Conta com jato leque para arrasto de sujeira e jato concentrado para áreas menores e limpezas localizadas.
• Sistema Stop Total: Desliga automaticamente o motor ao soltar o gatilho, ajudando a economizar energia, água e aumentar a vida útil do produto.
• Mais praticidade no uso: Possui engate rápido na pistola, alça com ajuste de altura e suportes para pistola, baioneta e mangueira.
• Base firme e estável: Ajuda a evitar tombamentos durante o uso.
• Montagem simples: Fácil de montar, usar, transportar e guardar, sem necessidade de ferramentas extras.
ESPECIFICAÇÕES DO PRODUTO:
- Marca: WAP
- Modelo: WL 1800
- Produto: Lavadora de alta pressão
- Potência: 1400W
- Pressão máxima: 1500PSI
- Vazão máxima: 360L/h
- Consumo de água: aproximadamente 6 litros por minuto
- Voltagem: 127V
- Frequência: 60Hz
- Cor: Amarelo
- Altura aproximada: 34 cm
- Alcance total: até 9 metros
- Tipo de uso: Residencial
- Sistema Stop Total: Sim
- Bico regulável: Sim
- Tipos de jato: Leque e concentrado
- Engate rápido na pistola: Sim
- Alça com ajuste de altura: Sim
- Suportes para acessórios: Sim
- Válvula de segurança: Sim
- Certificação: INMETRO
ITENS INCLUSOS NA CAIXA:
- 01x Lavadora de Alta Pressão WAP WL 1800
- 01x Mangueira de alta pressão
- 01x Pistola de alta pressão
- 01x Baioneta
- 01x Lança com bico regulável
Tenha mais praticidade, economia e eficiência na limpeza da sua casa com a Lavadora de Alta Pressão WAP WL 1800, uma solução compacta e potente para deixar tudo limpo com muito menos esforço.
Aviso legal
• Certificado pela INMETRO.`,
    highlights: [
      "1400W de potência, 1500PSI de pressão e vazão máxima de 360L/h",
      "Bico regulável com jato leque e jato concentrado",
      "Sistema Stop Total: motor desliga ao soltar o gatilho",
      "Compacta (34 cm de altura), com engate rápido na pistola e suportes para acessórios",
      "Certificada pela INMETRO; economiza até 80% de água versus métodos tradicionais",
    ],
    categoryId: "casa-organizacao",
    price: 425,
    maxInstallments: 8,
    installmentLabel: "8x de R$ 53,12 sem juros",
    images: [
      { src: "/images/products/meli-prod-link-32doTyG-1.jpg", alt: "Lavadora de Alta Pressão Compacta WAP WL 1800 1400W 1500PSI 360L/h 127V — imagem 1" },
      { src: "/images/products/meli-prod-link-32doTyG-2.jpg", alt: "Lavadora de Alta Pressão Compacta WAP WL 1800 1400W 1500PSI 360L/h 127V — imagem 2" },
      { src: "/images/products/meli-prod-link-32doTyG-3.jpg", alt: "Lavadora de Alta Pressão Compacta WAP WL 1800 1400W 1500PSI 360L/h 127V — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 34161,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "WAP WL 1800" },
      { label: "Potência", value: "1400W" },
      { label: "Pressão máxima", value: "1500 PSI" },
      { label: "Vazão máxima", value: "360 L/h" },
      { label: "Voltagem", value: "127V (60Hz)" },
      { label: "Cor", value: "Amarelo" },
      { label: "Altura aproximada", value: "34 cm" },
      { label: "Alcance total", value: "até 9 metros" },
      { label: "Sistema Stop Total", value: "Sim (desliga o motor ao soltar o gatilho)" },
      { label: "Bico", value: "Regulável, com jato leque e concentrado" },
      { label: "Certificação", value: "INMETRO" },
      { label: "Itens inclusos", value: "Lavadora, mangueira de alta pressão, pistola, baioneta e lança com bico regulável" },
    ],
    curationNote: "Anúncio WAP WL 1800 na versão 127V, com parcelamento de 8x de R$ 53,12 sem juros informado no card.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["lavadora", "alta pressao", "wap", "wl 1800", "1400w", "1500psi", "360l/h", "127v", "limpeza", "inmetro"],
  },
  {
    id: "prod-link-2KHSPRz",
    sku: "DIG-TECH-020",
    slug: "power-bank-20000mah-turbo-22-5w-display-digital",
    name: "Power Bank 20000mah Carregador Portátil Turbo Rápido 22.5w Display Digital Preto",
    shortDescription: "Power Bank Audiophile de 20000mAh com carga turbo 22,5W, 4 cabos integrados, saída USB adicional e display digital.",
    description: `Power Bank 20000mAh Carregador Portátil com Display Digital
Fique sempre conectado com o Power Bank de 20.000mAh, a solução ideal para quem precisa de energia extra em qualquer lugar. Com alta capacidade, ele é capaz de carregar a maioria dos smartphones de 2 a 4 vezes, garantindo bateria durante todo o dia sem precisar procurar uma tomada.
Equipado com tecnologia de carregamento rápido Turbo Charge, ele proporciona carregamento mais ágil e eficiente para seus dispositivos. Além disso, conta com 4 cabos integrados, oferecendo praticidade total para carregar diferentes aparelhos sem precisar levar cabos extras.
O display digital inteligente mostra com precisão o nível de bateria restante, permitindo que você acompanhe facilmente quando é hora de recarregar o power bank.
Compacto, prático e potente, é perfeito para viagens, trabalho, estudos ou uso diário.
Principais Características
• Capacidade de 20.000mAh – até 2 a 4 cargas dependendo do aparelho
• 4 cabos integrados para maior praticidade
• Compatível com iPhone, Samsung, Xiaomi, Motorola e outros dispositivos
• Saída USB adicional para conectar outros cabos
• Display digital que mostra a porcentagem da bateria
• Portátil e fácil de transportar
Energia extra sempre com você.
Ideal para quem precisa manter seus dispositivos carregados em qualquer momento e lugar.`,
    highlights: [
      "20000mAh: de 2 a 4 cargas para a maioria dos smartphones",
      "Carregamento turbo rápido de 22,5W",
      "4 cabos integrados e uma saída USB adicional",
      "Display digital com porcentagem da bateria restante",
      "Homologado pela Anatel (nº 202472313686) e com proteção contra sobrecarga",
    ],
    categoryId: "tech-acessorios",
    price: 97.84,
    compareAtPrice: 199,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-2KHSPRz-1.jpg", alt: "Power Bank 20000mah Carregador Portátil Turbo Rápido 22.5w Display Digital Preto — imagem 1" },
      { src: "/images/products/meli-prod-link-2KHSPRz-2.jpg", alt: "Power Bank 20000mah Carregador Portátil Turbo Rápido 22.5w Display Digital Preto — imagem 2" },
      { src: "/images/products/meli-prod-link-2KHSPRz-3.jpg", alt: "Power Bank 20000mah Carregador Portátil Turbo Rápido 22.5w Display Digital Preto — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 14324,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Audiophile AU-C007" },
      { label: "Capacidade", value: "20000 mAh (20 Ah)" },
      { label: "Potência de carga", value: "Turbo rápido 22,5W" },
      { label: "Display", value: "Digital, com porcentagem da bateria" },
      { label: "Cabos integrados", value: "4 cabos integrados + saída USB adicional" },
      { label: "Quantidade de portas", value: "3" },
      { label: "Tipo de bateria", value: "Íon de lítio" },
      { label: "Compatibilidade", value: "iPhone, Samsung, Xiaomi, Motorola e outros dispositivos USB" },
      { label: "Proteção", value: "Proteção contra sobrecarga" },
      { label: "Homologação Anatel", value: "Nº 202472313686" },
      { label: "Cor", value: "Preto" },
    ],
    curationNote: "Oferta com 50% OFF sobre o preço anterior; power bank Audiophile AU-C007 homologado pela Anatel.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["power bank", "carregador", "portatil", "20000mah", "20 ah", "22.5w", "turbo", "display digital", "audiophile", "anatel"],
  },
  {
    id: "prod-link-27qWCUT",
    sku: "DIG-DAY-021",
    slug: "chinelo-unissex-havaianas-top-liso",
    name: "Chinelo Unissex Top Havaianas Liso",
    shortDescription: "Chinelo unissex Havaianas Top liso, sola 100% borracha e tira texturizada de PVC, coleção inspirada na Bauhaus.",
    description: `SINTA O CONFORTO E O ESTILO DAS HAVAIANAS TOP!
Descubra o conforto e a versatilidade do Chinelo Top de Borracha com Tira Texturizada de PVC da Havaianas. Com o DNA Havaianas, este modelo é democrático e clássico, perfeito para todos os gostos, do básico ao fashion, do neutro ao vibrante. A nova coleção destaca uma cartela de cores inspirada no movimento alemão Bauhaus, trazendo ainda mais estilo para os seus pés.
As solas macias e flexíveis, feitas 100% de borracha, garantem durabilidade e conforto, enquanto as tiras texturizadas de PVC mais grossas proporcionam estabilidade e frescor. Havaianas Top é sinônimo de qualidade e versatilidade, com várias cores para você escolher e se destacar em qualquer ocasião. Seja para um passeio casual ou um dia de relaxamento, o Chinelo Top da Havaianas é a escolha ideal para quem busca conforto e estilo.
ATENÇÃO:
*Lave à mão com sabão neutro e uma escova macia ou na máquina de lavar roupa.
*Deixe secar em um local bem ventilado e, prontinho, sua Havaianas fica novinha em folha!
SOBRE A MARCA:
Havaianas, uma marca icônica brasileira, foi fundada em 1962 e é conhecida mundialmente por seus chinelos de borracha confortáveis e duráveis. Inspirada nas sandálias japonesas Zori, a marca rapidamente se tornou um símbolo do estilo de vida descontraído e vibrante do Brasil. Com mais de 252 milhões de pares vendidos anualmente em mais de 100 países, Havaianas continua a inovar com novas cores e designs, mantendo seu compromisso com a qualidade e a sustentabilidade.`,
    highlights: [
      "Sola macia e flexível em 100% borracha",
      "Tira texturizada de PVC mais grossa para estabilidade e frescor",
      "Modelo unissex clássico da linha Havaianas Top",
      "Nova cartela de cores inspirada no movimento Bauhaus",
    ],
    categoryId: "dia-a-dia",
    price: 36.5,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-27qWCUT-1.jpg", alt: "Chinelo Unissex Top Havaianas Liso — imagem 1" },
      { src: "/images/products/meli-prod-link-27qWCUT-2.jpg", alt: "Chinelo Unissex Top Havaianas Liso — imagem 2" },
      { src: "/images/products/meli-prod-link-27qWCUT-3.jpg", alt: "Chinelo Unissex Top Havaianas Liso — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 49087,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Havaianas Top" },
      { label: "Material da sola", value: "100% borracha" },
      { label: "Tira", value: "PVC texturizado mais grosso" },
      { label: "Gênero", value: "Unissex" },
      { label: "Estilo", value: "Liso, coleção inspirada no movimento Bauhaus" },
      { label: "Cuidados", value: "Lavar à mão com sabão neutro e escova macia ou na máquina de lavar roupa" },
    ],
    curationNote: "Havaianas Top liso, anúncio oficial com nota 4.9 em 49.087 avaliações.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["chinelo", "havaianas", "top", "liso", "unissex", "borracha", "pvc", "bauhaus", "sandalia"],
  },
  {
    id: "prod-link-1xN5BBS",
    sku: "DIG-DAY-022",
    slug: "kit-6-cuecas-boxer-sem-costura-polo-wear-microfibra",
    name: "Kit 6 Cuecas Boxer Sem Costura Polo Wear Microfibra",
    shortDescription: "Kit com 6 cuecas boxer Polo Wear em microfibra sem costura, toque suave, respiráveis e de secagem rápida.",
    description: `KIT 6 CUECAS POLO WEAR MICROFIBRA
A cueca adulta Polo Wear em microfibra foi desenvolvida para garantir máximo conforto e liberdade de movimento ao longo do dia. Seu tecido leve, respirável e de secagem rápida oferece toque suave na pele, ideal para a rotina intensa de quem não abre mão de qualidade.
VANTAGENS DO PRODUTO
Tecnologia sem costura (seamless): mais conforto e zero atrito
Tecido em microfibra: leve, macio e com toque suave
Alta respirabilidade: mantém a pele seca e fresca o dia todo Modelagem anatômica que se ajusta ao corpo com perfeição
Cós elástico confortável que não enrola nem aperta
Ideal para uso diário, treinos e rotina ativa
Design moderno com acabamento discreto
VOCÊ RECEBERÁ:
6 Cuecas Polo Wear em Microfibra
Composição: 93,89 poliéster | 6,11% elastano
DESCRIÇÃO DOS KITS:
Kit: Preto
Kit: Marinho | Preto | Chumbo
Kit: Marinho | Preto | Branco | Chumbo
Tabela de medidas:
P: Cintura 31 cm / quadril 35 cm / altura total 26 cm
M: Cintura 33 cm / quadril 37 cm / altura total 27 cm
G: Cintura 35 cm / quadril 39 cm / altura total 29 cm
GG: Cintura 37 cm / quadril 42 cm / altura total 30 cm
Medidas tiradas com o produto plano, de uma ponta a outra.
ATENÇÃO!
Confira o TAMANHO e VARIAÇÃO antes de finalizar a compra
CUIDADOS NA LAVAGEM:
- Lavar à mão ou na máquina, até 30°C;
- Não usar alvejante;
- Secar à sombra, em varal;
- Não passar com ferro;
- Não limpar a seco.
Produto com nota fiscal
Somos os fabricantes oficiais da marca
Envio em até 24h úteis
Com 18 anos de atuação, a Altomax é fabricante e distribuidora de produtos têxteis, com sede em Foz do Iguaçu, Paraná. Com capacidade para produzir mais de 150 milhões de peças por ano, estrutura própria, equipe qualificada e frota com mais de 55 caminhões, a Altomax se consolidou como uma das líderes do setor têxtil na América Latina.
Garantia do vendedor: 7 dias`,
    highlights: [
      "Kit com 6 cuecas boxer Polo Wear em microfibra",
      "Tecnologia sem costura (seamless) para zero atrito",
      "Tecido leve, respirável e de secagem rápida",
      "Cós elástico confortável que não enrola nem aperta",
      "Tamanhos P a GG; composição 93,89% poliéster e 6,11% elastano",
    ],
    categoryId: "dia-a-dia",
    price: 58.53,
    compareAtPrice: 99.99,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1xN5BBS-1.jpg", alt: "Kit 6 Cuecas Boxer Sem Costura Polo Wear Microfibra — imagem 1" },
      { src: "/images/products/meli-prod-link-1xN5BBS-2.jpg", alt: "Kit 6 Cuecas Boxer Sem Costura Polo Wear Microfibra — imagem 2" },
      { src: "/images/products/meli-prod-link-1xN5BBS-3.jpg", alt: "Kit 6 Cuecas Boxer Sem Costura Polo Wear Microfibra — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 7060,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Polo Wear (fabricante Altomax)" },
      { label: "Quantidade", value: "Kit com 6 cuecas boxer" },
      { label: "Tecnologia", value: "Sem costura (seamless)" },
      { label: "Composição", value: "93,89% poliéster | 6,11% elastano" },
      { label: "Tecido", value: "Microfibra leve, respirável e de secagem rápida" },
      { label: "Cós", value: "Elástico confortável, não enrola nem aperta" },
      { label: "Variações de kit", value: "Preto; Marinho/Preto/Chumbo; Marinho/Preto/Branco/Chumbo" },
      { label: "Tamanhos", value: "P a GG (tabela de medidas na descrição)" },
      { label: "Garantia do vendedor", value: "7 dias" },
    ],
    curationNote: "Oferta com 41% OFF sobre o preço anterior; fabricante Altomax, produto com nota fiscal e 7 dias de garantia.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["cueca", "boxer", "kit 6", "polo wear", "microfibra", "sem costura", "seamless", "altomax", "masculina"],
  },
  {
    id: "prod-link-1vYEm2o",
    sku: "DIG-DAY-023",
    slug: "kit-4-camisetas-dry-fit-sandrini-masculina",
    name: "Kit 4 Camiseta Dry-fit Sandrini Masculina Academia Caminhada",
    shortDescription: "Kit com 4 camisetas masculinas Sandrini Dry-Fit em poliéster respirável de secagem rápida, cores sortidas.",
    description: `*ATENÇÂO*
A foto exibida no anúncio representa apenas uma das combinações de cores possíveis do produto. Trabalhamos com um grande volume de kits já montados, não é possível disponibilizar fotos de todas as combinações existentes. Porém, garantimos que você sempre receberá o produto exatamente dentro da variação escolhida no momento da compra.
Variações leves de tamanho podem ocorrer conforme o lote. Em caso de dúvida, recomendamos escolher um tamanho maior.
Kit 4 camisetas Masculinas Dry-Fit Sandrini
Sobre o item:
O kit com 4 camisetas masculinas Sandrini Dry Fit foi pensado para quem busca conforto, leveza e respirabilidade em treinos e no dia a dia. A malha de poliéster dry fit seca rápido e oferece toque agradável, ideal para academia, caminhada, corrida leve, esportes, trabalho e momentos casuais. As cores são sortidas entre preto, azul marinho, chumbo e branco, sem opção de escolha, garantindo versatilidade para combinar com diferentes looks. Uma escolha prática, versátil e com excelente custo-benefício para rotinas ativas.
Especificações técnicas:
Modelo: Dry fit
Material principal: Poliéster (respirável e secagem rápida)
Cores: Preto, azul marinho, chumbo e branco (cores sortidas, sem opção de escolha)
Benefícios e cuidados:
Benefícios: Conforto térmico e mobilidade para diversas atividades, tecido leve que ajuda na evaporação do suor e secagem rápida que facilita a rotina. O visual básico e moderno permite combinações com peças esportivas e casuais, funcionando bem do treino ao uso diário.
Cuidados:
• Lavar à mão ou em ciclo delicado com sabão neutro;
• Secar à sombra;
• Não usar alvejantes, solventes ou altas temperaturas;
• Não passar a ferro;
• Guardar em local arejado para preservar a estrutura da malha.
Tabela de medidas:
P: comprimento 72 cm | ombro a ombro 43 cm
M: comprimento 74 cm | ombro a ombro 45 cm
G: comprimento 76 cm | ombro a ombro 47 cm
GG: comprimento 78 cm | ombro a ombro 49 cm
Dica: meça uma camiseta similar em superfície plana (comprimento e ombro a ombro) e compare com a tabela; se estiver entre dois tamanhos, opte pelo maior para maior conforto.
Política de devolução:
Aceitamos devolução por arrependimento dentro do prazo legal, com o produto sem sinais de uso e na embalagem original. Nossa equipe está pronta para orientar no processo.
FAQ:
O produto é original?
Sim, todos os produtos são 100% originais.
Acompanha nota fiscal?
Sim, todos os produtos com nota fiscal e garantia de procedência.
Posso trocar minha escolha depois de finalizar a compra?
Após a finalização da compra, não conseguimos alterar tamanho, cor ou modelo, pois o pedido é enviado conforme selecionado. Caso perceba algum erro, recomendamos cancelar e refazer a compra com as informações corretas. Se o produto já tiver sido recebido, você pode solicitar a devolução sem uso conforme as regras do marketplace; após a aprovação, o reembolso será realizado pelo mesmo método de pagamento.
Como funciona a variação "Sortido"? Posso escolher as cores?
Ao selecionar a variação "Sortido", você receberá 4 camisetas nas cores disponíveis em estoque, conforme o tamanho escolhido. Não é possível escolher as cores individualmente, podendo haver cores repetidas ou ausência de alguma das cores apresentadas nas imagens.
Serve para corrida de alta performance?
É ideal para treinos leves a moderados e uso diário; para alta performance, prefira peças técnicas específicas.
Sobre a Sandrini:
A Sandrini é referência desde 2011 em moda masculina, esportes e saúde, com foco em qualidade, conforto e satisfação total. Atuamos com tênis, cuecas, shorts/bermudas, camisetas e itens de esporte (bolas e chuteiras), além de saúde (meias de compressão e bota ortopédica). Reconhecida pela excelência no atendimento e pela variedade, fomos premiados em 2022 como a maior loja do marketplace.
Imagens ilustrativas. As cores podem variar de acordo com o lote ou sua tela/monitor.
Garantia do vendedor: 30 dias`,
    highlights: [
      "Kit com 4 camisetas masculinas Dry-Fit Sandrini",
      "Malha de poliéster respirável e de secagem rápida",
      "Cores sortidas entre preto, azul marinho, chumbo e branco",
      "Tamanhos P a GG, com tabela de medidas na descrição",
      "Garantia do vendedor de 30 dias e produto com nota fiscal",
    ],
    categoryId: "dia-a-dia",
    price: 69.99,
    compareAtPrice: 135.41,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1vYEm2o-1.jpg", alt: "Kit 4 Camiseta Dry-fit Sandrini Masculina Academia Caminhada — imagem 1" },
      { src: "/images/products/meli-prod-link-1vYEm2o-2.jpg", alt: "Kit 4 Camiseta Dry-fit Sandrini Masculina Academia Caminhada — imagem 2" },
      { src: "/images/products/meli-prod-link-1vYEm2o-3.jpg", alt: "Kit 4 Camiseta Dry-fit Sandrini Masculina Academia Caminhada — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.6,
    reviewCount: 80281,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Sandrini" },
      { label: "Quantidade", value: "Kit com 4 camisetas masculinas" },
      { label: "Modelo", value: "Dry-fit" },
      { label: "Material", value: "Poliéster respirável de secagem rápida" },
      { label: "Cores", value: "Sortidas entre preto, azul marinho, chumbo e branco (sem escolha)" },
      { label: "Tamanhos", value: "P a GG (tabela de medidas na descrição)" },
      { label: "Uso", value: "Academia, caminhada, corrida leve, esportes e dia a dia" },
      { label: "Garantia do vendedor", value: "30 dias" },
    ],
    curationNote: "Oferta com 48% OFF sobre o preço anterior; kit sortido Sandrini para academia, caminhada e uso diário.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["camiseta", "dry fit", "kit 4", "sandrini", "masculina", "academia", "caminhada", "camisetas", "treino"],
  },
  {
    id: "prod-link-1SsEZ7L",
    sku: "DIG-DAY-024",
    slug: "whey-protein-concentrado-1kg-morango-dark-lab",
    name: "Whey Protein Concentrado 1kg Morango Dark Lab",
    shortDescription: "Whey Protein Concentrado Dark Lab de 1kg, sabor morango, com 32g de proteína por porção e 100% puro, sem misturas ou aditivos.",
    description: `Transforme Seus Resultados com a Whey Protein Concentrada Dark Lab: O Poder que Você Merece
A Whey Protein Concentrada da Dark Lab é a escolha ideal. Com 1kg de pura proteína, cada porção oferece impressionantes 32g de proteína, projetada para maximizar seus ganhos e acelerar sua recuperação.
Por Que Escolher a Whey Protein Concentrada Dark Lab?
A Whey Protein Concentrada da Dark Lab é 100% pura, sem misturas ou aditivos. Você está adquirindo uma proteína de alta biodisponibilidade, o que significa que cada grama é absorvido de maneira eficaz, nutrindo seus músculos de forma rápida e eficiente.
Ideal Para Quem?
Se você é um atleta dedicado, um entusiasta do fitness ou alguém que busca qualidade absoluta, a Whey Protein Concentrada é a escolha certa. Ela é perfeita para o pós-treino, mas também pode ser consumida em qualquer momento do dia, complementando sua alimentação de forma prática e eficaz.
Diferenciais Que Fazem a Diferença
• 100% Pura: Sem misturas, apenas proteína de alta qualidade.
• 32g de Proteína por Porção: Ideal para apoiar o ganho de massa muscular magra.
• Matérias-Primas Premium: Ingredientes selecionados para garantir pureza e eficiência máximas.
• Sabor Incomparável: Uma textura cremosa e um sabor delicioso que tornam seu momento de suplementação ainda melhor.
• Inovação que Você Confia: A Dark Lab é sinônimo de excelência e inovação contínua no mercado de suplementação.
Sua Jornada Começa Agora
Cada treino, cada repetição, cada meta é importante. Com a Whey Protein Concentrada Dark Lab, você tem ao seu lado o melhor da suplementação, pronto para elevar seu desempenho e ajudar você a atingir todos os seus objetivos.
Aviso legal
• Idade mínima recomendada: 18 anos.
• Consumir junto com alimentos para facilitar sua assimilação.
• Este produto é um suplemento dietético, não um medicamento. Suplementa dietas insuficientes. Consulte o seu médico e/ou farmacêutico.`,
    highlights: [
      "Whey protein concentrado Dark Lab, 1kg, sabor morango",
      "32g de proteína por porção, 100% pura, sem misturas ou aditivos",
      "Matérias-primas premium e alta biodisponibilidade",
      "Suplemento dietético; idade mínima recomendada de 18 anos",
    ],
    categoryId: "dia-a-dia",
    price: 136.9,
    compareAtPrice: 349.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1SsEZ7L-1.jpg", alt: "Whey Protein Concentrado 1kg Morango Dark Lab — imagem 1" },
      { src: "/images/products/meli-prod-link-1SsEZ7L-2.jpg", alt: "Whey Protein Concentrado 1kg Morango Dark Lab — imagem 2" },
      { src: "/images/products/meli-prod-link-1SsEZ7L-3.jpg", alt: "Whey Protein Concentrado 1kg Morango Dark Lab — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 70730,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Dark Lab" },
      { label: "Produto", value: "Whey Protein Concentrado" },
      { label: "Peso líquido", value: "1 kg" },
      { label: "Sabor", value: "Morango" },
      { label: "Proteína por porção", value: "32 g" },
      { label: "Composição", value: "100% whey protein concentrado, sem misturas ou aditivos" },
      { label: "Idade mínima recomendada", value: "18 anos" },
    ],
    curationNote: "Oferta com 60% OFF sobre o preço anterior; whey concentrado Dark Lab com 32g de proteína por porção.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["whey", "protein", "concentrado", "dark lab", "1kg", "morango", "32g", "suplemento", "proteina"],
  },
  {
    id: "prod-link-2hpXHh4",
    sku: "DIG-HOME-025",
    slug: "ventilador-arno-coluna-essential-40cm-6-pas-ve2c",
    name: "Ventilador Arno Coluna Essential 40cm 6 Pás Ve2c",
    shortDescription: "Ventilador de coluna Arno Essential VE2C, 40cm, 6 pás, 3 velocidades, oscilação horizontal de 80° e inclinação regulável, 220V.",
    description: `Conforto garantido com ventilação ajustável e distribuição uniforme do ar
O Ventilador Arno Essential VE2C foi desenvolvido para proporcionar conforto e praticidade no dia a dia. Com 40 cm de diâmetro e 6 pás, oferece um fluxo de ar eficiente, ideal para diferentes ambientes. Possui 3 velocidades que permitem ajustar a intensidade conforme a necessidade, além de oscilação horizontal de 80° e inclinação regulável, garantindo melhor direcionamento do vento.
Com potência de 140W e design compacto, combina desempenho e funcionalidade. Sua estrutura leve facilita a movimentação, enquanto a base estável assegura segurança durante o uso.
Especificações técnicas
Marca: Arno
Modelo: VE2C
Voltagem: 220v
Potência: 140W
Cor: Preto
Tipo: Coluna
Velocidade: 3
Quantidade de Pás: 6
Oscilação: Horizontal 80º
Inclinação Regulável: Sim
Classificação Energética: B
Consumo de energia: 3,88kWh/mês*
Diâmetro da Hélice: 40cm
Diâmetro da Grade: 49cm
Dimensões sem Embalagem: 48,5 L x 114 A x 48,5 P cm
Dimensões com Embalagem: 48,5 L x 28 A x 49,5 P cm
Peso sem Embalagem: 4,03kg
Peso com Embalagem: 4,67kg
Aviso legal
• Certificado pela INMETRO.`,
    highlights: [
      "Coluna com 40 cm de diâmetro e 6 pás para fluxo de ar eficiente",
      "3 velocidades, oscilação horizontal de 80° e inclinação regulável",
      "140W de potência, classificação energética B e consumo de 3,88 kWh/mês",
      "Base estável, estrutura leve e certificação INMETRO",
    ],
    categoryId: "casa-organizacao",
    price: 339,
    compareAtPrice: 459,
    maxInstallments: 6,
    installmentLabel: "6x de R$ 56,50 sem juros",
    images: [
      { src: "/images/products/meli-prod-link-2hpXHh4-1.jpg", alt: "Ventilador Arno Coluna Essential 40cm 6 Pás Ve2c — imagem 1" },
      { src: "/images/products/meli-prod-link-2hpXHh4-2.jpg", alt: "Ventilador Arno Coluna Essential 40cm 6 Pás Ve2c — imagem 2" },
      { src: "/images/products/meli-prod-link-2hpXHh4-3.jpg", alt: "Ventilador Arno Coluna Essential 40cm 6 Pás Ve2c — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 9083,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Arno Essential VE2C" },
      { label: "Tipo", value: "Coluna" },
      { label: "Voltagem", value: "220V" },
      { label: "Potência", value: "140W" },
      { label: "Diâmetro da hélice", value: "40 cm" },
      { label: "Diâmetro da grade", value: "49 cm" },
      { label: "Quantidade de pás", value: "6" },
      { label: "Velocidades", value: "3" },
      { label: "Oscilação", value: "Horizontal 80°" },
      { label: "Inclinação regulável", value: "Sim" },
      { label: "Classificação energética", value: "B (consumo 3,88 kWh/mês)" },
      { label: "Cor", value: "Preto" },
      { label: "Dimensões sem embalagem", value: "48,5 L x 114 A x 48,5 P cm" },
      { label: "Peso sem embalagem", value: "4,03 kg" },
      { label: "Certificação", value: "INMETRO" },
    ],
    curationNote: "Oferta com 26% OFF sobre o preço anterior e parcelamento de 6x de R$ 56,50 sem juros; versão 220V.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["ventilador", "arno", "coluna", "essential", "40cm", "6 pas", "ve2c", "220v", "oscilacao"],
  },
  {
    id: "prod-link-2iYfTic",
    sku: "DIG-DAY-026",
    slug: "kit-8-pilhas-recarregaveis-carregador-rapido-bivolt-aa-aaa",
    name: "Kit 8 Pilhas Recarregáveis + Carregador Rápido Bivolt Aa/aaa",
    shortDescription: "Kit BenVine com carregador rápido bivolt e 8 pilhas recarregáveis AA de 4700mAh, compatível com AA, AAA e bateria 9V.",
    description: `BENVINE CARREGADOR DE PILHAS + 8 PILHAS AA (MÉDIAS) RECARREGÁVEIS DE 4700 MAH
O MELHOR CUSTO BENEFÍCIO DO MERCADO!
* LINK DE OUTRAS OPÇÕES DE KITS DISPONÍVEIS:
OBS: temos outras variações de kit com pilha palito e quantidades diferentes. Podemos personalizar conforme a sua necessidade. Nos contate através do campo de perguntas que daremos todo auxílio necessário.
- Carregador de Pilhas Aa, Aaa e Bateria 9v: carrega 2/4 baterias AA/AAA ou 2 9V NI-CD/Ni-MH
Com o carregador de pilhas você pode recarregar até 4 pilhas nos formatos AA, AAA e bateria de 9V ao mesmo tempo! Ideal para viagens e eventos onde você não precisa se preocupar em gastar pilhas. O produto é bivolt, compatível com voltagens de 110-220V. Com carregamento rápido e eficiente, ele apresenta segurança e a comodidade que você precisa para ter pilhas e baterias sempre recarregadas e prontas para uso. Ao comprar neste anúncio você estará adquirindo 1 CARREGADOR DE PILHAS + 8 PILHAS RECARREGÁVEIS AA.
CARACTERÍSTICAS
- Formato de pilhas aceitas: AA, AAA e bateria 9V
- Possui luz indicadora de fluxo de energia
- Plug de tomada articulado
- Proteção para sobre carga
- 1000 ciclos de carga
- Tempo de carga estimado entre 10 e 12h
LUZ INDICADORA DE FLUXO DE ENERGIA:
A LUZ INDICADORA DE ENERGIA MOSTRA SOMENTE O FUNCIONAMENTO, POIS É UM INDICADOR DE PASSAGEM DE ENERGIA E NÃO DE CARREGAMENTO. PORTANTO, SEMPRE QUE O CARREGADOR ESTIVER COM PILHAS E CONECTADO NA TOMADA OS LEDS FICAM ACESOS. O CONTROLE DE CARREGAMENTO É MANUAL, ENTRE 10/12H É O TEMPO NECESSÁRIO PARA O CARREGAMENTO COMPLETO E PODE VARIAR CONFORME A TABELA ABAIXO. O CARREGADOR TEM A FUNÇÃO FLUTUADOR QUE IMPEDE A SOBRE CARGA DAS PILHAS CASO FIQUEM CARREGANDO POR TEMPO A MAIS QUE O NECESSÁRIO.
TEMPO DE CARGA RECOMENDADO:
AA 1000-1300 de 10h a13h
AA 1300-2000 de 10h a 16h
AA 2100-2600 de 10h a 19h
AAA 500-600 de 10h a 15h
AAA 600-800 de 10h a 18h
AAA 900-1100 de 10h a 20h
9V 110-120 de 10h a 14h
9V 150-160 de 10h a 16h
ITENS INCLUSOS
- 1 Carregador Inteligente
- 8 Pilhas Recarregáveis AA de 4700mAh (1.2V)
-------------------------DÚVIDAS FREQUENTES-------------------------
- O carregador acompanha as pilhas? Sim, acompanha 8 pilhas recarregáveis
BENEFÍCIOS DE COMPRAR COM A FILIPINI STORE
=============================================
- Emitimos NF
- Prestamos atendimento no pré e pós-venda garantindo qualidade e atenção para os nossos clientes
- Trabalhamos com produtos originais e de qualidade
- Todos os nossos produtos estão disponíveis a pronta entrega garantindo postagem rápida
- Seu pagamento será efetuado via Mercado Pago, portanto, a sua compra estará segura com a gente
Caso tenha alguma dúvida adicional, sinta-se a vontade para nos contatar através do campo de perguntas localizado logo abaixo. Será uma prazer atendê-lo e desde já, agradecemos pela sua visita e oportunidade de ter você como nosso cliente :)
Garantia do vendedor: 2 meses`,
    highlights: [
      "Kit com 1 carregador bivolt e 8 pilhas recarregáveis AA de 4700mAh (1,2V)",
      "Carrega até 4 pilhas AA/AAA ou 2 baterias 9V Ni-CD/Ni-MH ao mesmo tempo",
      "Plug articulado, luz indicadora de fluxo de energia e proteção contra sobrecarga",
      "Até 1000 ciclos de carga; tempo estimado de 10 a 12 horas",
    ],
    categoryId: "dia-a-dia",
    price: 58.99,
    compareAtPrice: 78.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-2iYfTic-1.jpg", alt: "Kit 8 Pilhas Recarregáveis + Carregador Rápido Bivolt Aa/aaa — imagem 1" },
      { src: "/images/products/meli-prod-link-2iYfTic-2.jpg", alt: "Kit 8 Pilhas Recarregáveis + Carregador Rápido Bivolt Aa/aaa — imagem 2" },
      { src: "/images/products/meli-prod-link-2iYfTic-3.jpg", alt: "Kit 8 Pilhas Recarregáveis + Carregador Rápido Bivolt Aa/aaa — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 32495,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "BenVine Recharge A600 (Expert 612)" },
      { label: "Voltagem", value: "110V/220V (bivolt)" },
      { label: "Formatos aceitos", value: "AA, AAA e bateria 9V (Ni-CD / Ni-MH)" },
      { label: "Capacidade de carga simultânea", value: "2/4 pilhas AA/AAA ou 2 baterias 9V" },
      { label: "Itens inclusos", value: "1 carregador + 8 pilhas recarregáveis AA de 4700mAh (1,2V)" },
      { label: "Quantidade de portas de carga", value: "4" },
      { label: "Indicador", value: "Luz indicadora de fluxo de energia" },
      { label: "Proteção", value: "Proteção contra sobrecarga (função flutuador)" },
      { label: "Ciclos de carga", value: "Até 1000 ciclos" },
      { label: "Tempo de carga estimado", value: "10 a 12 horas (varia conforme a capacidade da pilha)" },
      { label: "Garantia do vendedor", value: "2 meses" },
    ],
    curationNote: "Oferta com 25% OFF sobre o preço anterior; kit BenVine com carregador bivolt e 8 pilhas AA de 4700mAh.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["pilhas", "recarregaveis", "carregador", "bivolt", "aa", "aaa", "9v", "benvine", "4700mah", "kit"],
  },
  {
    id: "prod-link-2RYfBp6",
    sku: "DIG-TECH-027",
    slug: "camera-dupla-seguranca-lampada-wifi-full-hd-360",
    name: "Camera Dupla Segurança Giratoria 360 Externa Wifi Full Hd",
    shortDescription: "Câmera de segurança tipo lâmpada com duas lentes Full HD 2MP, rotação 355°/90°, Wi-Fi 2.4GHz, áudio bidirecional e app Yoosee.",
    description: `Câmera de Segurança Lâmpada Wi-Fi Dupla Lente Full HD 2x2MP | Rotação 355° | Áudio Bidirecional | App Yoosee
Proteja sua casa ou empresa de onde estiver
Tenha mais tranquilidade monitorando seu imóvel diretamente pelo celular. A Câmera Lâmpada Wi-Fi Dupla Lente foi desenvolvida para oferecer imagens nítidas, ampla cobertura e instalação simples, utilizando um soquete E27 comum.
Com duas lentes Full HD de 2MP, rotação horizontal de 355° e vertical de 90°, você acompanha praticamente todo o ambiente, reduzindo pontos cegos e aumentando a segurança da sua residência, comércio, escritório, garagem ou chácara.
Sempre que um movimento é detectado, o aplicativo envia notificações em tempo real para seu smartphone, permitindo que você acompanhe tudo de qualquer lugar.
Destaques do Produto
---------------------------------
- Duas lentes Full HD 2MP para maior cobertura
- Rotação horizontal de 355°
- Rotação vertical de 90°
- Instalação prática no soquete E27
- Conexão Wi-Fi 2.4GHz
- Áudio bidirecional (escute e fale pelo aplicativo)
- Visão noturna de alta qualidade
- Detecção inteligente de movimento
- Alertas em tempo real no celular
- Compatível com Android e iPhone
- Aplicativo Yoosee
- Gravação em cartão MicroSD de até 128GB
Ideal para
---------------
• Casas
• Apartamentos
• Garagens
• Escritórios
• Lojas
• Mercados
• Chácaras
• Condomínios
• Empresas
Instalação Fácil
-----------------------
Não é necessário DVR ou equipamentos complicados.
Basta:
---------
1 - Rosquear a câmera em um soquete E27 (acompanha adaptador).
2 - Conectar ao Wi-Fi 2.4GHz.
3 - Configurar no aplicativo Yoosee.
Em poucos minutos sua câmera estará pronta para uso.
Acompanhe Tudo Pelo Celular
Com o aplicativo Yoosee você poderá:
--------------------------------------------------------
• Visualizar imagens ao vivo.
• Controlar a rotação da câmera.
• Receber alertas de movimento.
• Conversar através do áudio bidirecional.
• Reproduzir gravações.
• Configurar alarmes.
• Compartilhar o acesso com familiares.
Visão Noturna
---------------------
Mesmo durante a noite, a câmera continua monitorando o ambiente com excelente qualidade de imagem, permitindo visualizar pessoas e objetos com muito mais clareza.
Áudio Bidirecional
---------------------------
Possui microfone e alto-falante integrados.
Você pode ouvir o ambiente e também falar diretamente pelo aplicativo.
Ideal para conversar com familiares, funcionários ou até mesmo inibir visitantes indesejados.
Gravação
--------------
A câmera permite gravar as imagens de duas formas:
• Cartão MicroSD (até 128GB — não incluso)
• Armazenamento em nuvem através do aplicativo (serviço opcional)
Especificações Técnicas
-----------------------------------
Modelo: Câmera Lâmpada Wi-Fi Dupla Lente
Aplicativo: Yoosee
Resolução: Full HD
Lentes: 2 lentes de 2MP
Rotação Horizontal: 355°
Rotação Vertical: 90°
Conexão Wi-Fi: 2.4GHz
Compatível: Android e iOS
Áudio: Bidirecional
Visão Noturna: Sim
Detecção de Movimento: Sim
Alarme pelo aplicativo: Sim
Armazenamento: MicroSD até 128GB (Micro SD Não incluso)
Lente: 3.6mm
Consumo: Menor que 5W
Alimentação: Bivolt
Soquete: E27
Conteúdo da Embalagem
1 Câmera Lâmpada Wi-Fi Dupla Lente Full HD
1 Soquete E27
1 Kit de parafusos e buchas
1 Manual do usuário
Perguntas Frequentes
--------------------------------
A câmera funciona em Wi-Fi 5GHz?
R: Não. Ela funciona exclusivamente em redes Wi-Fi 2.4GHz.
É bivolt?
R: Sim. Produto bivolt.
Posso instalar na área externa?
R: Sim, desde que fique protegida contra chuva direta. O equipamento possui proteção contra respingos, mas não deve permanecer totalmente exposto às intempéries.
Preciso de DVR?
R: Não. A câmera funciona de forma independente pelo aplicativo Yoosee.
Consigo falar pela câmera?
R: Sim. O produto possui áudio bidirecional, permitindo ouvir e falar pelo aplicativo.
Ela grava sem internet?
R: Se houver energia elétrica e um cartão MicroSD instalado, a câmera continua gravando localmente mesmo sem conexão Wi-Fi. O acesso remoto volta a funcionar quando a internet for restabelecida.
O cartão de memória acompanha?
R: Não. O cartão MicroSD é vendido separadamente.
O aplicativo possui mensalidade?
R: O aplicativo é gratuito. O serviço de armazenamento em nuvem é opcional e possui plano pago.
A instalação é difícil?
R: Não. Basta instalar em um soquete E27, conectar ao Wi-Fi 2.4GHz e realizar a configuração no aplicativo.
Requer instalação elétrica especial?
R: Não, utiliza um soquete E27 padrão.
Grava em Full HD?
R: Sim, resolução 1080p.
Funciona sem Cartão de memória?
R: Sim. A câmera pode ser utilizada normalmente para visualização ao vivo, controle remoto, áudio bidirecional e notificações de movimento. Para gravar e reproduzir vídeos, utilize um cartão MicroSD de até 128 GB (não incluso) ou o serviço de armazenamento em nuvem do aplicativo Yoosee (opcional).
Sem cartão MicroSD
------------------------------
Você consegue normalmente:
- Ver as imagens ao vivo pelo aplicativo Yoosee.
- Receber notificações de detecção de movimento.
- Controlar a rotação da câmera (355°/90°).
- Utilizar o áudio bidirecional (falar e ouvir).
- Acionar funções de alarme pelo aplicativo.
Porém:
X - Não será possível reproduzir gravações locais, pois não haverá onde armazenar os vídeos.
Com cartão MicroSD
------------------------------
Além de todas as funções acima, você poderá:
- Gravar continuamente ou por detecção de movimento.
- Assistir às gravações diretamente pelo aplicativo.
- Continuar gravando mesmo se a internet cair (desde que a câmera permaneça ligada à energia).
Por que comprar conosco?
------------------------
- Produto novo e pronta entrega.
- Envio rápido.
- Embalagem segura.
- Nota Fiscal.
- Compra 100% protegida pelo Mercado Livre.
Observação importante
Para melhor desempenho, utilize uma rede Wi-Fi 2.4GHz e um cartão MicroSD Classe 10 (não incluso) caso deseje gravar localmente.
Garantia do vendedor: 30 dias`,
    highlights: [
      "Duas lentes Full HD de 2MP com rotação horizontal de 355° e vertical de 90°",
      "Instalação prática em soquete E27 comum (acompanha adaptador)",
      "Conexão Wi-Fi 2.4GHz e aplicativo Yoosee para Android e iOS",
      "Áudio bidirecional, visão noturna e detecção inteligente de movimento com alertas",
      "Gravação em cartão MicroSD de até 128GB (não incluso) ou nuvem opcional",
    ],
    categoryId: "tech-acessorios",
    price: 114.99,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-2RYfBp6-1.jpg", alt: "Camera Dupla Segurança Giratoria 360 Externa Wifi Full Hd — imagem 1" },
      { src: "/images/products/meli-prod-link-2RYfBp6-2.jpg", alt: "Camera Dupla Segurança Giratoria 360 Externa Wifi Full Hd — imagem 2" },
      { src: "/images/products/meli-prod-link-2RYfBp6-3.jpg", alt: "Camera Dupla Segurança Giratoria 360 Externa Wifi Full Hd — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 148,
    stockStatus: "in_stock",
    specs: [
      { label: "Modelo", value: "Câmera Lâmpada Wi-Fi Dupla Lente" },
      { label: "Resolução", value: "Full HD — 2 lentes de 2MP" },
      { label: "Rotação", value: "355° horizontal / 90° vertical" },
      { label: "Instalação", value: "Soquete E27 (acompanha adaptador)" },
      { label: "Conexão", value: "Wi-Fi 2.4GHz" },
      { label: "Aplicativo", value: "Yoosee (Android e iOS)" },
      { label: "Áudio", value: "Bidirecional (microfone e alto-falante integrados)" },
      { label: "Visão noturna", value: "Sim" },
      { label: "Detecção de movimento", value: "Sim, com alertas em tempo real no celular" },
      { label: "Armazenamento", value: "Cartão MicroSD até 128GB (não incluso) ou nuvem opcional" },
    ],
    curationNote: "Câmera lâmpada de dupla lente com instalação em soquete E27, rotação 355° e monitoramento pelo app Yoosee.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["camera", "seguranca", "lampada", "dupla lente", "wifi", "full hd", "360", "yoosee", "e27", "监控"],
  },
  {
    id: "prod-link-22Dotic",
    sku: "DIG-DAY-028",
    slug: "bicicleta-eletrica-bikelete-smart-mt2-500w-48v",
    name: "Bicicleta Elétrica Scooter 500w Bateria Removível 48v 15ah cor preto Bikelete Smart MT2",
    shortDescription: "Bicicleta elétrica Bikelete Smart MT2 com motor 500W, bateria removível 48V 12Ah, até 32 km/h, painel LCD, alarme e dupla suspensão.",
    description: `Bicicleta Elétrica Smart MT2 500W
A Smart MT2 da Bikelete é a escolha perfeita para quem busca praticidade e eficiência no dia a dia. Equipada com motor de 500W e bateria 48V 12Ah removível, ela oferece excelente desempenho, alcançando até 32 km/h e autonomia de até 25 km por carga — ideal para trajetos urbanos, idas ao trabalho, escola ou momentos de lazer.
Seu painel digital LCD exibe informações essenciais como velocidade, hodômetro e nível de bateria, enquanto o sistema de alarme com controle remoto garante mais segurança ao estacionar. Com farol e lanterna em LED, a visibilidade é garantida mesmo à noite.
A Smart MT2 foi projetada para o máximo conforto, com suspensão dianteira e traseira com amortecedores, dois bancos acolchoados (inclusive para o garupa) e freios a tambor que oferecem mais estabilidade nas frenagens.
Compacta, silenciosa e econômica, essa bicicleta elétrica é ideal para quem quer se locomover com estilo, segurança e zero emissão de poluentes.
CONTEÚDO DA EMBALAGEM:
1x Bicicleta Elétrica 48v 500w
2x Chaves de ignição
2x Controles do alarme
1x Par de Retrovisores
1x Carregador
INFORMAÇÕES TÉCNICAS
Marca: Bikelete
Motor: 48v 500w de potência
Velocidade máxima: Até 32km/h
Bateria: Chumbo-ácido, 48v 12Ah Removível
Tempo de carregamento: 4 a 6 horas
Painel LCD digital: Velocidade Max, hodômetro, nível de bateria e muito mais.
Possui alarme com controle remoto de trava e destrava
Farol e Lanterna em LED
Possui dois bancos super confort sendo 1 para o garupa
Autonomia: Até 25km por carga (pode variar dependendo do peso, terreno, etc..)
Freios: Dianteiro e traseiro a tambor
Suspensão: Dianteira e traseira com molas e amortecedores
Acelerador manual com 3 velocidades
Descanso Lateral e Cavalete Traseiro
Peso líquido: 44kg
Peso suportado: Até 120kg
Aplicações
Ideal para deslocamentos urbanos diários como:
- Escola
- Lazer
- Compras`,
    highlights: [
      "Motor 48V 500W, velocidade máxima de até 32 km/h e autonomia de até 25 km por carga",
      "Bateria de chumbo-ácido 48V 12Ah removível; recarga em 4 a 6 horas",
      "Painel LCD digital, alarme com controle remoto e farol/lanterna em LED",
      "Suspensão dianteira e traseira com amortecedores, dois bancos e freios a tambor",
      "Acompanha 2 chaves, 2 controles de alarme, par de retrovisores e carregador",
    ],
    categoryId: "dia-a-dia",
    price: 3103,
    compareAtPrice: 5199,
    maxInstallments: 12,
    installmentLabel: "12x de R$ 298,35",
    images: [
      { src: "/images/products/meli-prod-link-22Dotic-1.jpg", alt: "Bicicleta Elétrica Scooter 500w Bateria Removível 48v 15ah cor preto Bikelete Smart MT2 — imagem 1" },
      { src: "/images/products/meli-prod-link-22Dotic-2.jpg", alt: "Bicicleta Elétrica Scooter 500w Bateria Removível 48v 15ah cor preto Bikelete Smart MT2 — imagem 2" },
      { src: "/images/products/meli-prod-link-22Dotic-3.jpg", alt: "Bicicleta Elétrica Scooter 500w Bateria Removível 48v 15ah cor preto Bikelete Smart MT2 — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 714,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Bikelete Smart MT2" },
      { label: "Motor", value: "48V 500W" },
      { label: "Bateria", value: "Chumbo-ácido 48V 12Ah removível" },
      { label: "Tempo de carregamento", value: "4 a 6 horas" },
      { label: "Velocidade máxima", value: "Até 32 km/h" },
      { label: "Autonomia", value: "Até 25 km por carga (varia com peso e terreno)" },
      { label: "Painel", value: "LCD digital (velocidade, hodômetro e nível de bateria)" },
      { label: "Acelerador", value: "Manual com 3 velocidades" },
      { label: "Freios", value: "Dianteiro e traseiro a tambor" },
      { label: "Suspensão", value: "Dianteira e traseira com molas e amortecedores" },
      { label: "Iluminação", value: "Farol e lanterna em LED" },
      { label: "Segurança", value: "Alarme com controle remoto de trava/destrava" },
      { label: "Bancos", value: "2 (condutor e garupa)" },
      { label: "Peso líquido", value: "44 kg" },
      { label: "Peso suportado", value: "Até 120 kg" },
      { label: "Conteúdo da embalagem", value: "1 bicicleta, 2 chaves de ignição, 2 controles do alarme, 1 par de retrovisores, 1 carregador" },
    ],
    curationNote: "Oferta com 40% OFF sobre o preço anterior (R$ 5.199), parcelada em 12x de R$ 298,35.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["bicicleta", "eletrica", "scooter", "bikelete", "smart mt2", "500w", "48v", "bateria removivel", "32km"],
  },
  {
    id: "prod-link-322BFFT",
    sku: "DIG-HOME-029",
    slug: "jogo-3-potes-vidro-canelado-tampa-preta-mantimentos",
    name: "Jogo De Potes De Vidro Canelado Com Tampa Para Mantimentos",
    shortDescription: "Conjunto com 3 potes de vidro canelado e tampa preta vedante (250ml, 550ml e 850ml) para mantimentos e organização da cozinha.",
    description: `Conjunto de Potes de Vidro Canelados com Tampa Preta – 3
Peças (250ml, 550ml e 850ml)
os potes possuem design diferenciado com acabamento canelado na parte superior e lateral lisa na parte
inferior, proporcionando um visual elegante que combina com qualquer ambiente.
Perfeitos para armazenar biscoitos, cafés, grãos, massas, doces, temperos,
castanhas e diversos outros alimentos.
Além de funcionais, são excelentes para decorar bancadas,
despensas e cozinhas planejadas.
Destaques do Produto
Design moderno e sofisticado;
Vidro transparente de alta qualidade;
Acabamento canelado com detalhe liso na base;
Facilita a visualização dos alimentos;
Ideal para organização da cozinha e despensa;
Tampa plástica preta com excelente vedação;
Fácil limpeza e conservação.
Medidas Aproximadas:
Pote Grande
Capacidade: 850ml
Altura: 20cm
Diâmetro: 8cm
Pote Médio
Capacidade: 550ml
Altura: 13,5cm
Diâmetro: 8cm
Pote Pequeno
Capacidade: 250ml
Altura: 7cm
Diâmetro: 8cm
Conteúdo da Embalagem:
1 Pote de Vidro com Tampa – 850ml
1 Pote de Vidro com Tampa – 550ml
1 Pote de Vidro com Tampa – 250ml
Especificações
Material dos potes: Vidro
Material das tampas: Plástico
Formato: Redondo
Validade: Indeterminada
Origem: China
Cuidados
Lavar com detergente neutro e esponja macia;
Não utilizar palha de aço ou produtos abrasivos;
Evitar impactos e quedas;
Não utilizar objetos pontiagudos para limpeza;
Manter fora do alcance de crianças.
Observações
Fotos meramente ilustrativas;
As medidas podem sofrer pequenas variações;
As tonalidades podem variar de acordo com a iluminação e a
configuração da tela.
Leve mais organização e charme para sua cozinha com este
elegante conjunto de potes de vidro canelados. Ideal para uso diário e para
compor uma decoração moderna e funcional.
Sem garantia`,
    highlights: [
      "3 potes de vidro transparente com acabamento canelado: 250ml, 550ml e 850ml",
      "Tampa plástica preta com boa vedação para biscoitos, cafés, grãos, massas e temperos",
      "Design funcional e decorativo para bancadas, despensas e cozinhas planejadas",
      "Apto para lava-louças; não apto para micro-ondas",
    ],
    categoryId: "casa-organizacao",
    price: 33.9,
    compareAtPrice: 59.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-322BFFT-1.jpg", alt: "Jogo De Potes De Vidro Canelado Com Tampa Para Mantimentos — imagem 1" },
      { src: "/images/products/meli-prod-link-322BFFT-2.jpg", alt: "Jogo De Potes De Vidro Canelado Com Tampa Para Mantimentos — imagem 2" },
      { src: "/images/products/meli-prod-link-322BFFT-3.jpg", alt: "Jogo De Potes De Vidro Canelado Com Tampa Para Mantimentos — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.5,
    reviewCount: 438,
    stockStatus: "in_stock",
    specs: [
      { label: "Conteúdo", value: "1 pote 850ml (20cm x Ø8cm), 1 pote 550ml (13,5cm x Ø8cm), 1 pote 250ml (7cm x Ø8cm)" },
      { label: "Material dos potes", value: "Vidro transparente" },
      { label: "Material das tampas", value: "Plástico preto" },
      { label: "Formato", value: "Redondo, acabamento canelado" },
      { label: "Vedação", value: "Hermético, com tampa" },
      { label: "Apto para lava-louças", value: "Sim" },
      { label: "Apto para micro-ondas", value: "Não" },
      { label: "Unidades por embalagem", value: "3" },
      { label: "Origem", value: "China" },
      { label: "Garantia", value: "Sem garantia" },
    ],
    curationNote: "Oferta com 43% OFF sobre o preço anterior (R$ 59,90); conjunto de 3 potes de vidro canelado com tampas.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["potes", "vidro", "canelado", "tampa", "mantimentos", "organizacao", "cozinha", "despensa", "850ml"],
  },
  {
    id: "prod-link-13qS8Dw",
    sku: "DIG-DAY-030",
    slug: "protetor-solar-facial-cor-fps-70-loreal-solar-expertise-cor-7",
    name: "Protetor Solar Facial com Cor FPS 70 Alta Cobertura - L'Oréal Paris Solar Expertise Efeito Make Up - Cor 7.0 30g",
    shortDescription: "Protetor Solar Facial com Cor FPS 70 L'Oréal Paris Solar Expertise Efeito Make-Up, tom 7.0, 30g, com alta cobertura e proteção UVA/UVB.",
    description: `PROTEÇÃO SOLAR FPS 70 E BASE DE MAQUIAGEM EM UM SÓ PASSO!
Desenvolvido pelos laboratórios de L'Oréal Paris, o Protetor Solar Facial com cor Solar Expertise Efeito Make-Up entrega 12h cobertura de base e FPS 70, uma solução perfeita para quem busca a praticidade de uma maquiagem impecável aliada à máxima eficácia em proteção solar.
Formulado com uma tecnologia revolucionária para alta cobertura, este protetor atua como uma base facial de alta performance. Indicado para todos os tipos de pele, ele entrega tripla proteção solar contra os raios UVA, UVB e UVA longo, responsáveis por queimaduras e danos cumulativos, prevenindo ativamente o envelhecimento precoce, rugas e linhas de expressão.
Ele uniformiza o tom da pele instantaneamente e disfarça imperfeições com um acabamento natural, além de não transferir e nem craquelar, com uma textura leve que não pesa no rosto. Sua fixação garante até 12 horas de cobertura contínua e radiante, mantendo a pele com aparência saudável e bem cuidada ao longo de todo o dia. Clinicamente testado, 9 em cada 10 consumidoras o consideram superior à sua base de maquiagem atual.
Adicione o Protetor Solar Facial Efeito Make-Up à sua rotina diária e descubra o poder de uma pele com alta cobertura e protegida, além de ótimo acabamento uniforme.
PERGUNTAS FREQUENTES
O Efeito Make Up substitui a base de maquiagem?
Sim, com alta cobertura de até 12 horas.
Para que serve a tripla proteção solar?
Combate UVA, UVB e UVA Longo no uso diário.
Como escolho o tom certo?
Compare com o tom da pele na linha do maxilar.
Preciso reaplicar durante a exposição solar?
Sim, a cada 2 horas de exposição.
Aviso legal
• Idade mínima recomendada: 18 anos.`,
    highlights: [
      "FPS 70 com tripla proteção contra UVA, UVB e UVA longo",
      "Alta cobertura de base de maquiagem com fixação de até 12 horas",
      "Uniformiza o tom da pele, disfarça imperfeições e não transfere nem craquela",
      "Textura leve, indicado para todos os tipos de pele; tom 7.0, 30g",
    ],
    categoryId: "dia-a-dia",
    price: 47.78,
    compareAtPrice: 70.76,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-13qS8Dw-1.jpg", alt: "Protetor Solar Facial com Cor FPS 70 Alta Cobertura - L'Oréal Paris Solar Expertise Efeito Make Up - Cor 7.0 30g — imagem 1" },
      { src: "/images/products/meli-prod-link-13qS8Dw-2.jpg", alt: "Protetor Solar Facial com Cor FPS 70 Alta Cobertura - L'Oréal Paris Solar Expertise Efeito Make Up - Cor 7.0 30g — imagem 2" },
      { src: "/images/products/meli-prod-link-13qS8Dw-3.jpg", alt: "Protetor Solar Facial com Cor FPS 70 Alta Cobertura - L'Oréal Paris Solar Expertise Efeito Make Up - Cor 7.0 30g — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 17414,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "L'Oréal Paris" },
      { label: "Linha", value: "Solar Expertise Efeito Make-Up" },
      { label: "Fator de proteção", value: "FPS 70 (UVA, UVB e UVA longo)" },
      { label: "Cor", value: "7.0" },
      { label: "Conteúdo", value: "30g" },
      { label: "Cobertura", value: "Alta, com fixação de até 12 horas" },
      { label: "Tipo de pele", value: "Todos os tipos" },
      { label: "Reaplicação", value: "A cada 2 horas de exposição solar" },
      { label: "Idade mínima recomendada", value: "18 anos" },
    ],
    curationNote: "Oferta com 32% OFF sobre o preço anterior (R$ 70,76); protetor com cor FPS 70 da L'Oréal Paris, tom 7.0.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["protetor", "solar", "facial", "com cor", "fps 70", "loreal", "solar expertise", "make up", "tom 7.0"],
  },
  {
    id: "prod-link-29uYxgP",
    sku: "DIG-DAY-031",
    slug: "kit-9-pares-meias-puma-algodao-sapatilha-invisivel",
    name: "Kit 9 Pares Meias Puma Algodão Sapatilha Invisível Original",
    shortDescription: "Kit com 9 pares de meias sapatilha Puma 100% originais, cano invisível, algodão, calcanhar verdadeiro e costura fina; tamanhos M, G e GG.",
    description: `ITENS INCLUSOS:
- 9 Meias Puma Sapatilha Cano Baixo Algodão.
Produto 100% original, com garantia e nota fiscal.
DESCRIÇÃO DO PRODUTO:
O Kit de meias sapatilhas Puma é feito de algodão confortável, combinando com vários looks. O tecido é macio e evita mau odor. Com cano invisível, não marcam os pés e oferecem leveza. Ideal para uso casual e atividades físicas.
CARACTERÍSTICAS:
- Calcanhar Verdadeiro.
- Costura Fina.
- Toque Macio.
- Excelente custo benefício na compra do kit.
- Cano Invisível.
- Conforto e durabilidade.
TABELA DE TAMANHOS:
- M (34 a 39)
- G (39 a 43)
- GG (44 a 46)
COMPOSIÇÃO:
Meia Mescla:
- 58% Algodão
- 30% Poliamida
- 9% Poliéster
- 3% Elastano
Outras:
- 65% Algodão
- 30% Poliamida
- 3% Elastano
- 2% Outra fibra
POSTAGEM:
A maioria dos pedidos já são enviados no mesmo dia da compra, inclusive nos finais de semana.
INSTITUCIONAL:
Há mais de 10 anos no mercado oferecendo a melhor experiência, a Osure é líder de vendas nos marketplaces e continua crescendo mês a mês, sempre prestando um bom atendimento a um preço justo. São mais de 2 milhões de pedidos e clientes bem atendidos. Trabalhamos somente com produtos originais e priorizamos a agilidade na entrega do produto e qualidade no atendimento, visando proporcionar a melhor experiência possível para nossos clientes.`,
    highlights: [
      "Kit com 9 pares de meias sapatilha Puma originais, com nota fiscal e garantia",
      "Cano invisível que não marca os pés; calcanhar verdadeiro e costura fina",
      "Tecido macio de algodão, confortável para uso casual e atividades físicas",
      "Tamanhos M (34–39), G (39–43) e GG (44–46)",
    ],
    categoryId: "dia-a-dia",
    price: 69.8,
    compareAtPrice: 199.98,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-29uYxgP-1.jpg", alt: "Kit 9 Pares Meias Puma Algodão Sapatilha Invisível Original — imagem 1" },
      { src: "/images/products/meli-prod-link-29uYxgP-2.jpg", alt: "Kit 9 Pares Meias Puma Algodão Sapatilha Invisível Original — imagem 2" },
      { src: "/images/products/meli-prod-link-29uYxgP-3.jpg", alt: "Kit 9 Pares Meias Puma Algodão Sapatilha Invisível Original — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 84883,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Puma" },
      { label: "Vendedor", value: "Osure" },
      { label: "Conteúdo", value: "9 pares de meias sapatilha cano baixo invisível" },
      { label: "Tamanhos", value: "M (34 a 39), G (39 a 43), GG (44 a 46)" },
      { label: "Composição (meia mescla)", value: "58% algodão, 30% poliamida, 9% poliéster, 3% elastano" },
      { label: "Composição (outras)", value: "65% algodão, 30% poliamida, 3% elastano, 2% outra fibra" },
      { label: "Características", value: "Calcanhar verdadeiro, costura fina, toque macio, cano invisível" },
      { label: "Autenticidade", value: "Produto original com garantia e nota fiscal" },
    ],
    curationNote: "Oferta com 65% OFF sobre o preço anterior (R$ 199,98); kit de 9 pares de meias Puma originais.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["meias", "puma", "kit", "sapatilha", "invisivel", "algodao", "cano baixo", "9 pares", "osure"],
  },
  {
    id: "prod-link-2FV727t",
    sku: "DIG-HOME-032",
    slug: "bolsa-porta-garrafa-termica-alca-transversal-neoprene",
    name: "Bolsa Porta Garrafa Copo Térmico Squeeze Alça Transversal",
    shortDescription: "Bolsa porta garrafa em neoprene com alça ajustável transversal, bolso com zíper para celular e cartões, mosquetão para chaves e ombreira removível; cabe garrafas de até 2L.",
    description: `# MÃOS LIVRES. VIDA LEVE. SUA ROTINA MUITO MAIS PRÁTICA.
Você já saiu de casa carregando garrafa, celular, chaves e carteira ao mesmo tempo?
Além de desconfortável, basta um pequeno descuido para deixar alguma coisa cair ou perder tempo procurando seus pertences.
Nossa Bolsa Porta Garrafa foi criada para facilitar sua rotina.
Ela permite transportar sua garrafa térmica, celular, cartões, dinheiro e chaves em um único acessório, deixando suas mãos livres para caminhar, treinar, trabalhar, viajar ou simplesmente aproveitar o dia com muito mais praticidade.
Compatível com Stanley®, Quencher, Owala, squeezes, copos térmicos e garrafas de até 2 litro, ela combina organização, conforto e um design moderno para acompanhar qualquer estilo.
---
# TUDO O QUE VOCÊ PRECISA, EM UM SÓ LUGAR
Mais do que uma bolsa para garrafa, ela foi desenvolvida para organizar os itens que fazem parte da sua rotina.
Você pode transportar:
* Garrafas, squeezes e copos térmicos de 500 ml até 2 L
* Stanley® 887 ml e 1,18 L
* Celular (até iPhone 15 Pro Max)
* Cartões e dinheiro no bolso com zíper
* Chaves presas com segurança no mosquetão metálico
Além disso, conta com alça ajustável para uso transversal ou no ombro e ombreira acolchoada removível para proporcionar ainda mais conforto durante o uso.
---
# POR QUE ESCOLHER A BOLSA PORTA GARRAFA?
* Mantenha sua bebida sempre ao alcance.
* Libere suas mãos durante caminhadas, academia ou viagens.
* Organize seus itens essenciais em um único acessório.
* Acesse rapidamente celular, cartões e chaves.
* Design moderno e versátil para o dia a dia.
* Fácil de limpar e confortável para usar por horas.
---
# QUALIDADE QUE VOCÊ PERCEBE NO PRIMEIRO USO
Produzida em neoprene macio e resistente, a Bolsa Porta Garrafa foi desenvolvida para acompanhar sua rotina diária.
Ela conta com:
* Costuras reforçadas para maior durabilidade.
* Material resistente e confortável.
* Ombreira acolchoada removível para reduzir o peso sobre o ombro.
* Mosquetão metálico resistente para prender chaves com segurança.
* Excelente acabamento em todos os detalhes.
---
# COMPATIBILIDADE
Compatível com diversos modelos de:
* Stanley®
* Quencher
* Owala
* Copos térmicos com alça
* Squeezes
* Garrafas esportivas
* Garrafas térmicas
* Garrafas de até 2 L (Sim ela cabe uma garrafade Coca Cola de 2L)
---
# MEDIDAS
* Altura: 29 cm
* Largura: 11 cm
* Base: 11 cm
* Bolso para celular: 19 cm (altura) x 11 cm (lagura) x 4 cm (profundidae )
---
# ESCOLHA SUA COR
Disponível nas cores:
* Preto
* Off White
* Verde
* Rosa
* Lilás
* Azul
---
# O QUE VOCÊ RECEBE
* 1 Bolsa Porta Garrafa
* 1 Alça ajustável
* 1 Ombreira acolchoada removível
A garrafa, celular, cartões e demais acessórios mostrados nas imagens são apenas ilustrativos e não acompanham o produto.
---
# COMPRE COM SEGURANÇA
* Produto à pronta entrega.
* Envio rápido para todo o Brasil.
* Nota Fiscal.
* Garantia Mercado Livre.
* Atendimento humanizado.
---
# MAIS LIBERDADE PARA O SEU DIA
Chega de carregar tudo nas mãos.
Tenha sua garrafa, celular, chaves e cartões sempre organizados em um único acessório, com muito mais conforto e praticidade.
Clique em "Comprar Agora" e receba sua Bolsa Porta Garrafa com envio rápido para todo o Brasil.
Garantia do vendedor: 30 dias`,
    highlights: [
      "Compatível com Stanley 887ml/1,18L, Quencher, Owala, squeezes e garrafas térmicas de até 2L",
      "Bolso com zíper para celular (até iPhone 15 Pro Max), cartões e dinheiro, mais mosquetão metálico para chaves",
      "Alça ajustável para uso transversal ou no ombro, com ombreira acolchoada removível",
      "Neoprene macio e resistente, costuras reforçadas; medidas 29cm x 11cm",
      "Acompanha 1 bolsa, 1 alça ajustável e 1 ombreira removível (garrafa e acessórios não inclusos)",
    ],
    categoryId: "casa-organizacao",
    price: 35.91,
    maxInstallments: 1,

    images: [
      { src: "/images/products/meli-prod-link-2FV727t-1.jpg", alt: "Bolsa Porta Garrafa Copo Térmico Squeeze Alça Transversal — imagem 1" },
      { src: "/images/products/meli-prod-link-2FV727t-2.jpg", alt: "Bolsa Porta Garrafa Copo Térmico Squeeze Alça Transversal — imagem 2" },
      { src: "/images/products/meli-prod-link-2FV727t-3.jpg", alt: "Bolsa Porta Garrafa Copo Térmico Squeeze Alça Transversal — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 1233,
    stockStatus: "in_stock",
    specs: [
      { label: "Material", value: "Neoprene macio e resistente (specs do anúncio: nylon e poliéster)" },
      { label: "Altura", value: "29 cm" },
      { label: "Largura / base", value: "11 cm" },
      { label: "Bolso para celular", value: "19 cm (altura) x 11 cm (largura) x 4 cm (profundidade)" },
      { label: "Capacidade", value: "Garrafas de 500ml até 2L (Stanley 887ml e 1,18L, Quencher, Owala, squeezes)" },
      { label: "Celular", value: "Até iPhone 15 Pro Max" },
      { label: "Fechamento", value: "Bolso com zíper" },
      { label: "Acessórios", value: "Mosquetão metálico para chaves, alça ajustável e ombreira acolchoada removível" },
      { label: "Cores disponíveis", value: "Preto, Off White, Verde, Rosa, Lilás, Azul" },
      { label: "Garantia do vendedor", value: "30 dias" },
    ],
    curationNote: "Bolsa porta garrafa com alça transversal, bolso para celular e cartões e compatibilidade com garrafas de até 2L.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["bolsa", "porta garrafa", "stanley", "squeeze", "copo termico", "alca transversal", "neoprene", "celular"],
  },
  {
    id: "prod-link-1gvwnKH",
    sku: "DIG-DAY-033",
    slug: "perfume-arabe-masculino-dhahab-asad-green-100ml",
    name: "Perfume Árabe Masculino Dhahab Asad Green 100ml Original",
    shortDescription: "Perfume árabe masculino Dhahab Green Eau de Parfum 100ml, família cítrico fresca especiada com notas de cidra, néroli, chá preto, âmbra e madeiras.",
    description: `PERFUME ÁRABE MASCULINO DHAHAB GREEN – EAU DE PARFUM 100ML
Existe um tipo de perfume que as pessoas sentem e perguntam o nome. O Dhahab Green é esse perfume.
Inspirado na tradição da perfumaria árabe, conhecida no mundo todo pela alta concentração e fixação marcante, o Dhahab Green une o frescor do verde à profundidade das madeiras nobres. O resultado é uma fragrância moderna, elegante e impossível de passar despercebida.
A fragrância é inspirada no perfume Imagination, da Louis Vuitton.
COMO ELE É
Saída: Cidra, Bergamota da Calábria e Laranja Siciliana
Coração: Néroli tunisiano, Gengibre da Nigéria e Canela do Ceilão
Fundo: Chá Preto Chinês, Ambroxan, Madeira Guaiac e Olíbano
Família olfativa: cítrico, fresco especiado, fresco, verde, âmbar
Concentração: Eau de Parfum, com alta fixação e ótima projeção
Volume: 100ml
PARA QUEM É
Para o homem que gosta de deixar presença. Vai bem no dia a dia, no trabalho e à noite, e também é uma escolha certeira para presentear.
COMPRE SEM RISCO
Produto original com garantia total de fábrica.
Se não gostar da fragrância, pode devolver dentro do prazo que o Mercado Livre estabelece. Você não corre nenhum risco.
ENVIO RÁPIDO E SEGURO
Envio imediato após a confirmação do pagamento.
Embalagem selada a vácuo e protegida com todo o cuidado, para o seu perfume chegar intacto.
O QUE VOCÊ RECEBE:
1 Perfume Dhahab Green Eau de Parfum 100ml
Garantia de fábrica: 30 dias`,
    highlights: [
      "Eau de Parfum 100ml de alta concentração, com alta fixação e projeção",
      "Saída cítrica (cidra, bergamota da Calábria e laranja siciliana)",
      "Coração de néroli tunisiano, gengibre da Nigéria e canela do Ceilão",
      "Fundo de chá preto chinês, Ambroxan, madeira Guaiac e olíbano",
      "Produto original com garantia de fábrica de 30 dias e embalagem selada a vácuo",
    ],
    categoryId: "dia-a-dia",
    price: 99.99,
    compareAtPrice: 300,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1gvwnKH-1.jpg", alt: "Perfume Árabe Masculino Dhahab Asad Green 100ml Original — imagem 1" },
      { src: "/images/products/meli-prod-link-1gvwnKH-2.jpg", alt: "Perfume Árabe Masculino Dhahab Asad Green 100ml Original — imagem 2" },
      { src: "/images/products/meli-prod-link-1gvwnKH-3.jpg", alt: "Perfume Árabe Masculino Dhahab Asad Green 100ml Original — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.4,
    reviewCount: 301,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / linha", value: "Dhahab Green (inspirado em Imagination, Louis Vuitton)" },
      { label: "Concentração", value: "Eau de Parfum" },
      { label: "Volume", value: "100ml" },
      { label: "Família olfativa", value: "Cítrico, fresco especiado, verde, âmbar" },
      { label: "Saída", value: "Cidra, bergamota da Calábria e laranja siciliana" },
      { label: "Coração", value: "Néroli tunisiano, gengibre da Nigéria e canela do Ceilão" },
      { label: "Fundo", value: "Chá preto chinês, Ambroxan, madeira Guaiac e olíbano" },
      { label: "Garantia de fábrica", value: "30 dias" },
    ],
    curationNote: "Oferta com 66% OFF sobre o preço anterior (R$ 300); Eau de Parfum árabe masculino Dhahab Green 100ml original.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["perfume", "arabe", "masculino", "dhahab", "asad green", "100ml", "eau de parfum", "ambroxan", "original"],
  },
  {
    id: "prod-link-21SjPte",
    sku: "DIG-DAY-034",
    slug: "kit-material-escolar-completo-lapis-cor-canetas-marca-texto",
    name: "Kit Material Escolar Completo Lápis Cor Canetas Marca Texto",
    shortDescription: "Kit escolar com 37 itens para volta às aulas: canetas hidrográficas, marca-textos, esferográficas, lápis grafite e de cor, borrachas, apontador e cola escolar.",
    description: `KIT ESCOLAR INFANTIL COMPLETO – TUDO O QUE A CRIANÇA PRECISA PARA ESTUDAR E CRIAR
Garanta praticidade, economia e organização para a volta às aulas com um kit escolar completo, reunindo os principais materiais utilizados no dia a dia escolar. Ideal para atividades de escrita, desenho, pintura, trabalhos escolares e tarefas educativas.
Perfeito para crianças da Educação Infantil e Ensino Fundamental, este kit oferece itens essenciais para estimular a criatividade, o aprendizado e o desenvolvimento das habilidades motoras.
Com materiais coloridos e de fácil utilização, o kit auxilia nas atividades escolares dentro e fora da sala de aula, proporcionando mais praticidade para pais, responsáveis e professores.
Conteúdo completo e pronto para uso, evitando a necessidade de comprar os itens separadamente.
CONTEÚDO DO KIT
• 12 Canetas Hidrográficas Coloridas
• 3 Marca-Textos Neon
• 3 Canetas Esferográficas (Azul, Preta e Vermelha)
• 3 Lápis Grafite Nº 2 HB Sextavados
• 2 Borrachas Brancas Escolares
• 1 Apontador Com Depósito
• 12 Lápis de Cor Grandes Atóxicos
• 1 Cola Líquida Escolar 40g Não Tóxica
BENEFÍCIOS
• Kit completo para uso escolar
• Ideal para volta às aulas
• Estimula criatividade e aprendizado
• Excelente custo-benefício
• Materiais coloridos e divertidos
• Fácil de transportar e organizar
• Itens essenciais para atividades escolares
• Produto indicado para crianças e estudantes
INDICAÇÃO
• Educação Infantil
• Ensino Fundamental
• Atividades escolares
• Desenhos e pinturas
• Trabalhos escolares
• Uso em casa ou na escola
FAQ
O kit já vem completo para uso?
Sim. Todos os itens informados na descrição acompanham o produto.
Os lápis de cor são atóxicos?
Sim. Os lápis de cor são produzidos com material atóxico.
A cola é segura para crianças?
Sim. A cola escolar é não tóxica e indicada para atividades escolares.
O apontador possui reservatório?
Sim. O apontador acompanha depósito para armazenar as aparas.
Este kit serve para volta às aulas?
Sim. É um kit completo com os principais materiais utilizados por estudantes da Educação Infantil e Ensino Fundamental.
Garantia do vendedor: 30 dias`,
    highlights: [
      "Kit com 37 itens: 12 canetas hidrográficas, 3 marca-textos neon, 3 esferográficas, 3 lápis grafite, 12 lápis de cor, 2 borrachas, 1 apontador e 1 cola líquida",
      "Indicado para Educação Infantil e Ensino Fundamental, em casa ou na escola",
      "Lápis de cor grandes atóxicos e cola líquida escolar 40g não tóxica",
      "Apontador com depósito para aparas e borrachas brancas escolares",
    ],
    categoryId: "dia-a-dia",
    price: 34.9,
    compareAtPrice: 59.99,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-21SjPte-1.jpg", alt: "Kit Material Escolar Completo Lápis Cor Canetas Marca Texto — imagem 1" },
      { src: "/images/products/meli-prod-link-21SjPte-2.jpg", alt: "Kit Material Escolar Completo Lápis Cor Canetas Marca Texto — imagem 2" },
      { src: "/images/products/meli-prod-link-21SjPte-3.jpg", alt: "Kit Material Escolar Completo Lápis Cor Canetas Marca Texto — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 534,
    stockStatus: "in_stock",
    specs: [
      { label: "Quantidade de peças", value: "37 itens (specs do anúncio: 8 tipos de itens)" },
      { label: "Canetas hidrográficas", value: "12 coloridas" },
      { label: "Marca-textos", value: "3 neon" },
      { label: "Canetas esferográficas", value: "3 (azul, preta e vermelha)" },
      { label: "Lápis grafite", value: "3 Nº 2 HB sextavados" },
      { label: "Lápis de cor", value: "12 grandes atóxicos" },
      { label: "Borrachas", value: "2 brancas escolares" },
      { label: "Apontador", value: "1 com depósito" },
      { label: "Cola líquida", value: "1 escolar 40g não tóxica" },
      { label: "Tesoura inclusa", value: "Não" },
      { label: "Indicação", value: "Educação Infantil e Ensino Fundamental" },
      { label: "Garantia do vendedor", value: "30 dias" },
    ],
    curationNote: "Oferta com 41% OFF sobre o preço anterior (R$ 59,99); kit escolar completo com 37 itens para Educação Infantil e Ensino Fundamental.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["material escolar", "kit", "lapis de cor", "canetas", "marca texto", "volta as aulas", "borracha", "apontador", "cola"],
  },
  {
    id: "prod-link-11nKwoA",
    sku: "DIG-DAY-035",
    slug: "medidor-pressao-arterial-digital-nixzen-voz-portugues",
    name: "Aparelho Medidor de Pressão Arterial Aferidor Monitor Digital Uso Doméstico Automático Residencial Pressão De Braço Braçadeira Pulso Manguito Ajustável Memória Leitura Adultos Crianças Portátil Nixzen",
    shortDescription: "Medidor de pressão arterial digital Nixzen com voz em português, display LCD amplo, memória para 2 usuários (99 medições cada), detecção de arritmia e braçadeira ajustável.",
    description: `IMPORTANTE - Funciona com 4 pilhas AA (não inclusas) para uso portátil.
Também pode ser utilizado através do cabo USB conectado à tomada.
Sem as pilhas instaladas, o aparelho funciona normalmente quando conectado à energia via USB.
Monitore sua saúde com praticidade, precisão e segurança. O Medidor de Pressão Arterial Digital foi desenvolvido para proporcionar medições rápidas e confiáveis da pressão arterial e frequência cardíaca, sendo ideal para uso doméstico ou durante viagens.
Com função de voz em português, visor LCD de fácil leitura e operação simplificada, é a escolha perfeita para adultos, idosos e pessoas que desejam acompanhar sua saúde cardiovascular diariamente.
Principais Benefícios
- Voz em Português
Anuncia os resultados de forma clara e audível, facilitando o uso por idosos e pessoas com dificuldades visuais.
- Memória para 2 Usuários
Armazena até 99 medições para cada usuário, permitindo um acompanhamento individual e histórico completo das aferições.
- Detecção de Arritmia Cardíaca
Identifica batimentos cardíacos irregulares durante a medição, oferecendo maior segurança no monitoramento da saúde.
- Indicador de Hipertensão
Alerta automaticamente quando os níveis de pressão arterial estão acima dos valores recomendados.
- Medição Rápida e Precisa
Tecnologia automática que realiza a aferição da pressão arterial e dos batimentos cardíacos em poucos segundos.
- Display LCD Amplo
Tela grande com números de fácil visualização para uma leitura rápida e confortável.
- Portátil e Leve
Compacto e fácil de transportar, ideal para uso em casa, no trabalho ou em viagens.
- Braçadeira Ajustável
Confortável e adaptável para diferentes tamanhos de braço.
- Alimentação
Funciona com 4 pilhas AA (não inclusas) para uso portátil.
Também pode ser utilizado através do cabo USB conectado à tomada.
Sem as pilhas instaladas, o aparelho funciona normalmente quando conectado à energia via USB.
Especificações
Marca: Nixzen
Tipo: Medidor de Pressão Arterial Digital Automático
Função de voz: Português
Memória: 2 usuários com até 99 registros cada
Detector de arritmia: Sim
Indicador de hipertensão: Sim
Operação: Botão único
- Conteúdo da Embalagem
01 Medidor de Pressão Digital Automático
01 Braçadeira Ajustável
01 Cabo USB
01 Manual de Instruções
Garanta mais tranquilidade e controle da sua saúde com um equipamento prático, confiável e fácil de usar no dia a dia - Nixzen`,
    highlights: [
      "Medição automática da pressão arterial e frequência cardíaca com operação de botão único",
      "Função de voz em português e display LCD amplo de fácil leitura",
      "Memória para 2 usuários com até 99 medições cada",
      "Detecção de arritmia cardíaca e indicador de hipertensão",
      "Braçadeira ajustável; funciona com 4 pilhas AA (não inclusas) ou cabo USB",
    ],
    categoryId: "dia-a-dia",
    price: 40.9,
    compareAtPrice: 79.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-11nKwoA-1.jpg", alt: "Aparelho Medidor de Pressão Arterial Aferidor Monitor Digital Uso Doméstico Automático Residencial Pressão De Braço Braçadeira Pulso Manguito Ajustável Memória Leitura Adultos Crianças Portátil Nixzen — imagem 1" },
      { src: "/images/products/meli-prod-link-11nKwoA-2.jpg", alt: "Aparelho Medidor de Pressão Arterial Aferidor Monitor Digital Uso Doméstico Automático Residencial Pressão De Braço Braçadeira Pulso Manguito Ajustável Memória Leitura Adultos Crianças Portátil Nixzen — imagem 2" },
      { src: "/images/products/meli-prod-link-11nKwoA-3.jpg", alt: "Aparelho Medidor de Pressão Arterial Aferidor Monitor Digital Uso Doméstico Automático Residencial Pressão De Braço Braçadeira Pulso Manguito Ajustável Memória Leitura Adultos Crianças Portátil Nixzen — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 22432,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "Nixzen" },
      { label: "Tipo", value: "Medidor de pressão arterial digital automático de braço" },
      { label: "Função de voz", value: "Português" },
      { label: "Display", value: "LCD amplo" },
      { label: "Memória", value: "2 usuários, até 99 registros cada" },
      { label: "Detecção de arritmia", value: "Sim" },
      { label: "Indicador de hipertensão", value: "Sim" },
      { label: "Operação", value: "Botão único" },
      { label: "Alimentação", value: "4 pilhas AA (não inclusas) ou cabo USB conectado à tomada" },
      { label: "Conteúdo da embalagem", value: "1 medidor, 1 braçadeira ajustável, 1 cabo USB, 1 manual de instruções" },
    ],
    curationNote: "Oferta com 48% OFF sobre o preço anterior (R$ 79,90); medidor digital Nixzen com voz em português e memória para 2 usuários.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["medidor", "pressao arterial", "aferidor", "nixzen", "digital", "voz portugues", "arritmia", "bracadeira", "lcd"],
  },
  {
    id: "prod-link-1bKnQep",
    sku: "DIG-HOME-036",
    slug: "jogo-6-tacas-champanhe-cristal-gastro-colibri-titanium-180ml",
    name: "Jogo 6 Taças De Champanhe Espumante Cristal Gastro Colibri Titanium 180ml Pítia",
    shortDescription: "Jogo com 6 taças de cristal Pítia Gastro Colibri Titanium para champanhe e espumante, 180ml, 23,5cm de altura e 7,5cm de diâmetro.",
    description: `Eleve suas celebrações a outro nível com este sofisticado conjunto de taças para champanhe e espumante. Desenvolvidas para valorizar cada detalhe da bebida, elas proporcionam uma experiência única, unindo elegância, brilho e funcionalidade.
Com design moderno e delicado, as taças possuem 23,5 cm de altura, 7,5 cm de diâmetro e capacidade de 180ml — medidas ideais para preservar o perlage (as borbulhas) e intensificar aromas e sabores, tornando cada brinde ainda mais especial.
Fabricadas em cristal de alta qualidade, oferecem transparência impecável e brilho intenso, destacando a beleza da bebida e trazendo mais sofisticação à mesa. O acabamento refinado e o formato elegante combinam perfeitamente com diferentes ocasiões, desde eventos formais até encontros mais intimistas.
=============================================================================
DESTAQUES
• Cristal de alta qualidade com excelente brilho e transparência
• Formato ideal para valorizar o espumante e preservar as borbulhas
• Design sofisticado que combina com qualquer ocasião
• Perfeitas para jantares, festas, celebrações e presentes especiais
• Conjunto completo com 6 taças
=============================================================================
CARACTERÍSTICAS
• Capacidade: 180 ml
• Altura: 23,5 cm
• Diâmetro: 7,5 cm
• Material: Cristal
• Quantidade: 6 taças
=============================================================================
POR QUE ESCOLHER ESTE CONJUNTO?
Mais do que taças, este é um convite para transformar momentos simples em experiências memoráveis. Ideal para quem valoriza bom gosto, qualidade e quer impressionar em cada detalhe.
Perfeito também para presentear com elegância e sofisticação.`,
    highlights: [
      "Conjunto com 6 taças de cristal para champanhe e espumante, 180ml cada",
      "23,5 cm de altura e 7,5 cm de diâmetro da boca, formato que preserva o perlage",
      "Cristal de alta qualidade com transparência impecável e brilho intenso",
      "Ideal para jantares, festas, celebrações e presentes",
    ],
    categoryId: "casa-organizacao",
    price: 67.89,
    compareAtPrice: 118.99,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1bKnQep-1.jpg", alt: "Jogo 6 Taças De Champanhe Espumante Cristal Gastro Colibri Titanium 180ml Pítia — imagem 1" },
      { src: "/images/products/meli-prod-link-1bKnQep-2.jpg", alt: "Jogo 6 Taças De Champanhe Espumante Cristal Gastro Colibri Titanium 180ml Pítia — imagem 2" },
      { src: "/images/products/meli-prod-link-1bKnQep-3.jpg", alt: "Jogo 6 Taças De Champanhe Espumante Cristal Gastro Colibri Titanium 180ml Pítia — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 829,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / linha", value: "Pítia — Gastro Colibri Titanium" },
      { label: "Conteúdo", value: "6 taças de champanhe" },
      { label: "Material", value: "Cristal" },
      { label: "Capacidade", value: "180 ml cada" },
      { label: "Altura", value: "23,5 cm" },
      { label: "Diâmetro da boca", value: "7,5 cm" },
      { label: "Cor", value: "Transparente" },
      { label: "Bebida recomendada", value: "Champanhe / espumante" },
      { label: "Apto para lava-louças", value: "Não" },
      { label: "Descartável", value: "Não" },
    ],
    curationNote: "Oferta com 42% OFF sobre o preço anterior (R$ 118,99); jogo de 6 taças de cristal Pítia para champanhe, 180ml.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["tacas", "champanhe", "espumante", "cristal", "pitia", "gastro colibri", "titanium", "180ml", "jogo 6"],
  },
  {
    id: "prod-link-1ip5xWh",
    sku: "DIG-HOME-037",
    slug: "kit-2-cobertores-mantinhas-microfibra-casal",
    name: "Kit 2 Cobertor Mantinha Microfibra Casal Manta Macia Diversa",
    shortDescription: "Kit com 2 mantas decorativas de microfibra 100% poliéster, toque ultra macio, costura reforçada, laváveis na máquina; cores sortidas.",
    description: `CONFORTO E PRATICIDADE PARA O SEU DIA A DIA
*ATENÇÃO: O KIT COM DUAS MANTAS SORTIDAS NÃO TEM OPÇÃO DE ESCOLHA, O ENVIO SERÁ SORTIDO
Manta Decorativa em Microfibra Premium
Perfeita para deixar sua casa mais aconchegante, elegante e protegida!
Tecido Microfibra 100% Poliéster
Toque ultra macio, leve e confortável. Não desbota, não amassa e seca rápido.
Costura Reforçada e Resistente
Acabamento de alta qualidade que garante mais durabilidade e segurança no uso diário.
Proteção para seus móveis
Ideal para proteger sofás, poltronas e camas contra poeira, pelos, manchas e desgaste do dia a dia.
Leve, Macia e Versátil
Pode ser usada no sofá, cama, poltrona ou até em viagens e momentos de descanso.
Fácil de lavar
Lavável na máquina, prática no dia a dia e mantém a maciez por muito mais tempo.
Fácil para guardar
Dobrável, compacta e não ocupa muito espaço no armário.
Qualidade, conforto e beleza para deixar seu ambiente ainda mais acolhedor!
Garantia do vendedor: 7 dias`,
    highlights: [
      "Kit com 2 mantas decorativas de microfibra premium (100% poliéster), envio sortido",
      "Toque ultra macio, leve e confortável; não desbota, não amassa e seca rápido",
      "Costura reforçada e acabamento resistente para uso diário",
      "Protege sofás, poltronas e camas contra poeira, pelos e manchas; lavável na máquina",
    ],
    categoryId: "casa-organizacao",
    price: 41.09,
    compareAtPrice: 59.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1ip5xWh-1.jpg", alt: "Kit 2 Cobertor Mantinha Microfibra Casal Manta Macia Diversa — imagem 1" },
      { src: "/images/products/meli-prod-link-1ip5xWh-2.jpg", alt: "Kit 2 Cobertor Mantinha Microfibra Casal Manta Macia Diversa — imagem 2" },
      { src: "/images/products/meli-prod-link-1ip5xWh-3.jpg", alt: "Kit 2 Cobertor Mantinha Microfibra Casal Manta Macia Diversa — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.3,
    reviewCount: 7088,
    stockStatus: "in_stock",
    specs: [
      { label: "Conteúdo", value: "2 mantas/cobertores sortidos (sem escolha de cor)" },
      { label: "Material", value: "Microfibra 100% poliéster" },
      { label: "Toque", value: "Ultra macio, leve e confortável" },
      { label: "Acabamento", value: "Costura reforçada" },
      { label: "Uso", value: "Sofá, cama, poltrona, viagens e proteção de móveis" },
      { label: "Lavagem", value: "Lavável na máquina; não desbota, não amassa, seca rápido" },
      { label: "Garantia do vendedor", value: "7 dias" },
    ],
    curationNote: "Oferta com 31% OFF sobre o preço anterior (R$ 59,90); kit com 2 mantas de microfibra casal em cores sortidas.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["cobertor", "mantinha", "manta", "microfibra", "casal", "kit 2", "sofa", "decorativa", "sortida"],
  },
  {
    id: "prod-link-1TbW2K4",
    sku: "DIG-DAY-038",
    slug: "kit-relogio-feminino-champion-digital-ch40086v-dourado",
    name: "Kit Relógio Feminino Champion Digital CH40086V Dourado Pulseira em Elos em Aço Inoxidável com Colar e Brincos",
    shortDescription: "Kit relógio feminino Champion Digital CH40086V dourado com pulseira de aço inoxidável, vidro mineral, 3 ATM, retroiluminação, colar e brincos de brinde.",
    description: `VAMOS CONHECER MELHOR O RELÓGIO?
Informações Básicas
Marca: Champion
Referencia: CH40086V
Gênero: Feminino
Características
Composição do Vidro: Cristal Mineral
Material da Pulseira: Aço
Modelo : Digital
Mecanismo: Quartz
Alimentação: Bateria
Resistência à Água: 3 ATM
Diâmetro da Caixa: 3,7 cm x 4,0 cm
Com retroiluminação: Sim
Com luz LED automática: Sim
Observação importante sobre o Kit Colar E Brincos: O relógio vai exatamente como nas fotos. O Colar e os Brincos são um brinde e podem variar de acordo com o lote do fabricante, não sendo possível escolhe-los.`,
    highlights: [
      "Relógio Champion CH40086V feminino, movimento quartzo e display digital dourado",
      "Pulseira em elos de aço inoxidável, caixa metálica retangular e vidro mineral",
      "Resistência à água 3 ATM (30m), retroiluminação e luz LED automática, com calendário",
      "Acompanha kit colar e brincos de brinde (variam conforme o lote, sem escolha)",
    ],
    categoryId: "dia-a-dia",
    price: 225.25,
    compareAtPrice: 429,
    maxInstallments: 6,
    installmentLabel: "6x de R$ 37,54 sem juros",
    images: [
      { src: "/images/products/meli-prod-link-1TbW2K4-1.jpg", alt: "Kit Relógio Feminino Champion Digital CH40086V Dourado Pulseira em Elos em Aço Inoxidável com Colar e Brincos — imagem 1" },
      { src: "/images/products/meli-prod-link-1TbW2K4-2.jpg", alt: "Kit Relógio Feminino Champion Digital CH40086V Dourado Pulseira em Elos em Aço Inoxidável com Colar e Brincos — imagem 2" },
      { src: "/images/products/meli-prod-link-1TbW2K4-3.jpg", alt: "Kit Relógio Feminino Champion Digital CH40086V Dourado Pulseira em Elos em Aço Inoxidável com Colar e Brincos — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 4219,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Champion CH40086V (linha Luxo)" },
      { label: "Gênero", value: "Feminino" },
      { label: "Tipo / movimento", value: "Digital, quartzo" },
      { label: "Material da pulseira", value: "Aço inoxidável (elos), cor dourada" },
      { label: "Caixa", value: "Metal retangular dourado, 3,7 cm x 4,0 cm (specs: diâmetro 4 cm)" },
      { label: "Vidro", value: "Cristal mineral" },
      { label: "Resistência à água", value: "3 ATM / 30 m (não adequado para mergulho)" },
      { label: "Funções", value: "Calendário, retroiluminação e luz LED automática" },
      { label: "Bateria", value: "Óxido de lítio" },
      { label: "Peso / comprimento", value: "95 g / 19 cm" },
      { label: "Acessórios inclusos", value: "Colar e brincos de brinde (variam por lote, não escolhíveis)" },
    ],
    curationNote: "Oferta com 47% OFF sobre o preço anterior (R$ 429) e 6x de R$ 37,54 sem juros; relógio Champion com brinde de colar e brincos.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["relogio", "feminino", "champion", "digital", "ch40086v", "dourado", "aco inoxidavel", "colar", "brincos"],
  },
  {
    id: "prod-link-1c5kTxB",
    sku: "DIG-HOME-039",
    slug: "ventilador-portatil-ezra-recarregavel-100-velocidades-360",
    name: "Ventilador Portátil Ezra de Mesa Recarregável Com 100 Velocidades e Rotação 360°",
    shortDescription: "Ventilador portátil recarregável Ezra EZ-ZF01 com 100 posições de velocidade, rotação 360°, motor silencioso de 15 dB, autonomia de até 6h e cabo USB.",
    description: `Ventilador Portátil de Mesa 100 Velocidades Recarregável com Grampo – Versatilidade e Conforto Térmico – Pode ser pendurado na parede ou colocado sobre uma mesa, oferecendo duas opções de uso para atender às suas diferentes necessidades!
Ideal para quem busca conforto e praticidade, o Ventilador Portátil de Mesa com Grampo Recarregável é a solução perfeita para refrescar seu espaço de trabalho ou lazer. Com um design compacto e funcional, ele pode ser facilmente fixado em notebooks, mesas, cabeceiras e diversas superfícies, proporcionando ventilação eficiente onde você precisar. Seu motor silencioso garante o frescor sem ruídos incômodos, enquanto a rotação de 360 graus permite ajustar o fluxo de ar conforme sua preferência.
Alimentado por bateria recarregável de longa duração, este ventilador dispensa fios e tomadas, oferecendo total liberdade de uso. Com três velocidades ajustáveis, você pode escolher entre uma brisa suave, moderada ou potente, de acordo com sua necessidade. Além disso, suas três lâminas aerodinâmicas garantem um desempenho eficiente com baixo consumo de energia.
- Silencioso: Motor de alta eficiência que não compromete sua concentração
- Rotação 360°: Ajuste a direção do vento para maior conforto
- 100 posições de ajuste: Permite-lhe ajustar a velocidade do vento de acordo com as suas diferentes necessidades.
- Bateria de longa duração: Funciona sem fios, ideal para qualquer ambiente
- Baixo consumo de energia: Apenas 5W de potência (DC 5V-2A)
- Carregamento USB (cabo incluso)
Seja para o home office, estudos ou momentos de relaxamento, este ventilador portátil é a escolha perfeita para manter o ambiente sempre agradável!
ventilador de mao,mini ventilador portatil,ventilador de mão,ventilador recarregavel,ventilador portátil recarregável,ventilador portatil usb,ventilador para caminhão 12v,ventilador de mao portatil,mini ventilador portatil recarregavel,ventiladores portateis,mini ventilador portátil,mine ventilador,mini ventilador portatil para cilios,ventilador caminhao 12v,ventilador de maquiagem,mine ventilador usb,ventilador pra carro,ventilador portátil,entilador de mão,ventilador usb,ventilador portatil de mão,ventilado portatil`,
    highlights: [
      "Ventilador portátil Ezra EZ-ZF01 recarregável via USB, sem fios, com cabo incluso",
      "100 velocidades/posições de ajuste e rotação de 360° para direcionar o fluxo de ar",
      "Motor silencioso (15 dB) e potência de 10W, autonomia máxima de até 6 horas",
      "Pode ser usado sobre a mesa, pendurado ou fixado com grampo em diferentes superfícies",
    ],
    categoryId: "casa-organizacao",
    price: 52.99,
    compareAtPrice: 56.02,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1c5kTxB-1.jpg", alt: "Ventilador Portátil Ezra de Mesa Recarregável Com 100 Velocidades e Rotação 360° — imagem 1" },
      { src: "/images/products/meli-prod-link-1c5kTxB-2.jpg", alt: "Ventilador Portátil Ezra de Mesa Recarregável Com 100 Velocidades e Rotação 360° — imagem 2" },
      { src: "/images/products/meli-prod-link-1c5kTxB-3.jpg", alt: "Ventilador Portátil Ezra de Mesa Recarregável Com 100 Velocidades e Rotação 360° — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.5,
    reviewCount: 39,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Ezra EZ-ZF01" },
      { label: "Cor", value: "Violeta" },
      { label: "Velocidades", value: "100 posições de ajuste" },
      { label: "Rotação", value: "360°" },
      { label: "Alimentação", value: "Bateria recarregável (USB, cabo incluso) / corrente doméstica" },
      { label: "Autonomia máxima", value: "6 horas" },
      { label: "Potência", value: "10 W (descrição: 5W, DC 5V-2A)" },
      { label: "Nível de ruído", value: "15 dB" },
      { label: "Lâminas", value: "3 aerodinâmicas" },
      { label: "Dimensões", value: "11,5 cm (comprimento) x 11,8 cm (largura) x 15,8 cm (altura); diâmetro 11,5 cm" },
      { label: "Peso", value: "730 g" },
      { label: "Material", value: "Plástico" },
      { label: "Uso", value: "Mesa, parede ou fixado com grampo (home office, estudos, viagens)" },
    ],
    curationNote: "Oferta com 5% OFF sobre o preço anterior (R$ 56,02); ventilador portátil Ezra recarregável com 100 velocidades e rotação 360°.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["ventilador", "portatil", "recarregavel", "ezra", "100 velocidades", "360", "usb", "silencioso", "mesa"],
  },
  {
    id: "prod-link-2xTQrWV",
    sku: "DIG-HOME-040",
    slug: "jogo-panelas-ceramicas-gamma-vienna-stone-5-pecas-inducao",
    name: "Jogo Panela Ceramica Antiaderente 5pç Tampa Silicone Induçao",
    shortDescription: "Jogo de 5 panelas cerâmicas antiaderentes Gamma Vienna Stone Color com tampa de vidro temperado, 5 camadas, livre de PFOA, compatível com indução.",
    description: `Jogo de Panelas Cerâmicas Antiaderente Gamma – Linha Vienna Stone (05 Peças)
Elegância, saúde e máxima performance para a sua cozinha gourmet.
Descubra o prazer de cozinhar com o Jogo de Panelas Gamma. Este conjunto foi projetado para quem não abre mão de sofisticação e eficiência. Com um design moderno e acabamento premium, as peças se adaptam perfeitamente a cozinhas contemporâneas, sendo totalmente compatíveis com fogões de indução e cooktops.
Diferenciais de Qualidade
Tecnologia de 5 Camadas: Construídas para durar, as panelas possuem desde base de indução até revestimento antidesgaste, garantindo que o calor se espalhe de forma uniforme.
Culinária Saudável: O revestimento cerâmico é 100% livre de PFOA e metais pesados, permitindo preparar receitas com menos óleo e total segurança para sua família.
Praticidade no Dia a Dia: O sistema antiaderente avançado evita que os alimentos grudem, tornando a limpeza muito mais rápida e simples.
Controle Total: Acompanha tampas de vidro temperado que permitem monitorar o preparo dos alimentos sem perder o calor ou a suculência.
Ficha Técnica
Marca: Gamma (Linha Vienna Stone Color)
Material: Alumínio com Revestimento Cerâmico
Cores Disponíveis: Bege, Preto e Vermelho
Espessura: 5mm na borda
Camadas: 5 camadas (Antiaderente, Antidesgaste, Alumínio, Pintura Resistente e Base Indução)
Compatibilidade: Indução, Gás, Elétrico e Vitrocerâmico
Segurança: Livre de PFOA e Metais Pesados
O que vem na caixa?
01 Caçarola: 20 cm
01 Panela: 18 cm
01 Panela: 16 cm
01 Frigideira: 20 cm
01 Protetor de silicone (Ideal para conservar o revestimento)
Garantia do vendedor: 90 dias`,
    highlights: [
      "Conjunto de 5 peças: caçarola 20cm, panelas 18cm e 16cm, frigideira 20cm e protetor de silicone",
      "Revestimento cerâmico antiaderente de 5 camadas, 100% livre de PFOA e metais pesados",
      "Compatível com indução, gás, elétrico e vitrocerâmico; espessura de 5mm na borda",
      "Tampas de vidro temperado para acompanhar o preparo sem perder calor; garantia de 90 dias",
    ],
    categoryId: "casa-organizacao",
    price: 278.99,
    compareAtPrice: 491.41,
    maxInstallments: 6,
    installmentLabel: "6x de R$ 46,50 sem juros",
    images: [
      { src: "/images/products/meli-prod-link-2xTQrWV-1.jpg", alt: "Jogo Panela Ceramica Antiaderente 5pç Tampa Silicone Induçao — imagem 1" },
      { src: "/images/products/meli-prod-link-2xTQrWV-2.jpg", alt: "Jogo Panela Ceramica Antiaderente 5pç Tampa Silicone Induçao — imagem 2" },
      { src: "/images/products/meli-prod-link-2xTQrWV-3.jpg", alt: "Jogo Panela Ceramica Antiaderente 5pç Tampa Silicone Induçao — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 1961,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / linha", value: "Gamma — Vienna Stone Color" },
      { label: "Material", value: "Alumínio com revestimento cerâmico antiaderente" },
      { label: "Construção", value: "5 camadas (antiaderente, antidesgaste, alumínio, pintura resistente e base de indução)" },
      { label: "Espessura", value: "5 mm na borda" },
      { label: "Peças incluídas", value: "Caçarola 20 cm, panela 18 cm, panela 16 cm, frigideira 20 cm, protetor de silicone" },
      { label: "Tampas", value: "Vidro temperado" },
      { label: "Compatibilidade", value: "Indução, gás, elétrico e vitrocerâmico" },
      { label: "Segurança", value: "Livre de PFOA e metais pesados" },
      { label: "Cores disponíveis", value: "Bege, preto e vermelho (specs: vermelho)" },
      { label: "Material do cabo", value: "Plástico" },
      { label: "Garantia do vendedor", value: "90 dias" },
    ],
    curationNote: "Oferta com 43% OFF sobre o preço anterior (R$ 491,41) e 6x de R$ 46,50 sem juros; jogo Gamma de 5 peças com revestimento cerâmico.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["jogo panelas", "gamma", "ceramica", "antiaderente", "5 pecas", "inducao", "vienna stone", "tampa silicone", "pfoa"],
  },
  {
    id: "prod-link-2X4uDKK",
    sku: "DIG-HOME-041",
    slug: "panela-pressao-ceramica-dinda-home-4-2l-cinza",
    name: "Panela de Pressão Cerâmica Dinda Home Premium Antiaderente Elétricos, Gás, Halógenas, Indução",
    shortDescription: "Panela de pressão cerâmica Dinda Home Premium 4,2L cinza, antiaderente, base tripla, cabos de baquelite amadeirado e 3 válvulas de segurança; compatível com todos os fogões.",
    description: `Panela de Pressão Cerâmica Premium 4,2 Litros – Cinza | Segurança, Elegância e Alto Desempenho
Leve mais praticidade, segurança e sofisticação para a sua cozinha com a Panela de Pressão Premium Dinda Home. Desenvolvida para quem busca desempenho superior e um acabamento elegante, ela combina tecnologia, resistência e um design moderno para tornar o preparo das refeições mais rápido e eficiente.
Seu revestimento cerâmico proporciona excelente desempenho no preparo dos alimentos, enquanto o acabamento na cor cinza e os cabos com efeito amadeirado conferem um visual sofisticado que valoriza qualquer cozinha.
Destaques do Produto
- Revestimento cerâmico de alta qualidade.
- Design premium na elegante cor cinza.
- Cabos com acabamento amadeirado em baquelite de alta resistência térmica, proporcionando conforto e segurança durante o manuseio.
- Capacidade ideal para o preparo de refeições para toda a família.
- Sistema de fechamento seguro e fácil utilização.
- Válvula de alarme.
- Válvula de segurança.
- Válvula de travamento.
Esse conjunto foi desenvolvido para oferecer maior confiabilidade durante o preparo dos alimentos, proporcionando um funcionamento seguro quando utilizada conforme as instruções de uso.
Especificações Técnicas
* Capacidade: 4,2 litros
* Diâmetro: 20 cm
* Altura: 14,5 cm
* Largura total (com cabos): 40 cm
* Cor: Cinza
* Revestimento interno: Cerâmico
* Material dos cabos: Baquelite com acabamento amadeirado
Compatível com todos os tipos de fogão!!!!
Por que escolher esta panela?
* Cozimento rápido e eficiente.
* Acabamento sofisticado de segmento premium.
* Cabos ergonômicos que permanecem mais confortáveis ao toque.
* Excelente combinação entre beleza, funcionalidade e segurança.
* Ideal para o preparo de carnes, feijão, sopas, legumes e diversas outras receitas.
Conteúdo da embalagem
* 1 Panela de Pressão Cerâmica Premium 4,2 Litros – Cor Cinza.
**Importante:** Antes do primeiro uso, leia atentamente o manual de instruções e realize os procedimentos recomendados pelo fabricante para garantir o melhor desempenho e a maior durabilidade do produto.`,
    highlights: [
      "Capacidade de 4,2 litros e diâmetro de 20 cm, com revestimento cerâmico antiaderente livre de PFOA",
      "Compatível com fogões elétricos, a gás, halógenos e de indução (base tripla)",
      "3 sistemas de segurança: válvula de alarme, válvula de segurança e válvula de travamento",
      "Cabos ergonômicos em baquelite com acabamento amadeirado; registro INMETRO 004716/2025",
    ],
    categoryId: "casa-organizacao",
    price: 159.8,
    compareAtPrice: 439.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-2X4uDKK-1.jpg", alt: "Panela de Pressão Cerâmica Dinda Home Premium Antiaderente Elétricos, Gás, Halógenas, Indução — imagem 1" },
      { src: "/images/products/meli-prod-link-2X4uDKK-2.jpg", alt: "Panela de Pressão Cerâmica Dinda Home Premium Antiaderente Elétricos, Gás, Halógenas, Indução — imagem 2" },
      { src: "/images/products/meli-prod-link-2X4uDKK-3.jpg", alt: "Panela de Pressão Cerâmica Dinda Home Premium Antiaderente Elétricos, Gás, Halógenas, Indução — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 147,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / linha", value: "Dinda Home Premium" },
      { label: "Capacidade", value: "4,2 L" },
      { label: "Diâmetro", value: "20 cm" },
      { label: "Altura x largura total", value: "14,5 cm x 40 cm" },
      { label: "Peso", value: "1,4 kg" },
      { label: "Cor", value: "Cinza" },
      { label: "Revestimento interno", value: "Cerâmico antiaderente, livre de PFOA" },
      { label: "Material dos cabos", value: "Baquelite com acabamento amadeirado" },
      { label: "Tipo de base", value: "Tripla (elétricos, gás, halógenas e indução)" },
      { label: "Segurança", value: "3 sistemas (alarme, segurança e travamento)" },
      { label: "Certificação INMETRO", value: "004716/2025" },
      { label: "Apto para lava-louças", value: "Não" },
    ],
    curationNote: "Oferta com 63% OFF sobre o preço anterior (R$ 439,90); panela de pressão cerâmica Dinda Home 4,2L com 3 válvulas de segurança.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["panela pressao", "ceramica", "dinda home", "4,2l", "antiaderente", "inducao", "inmetro", "baquelite", "cinza"],
  },
  {
    id: "prod-link-2LLRCKR",
    sku: "DIG-HOME-042",
    slug: "fogareiro-portatil-gas-zaza-camping-maleta-acendimento",
    name: "Fogareiro Portátil a Gás ZAZÁ Para Camping Com Maleta e Acendimento Automático",
    shortDescription: "Fogareiro portátil a gás ZAZÁ de 1 boca para camping com acendimento automático, controle de chama, trava LOCK/UNLOCK, protetor contra vento e maleta rígida.",
    description: `Leve praticidade para camping, pesca, viagens e atividades ao ar livre.
O Fogareiro Portátil a Gás de 1 Boca combina tamanho compacto, acendimento automático e controle de chama para facilitar o preparo das refeições. Acompanha maleta rígida, tornando muito mais prático guardar e transportar o fogareiro.
DESTAQUES:
- Acendimento automático integrado
- Controle de intensidade da chama
- Utiliza gás butano EN521
- Compartimento próprio para o cartucho
- Sistema de trava LOCK/UNLOCK
- Protetor contra vento
- Grelha para sustentação da panela
- Indicado para panelas de até 20 cm
- Maleta rígida inclusa
- Compacto e fácil de transportar
MEDIDAS DO FOGAREIRO
34 × 26 × 7 cm
Peso aproximado: 1,25 kg
MALETA
30 × 35 × 9 cm
Peso informado: 1,70 kg
COMBUSTÍVEL
Utilizar gás butano EN521 compatível com o aparelho.
ATENÇÃO: o cartucho de gás não acompanha o produto e deve ser adquirido separadamente.
CONTEÚDO
- 1 Fogareiro portátil
- 1 Maleta para transporte
- Manual de instruções
IMPORTANTE
Utilize o fogareiro somente em superfície horizontal e em local adequadamente ventilado. Não utilize próximo a materiais inflamáveis. Siga todas as orientações de instalação, utilização e segurança presentes no manual.
Praticidade para preparar suas refeições onde uma cozinha convencional não está disponível.`,
    highlights: [
      "Acendimento automático integrado e controle de intensidade da chama",
      "Utiliza gás butano EN521 com compartimento próprio para o cartucho (vendido separadamente)",
      "Trava LOCK/UNLOCK, protetor contra vento e grelha para panelas de até 20 cm",
      "Acompanha maleta rígida para transporte (dimensões do fogareiro: 34 × 26 × 7 cm)",
    ],
    categoryId: "casa-organizacao",
    price: 76.9,
    compareAtPrice: 119.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-2LLRCKR-1.jpg", alt: "Fogareiro Portátil a Gás ZAZÁ Para Camping Com Maleta e Acendimento Automático — imagem 1" },
      { src: "/images/products/meli-prod-link-2LLRCKR-2.jpg", alt: "Fogareiro Portátil a Gás ZAZÁ Para Camping Com Maleta e Acendimento Automático — imagem 2" },
      { src: "/images/products/meli-prod-link-2LLRCKR-3.jpg", alt: "Fogareiro Portátil a Gás ZAZÁ Para Camping Com Maleta e Acendimento Automático — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 1246,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca", value: "ZAZÁ Utilidades para o Seu Lar" },
      { label: "Tipo", value: "Fogareiro portátil a gás de 1 boca" },
      { label: "Acendimento", value: "Automático integrado" },
      { label: "Controle de chama", value: "Sim" },
      { label: "Combustível", value: "Gás butano EN521 (cartucho não incluso)" },
      { label: "Trava", value: "Sistema LOCK/UNLOCK" },
      { label: "Protetor contra vento", value: "Sim" },
      { label: "Panelas suportadas", value: "Até 20 cm" },
      { label: "Medidas do fogareiro", value: "34 × 26 × 7 cm — approx. 1,25 kg" },
      { label: "Maleta", value: "30 × 35 × 9 cm — 1,70 kg informado" },
      { label: "Conteúdo", value: "1 fogareiro, 1 maleta rígida e manual de instruções" },
    ],
    curationNote: "Oferta com 35% OFF sobre o preço anterior (R$ 119,90); fogareiro ZAZÁ com maleta rígida para camping, pesca e viagens.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["fogareiro", "portatil", "gas", "zaza", "camping", "maleta", "acendimento automatico", "butano", "en521"],
  },
  {
    id: "prod-link-1hbkPUs",
    sku: "DIG-DAY-043",
    slug: "kit-relogio-feminino-colar-pingente-brincos-ouro-18k",
    name: "Relógio Feminino+ Colar Pingente Brincos Folheado A Ouro 18k",
    shortDescription: "Kit feminino folheado a ouro 18k com relógio analógico, colar elo português 40cm, pingente e brincos com zircônia, caixa preta e nota fiscal.",
    description: `PROMOÇÃO!!
PRODUTO FOLHEADO A OURO 18K!!
FOTOS REAIS DO PRODUTO!
ACOMPANHA NOTA FISCAL!
ENVIO IMEDIATO!
POSSUI GARANTIA!
O modelo do relógio pode variar conforme nosso estoque.
O modelo do colar e brinco pode variar conforme nosso estoque.
Qualquer dúvida, nos mande uma pergunta, será um prazer atendê-los!
Itens incluso no pacote:
-1 Relógio de pulso feminino
-1 Colar 40cm / elo português / 0,5mm de espessura / Folheado A Ouro 18K
-1 Pingente / Pedra Zircônia / Folheado A Ouro 18K.
-1 Par de brincos / Pedras Zircônia /Folheados a Ouro 18K.
-1 Caixinha para o relógio na COR PRETA
Garantia do vendedor: 30 dias
Garantia do vendedor: 30 dias`,
    highlights: [
      "Relógio feminino analógico de movimento quartzo, caixa em aço inoxidável e pulseira de silicone dourada",
      "Colar 40cm elo português 0,5mm, pingente e par de brincos com pedras de zircônia, folheados a ouro 18k",
      "Acompanha caixinha preta para o relógio e nota fiscal",
      "Modelos do relógio, colar e brincos podem variar conforme o estoque; garantia de 30 dias",
    ],
    categoryId: "dia-a-dia",
    price: 39.9,
    compareAtPrice: 79.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-1hbkPUs-1.jpg", alt: "Relógio Feminino+ Colar Pingente Brincos Folheado A Ouro 18k — imagem 1" },
      { src: "/images/products/meli-prod-link-1hbkPUs-2.jpg", alt: "Relógio Feminino+ Colar Pingente Brincos Folheado A Ouro 18k — imagem 2" },
      { src: "/images/products/meli-prod-link-1hbkPUs-3.jpg", alt: "Relógio Feminino+ Colar Pingente Brincos Folheado A Ouro 18k — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.5,
    reviewCount: 6359,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / linha", value: "Push Top — Dia dos namorados" },
      { label: "Conteúdo", value: "1 relógio feminino, 1 colar 40cm, 1 pingente, 1 par de brincos, 1 caixinha preta" },
      { label: "Acabamento", value: "Folheado a ouro 18k" },
      { label: "Relógio", value: "Analógico, quartzo, caixa quadrada de aço inoxidável, pulseira de silicone dourada" },
      { label: "Colar", value: "40 cm, elo português, 0,5 mm de espessura" },
      { label: "Pedras", value: "Zircônia no pingente e nos brincos" },
      { label: "Resistência à água", value: "Não" },
      { label: "Peso", value: "100 g" },
      { label: "Garantia do vendedor", value: "30 dias" },
      { label: "Observação", value: "Modelos podem variar conforme o estoque" },
    ],
    curationNote: "Oferta com 50% OFF sobre o preço anterior (R$ 79,90); kit relógio, colar, pingente e brincos folheados a ouro 18k.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["relogio feminino", "colar", "pingente", "brincos", "folheado ouro 18k", "zirconia", "push top", "kit presente"],
  },
  {
    id: "prod-link-1t2pdA3",
    sku: "DIG-HOME-044",
    slug: "kit-banheiro-3-pecas-tapete-bolinha-antiderrapante",
    name: "Kit Banheiro 3 Peças Tapete Bolinha Antiderrapante Premium",
    shortDescription: "Kit de banheiro 3 peças em microfibra chenille bolinha/pipoca com base antiderrapante: tapete de chão, contorno de vaso e capa para tampa.",
    description: `Proporcione mais conforto e elegância para o seu banheiro com o nosso Jogo de Tapetes Pipoca. Este kit é fabricado em microfibra de alta qualidade, garantindo um toque extremamente macio e uma absorção de água superior, mantendo o ambiente seco e organizado.
O design com relevo em bolinhas não apenas decora o ambiente com modernidade, mas também oferece uma sensação relaxante ao pisar. Além disso, todos os tapetes possuem base antiderrapante para garantir a segurança da sua família.
Diferenciais do Produto:
Tecnologia Soft Touch: Microfibra que oferece maciez extrema.
Segurança: Base antiderrapante que adere ao piso, evitando deslizes.
Alta Absorção: Secagem rápida das solas dos pés e do chão.
Praticidade: Fácil de lavar e secar.
Dimensões do Kit (3 Peças):
Tapete Retangular de Chão: 38cm x 58cm
Tapete Contorno de Vaso (U): 40cm x 50cm
Capa para Tampa de Vaso: 43cm x 50cm
Especificações Técnicas:
Material: 100% Poliéster (Microfibra Chenille).
Base: Revestimento antiderrapante.
Modelo: Pipoca / Bolinha.
Cuidados com a Lavagem:
Para preservar a vida útil e a maciez do seu produto, recomendamos:
Lavar à mão ou na máquina em ciclo delicado.
Utilizar preferencialmente sacos de lavagem para evitar o desgaste das fibras.
Utilizar sabão neutro e evitar alvejantes à base de cloro.
Secar à sombra. Não utilizar secadora de tambor, pois o calor excessivo pode danificar a base antiderrapante.
Não passar a ferro.
Perguntas Frequentes (FAQ):
1. O produto é realmente antiderrapante?
Sim, a base dos tapetes possui um revestimento que garante aderência ao piso, proporcionando muito mais segurança ao sair do banho ou circular pelo banheiro.
2. A capa serve em vasos quadrados ou apenas ovais?
A medida de 43x50cm é o padrão de mercado que atende com facilidade a maioria dos vasos ovais e convencionais. Para vasos quadrados de tamanho grande, recomendamos conferir as medidas antes da compra.
3. O tapete solta as bolinhas com o tempo?
Não. O acabamento é reforçado e a microfibra é tecida de forma a garantir que o produto mantenha sua estrutura original mesmo após diversas lavagens, desde que seguidas as instruções de cuidado.
Conteúdo da Embalagem:
01 Tapete Retangular, 01 Tapete Contorno de Vaso e 01 Capa para Tampa de Vaso.
Garantia do vendedor: 7 dias`,
    highlights: [
      "Kit de 3 peças em microfibra chenille com relevo bolinha/pipoca: tapete 38x58cm, contorno de vaso 40x50cm e capa de tampa 43x50cm",
      "Base antiderrapante que adere ao piso e alta absorção de água",
      "Toque macio Soft Touch, lavável à mão ou na máquina em ciclo delicado (até 40°C)",
      "Acabamento reforçado que não solta as bolinhas quando seguidas as instruções de lavagem",
    ],
    categoryId: "casa-organizacao",
    price: 84.9,
    maxInstallments: 3,
    installmentLabel: "3x de R$ 28,30 sem juros",
    images: [
      { src: "/images/products/meli-prod-link-1t2pdA3-1.jpg", alt: "Kit Banheiro 3 Peças Tapete Bolinha Antiderrapante Premium — imagem 1" },
      { src: "/images/products/meli-prod-link-1t2pdA3-2.jpg", alt: "Kit Banheiro 3 Peças Tapete Bolinha Antiderrapante Premium — imagem 2" },
      { src: "/images/products/meli-prod-link-1t2pdA3-3.jpg", alt: "Kit Banheiro 3 Peças Tapete Bolinha Antiderrapante Premium — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 500,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / linha", value: "Luziar Confecções — Banheiro" },
      { label: "Conteúdo", value: "1 tapete retangular 38x58cm, 1 contorno de vaso 40x50cm, 1 capa para tampa de vaso 43x50cm" },
      { label: "Material", value: "100% poliéster (microfibra chenille)" },
      { label: "Base", value: "Revestimento antiderrapante" },
      { label: "Modelo", value: "Pipoca / bolinha" },
      { label: "Peso", value: "500 g" },
      { label: "Absorção", value: "Sim" },
      { label: "Lavagem", value: "Máquina em ciclo delicado ou à mão, até 40°C, sabão neutro; sem alvejante" },
      { label: "Secagem", value: "À sombra; não usar secadora de tambor nem passar a ferro" },
      { label: "Garantia do vendedor", value: "7 dias" },
    ],
    curationNote: "Kit de banheiro 3 peças em microfibra pipoca com base antiderrapante, parcelado em 3x de R$ 28,30 sem juros.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["kit banheiro", "tapete", "bolinha", "pipoca", "antiderrapante", "microfibra", "chenille", "contorno vaso"],
  },
  {
    id: "prod-link-2Z1FHDy",
    sku: "DIG-DAY-045",
    slug: "kit-5-camisetas-basicas-masculina-dry-fit-lisa",
    name: "Kit 5 Camisetas Básicas Masculina Dry Fit Lisa Tradicional",
    shortDescription: "Kit com 5 camisetas básicas masculinas em Dry Fit liso, poliéster leve e respirável, manga curta, gola redonda e caimento reto.",
    description: `Descubra a versatilidade e eficiência do Kit 5 Camisetas Básicas Masculinas em Dry Fit, uma escolha perfeita para o seu dia a dia, treino na academia ou práticas esportivas. Confeccionadas com alta qualidade em poliéster, essas camisetas são leves e respiráveis, garantindo conforto em qualquer atividade.
O modelo de manga curta e gola redonda proporciona um ajuste clássico, enquanto a forma de caimento reta oferece liberdade de movimento. Ideal para quem busca praticidade e estilo, cada camiseta é projetada para acompanhar sua rotina, seja no trabalho ou durante um treino intenso.
As camisetas são projetadas para o homem moderno que valoriza tanto o desempenho quanto a aparência. Sua tecnologia Dry Fit afasta a umidade e mantém você seco e confortável, mesmo durante as atividades mais exigentes.
Invista em qualidade e conforto com estas camisetas, que tornam a sua experiência de vestir-se mais agradável e funcional. Uma escolha inteligente para quem não abre mão de estilo e praticidade, todas as camisetas são fundamentais para compor um guarda-roupa ativo e versátil.
Garantia de fábrica: 7 dias`,
    highlights: [
      "Kit com 5 camisetas básicas masculinas lisas em tecido Dry Fit de poliéster",
      "Tecnologia Dry Fit que afasta a umidade e mantém seco durante treinos e uso diário",
      "Manga curta, gola redonda e caimento reto para liberdade de movimento",
      "Leves e respiráveis, ideais para academia, trabalho e rotina ativa; garantia de fábrica de 7 dias",
    ],
    categoryId: "dia-a-dia",
    price: 53.9,
    compareAtPrice: 78.9,
    maxInstallments: 1,
    images: [
      { src: "/images/products/meli-prod-link-2Z1FHDy-1.jpg", alt: "Kit 5 Camisetas Básicas Masculina Dry Fit Lisa Tradicional — imagem 1" },
      { src: "/images/products/meli-prod-link-2Z1FHDy-2.jpg", alt: "Kit 5 Camisetas Básicas Masculina Dry Fit Lisa Tradicional — imagem 2" },
      { src: "/images/products/meli-prod-link-2Z1FHDy-3.jpg", alt: "Kit 5 Camisetas Básicas Masculina Dry Fit Lisa Tradicional — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.6,
    reviewCount: 16571,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / vendedor", value: "Zarabi" },
      { label: "Conteúdo", value: "5 camisetas básicas lisas" },
      { label: "Tecido", value: "Poliéster Dry Fit, leve e respirável" },
      { label: "Modelo", value: "Manga curta, gola redonda, caimento reto" },
      { label: "Uso", value: "Dia a dia, academia e práticas esportivas" },
      { label: "Garantia de fábrica", value: "7 dias" },
    ],
    curationNote: "Oferta com 31% OFF sobre o preço anterior (R$ 78,90); kit de 5 camisetas básicas masculinas em Dry Fit.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["camisetas", "dry fit", "kit 5", "masculina", "basica", "lisa", "zarabi", "academia", "poliester"],
  },
  {
    id: "prod-link-2cUmGZJ",
    sku: "DIG-HOME-046",
    slug: "mesa-dobravel-portatil-vira-maleta-180m-branca",
    name: "Mesa Dobrável Portátil Vira Maleta Leve Com Alça 1.80m Para Camping Pesca Churrasco Festas Área Externa Interna 6 Pessoas Cor Branco Cadeiras Inc",
    shortDescription: "Mesa dobrável portátil vira maleta de 1,80 m em plástico branco, com alça de transporte, pernas ajustáveis e capacidade de 150 kg; para camping, praia e churrasco.",
    description: `Mesa Dobrável Portátil Vira Maleta para Camping Praia Leve Plástico 180cm Branca
Tenha um lugar confortável para suas refeições ou momentos de lazer ao ar livre com a Mesa Dobrável Portátil Vira Maleta!
Confeccionada em Plástico, esta Mesa Dobrável Portátil possui tampo em Plástico e pernas dobráveis super resistentes, permitindo apoiar o necessário para uma refeição em família ou jogos de cartas com amigos, com total comodidade e segurança.
Firme e super prática de usar, a mesa maleta tem uma estrutura ideal para acomodar bem 2 ou mais pessoas. Leve e compacta, é perfeita para ser usada em praias, piqueniques no parque, no campo ou onde preferir.
A Mesa Dobrável Portátil Vira Maleta é leve, com pernas dobráveis e ajustáveis para se adequar às suas necessidades em termos de tamanho. Além disso, é fácil de transportar, pois vem com alça para transporte.
Características:
- Dobrável
- Portátil
- Ocupa pouco espaço
- Multiuso
- Transforma-se em Maleta
- Alça para Transporte
Especificações Técnicas:
- Altura Total: 74cm
- Largura: 74cm
- Comprimento: 1,80m
- Material: Plástico
- Peso Suportado: 150Kgs Distribuídos.`,
    highlights: [
      "Mesa dobrável portátil de 1,80 m × 74 cm × 74 cm que se transforma em maleta com alça para transporte",
      "Tampo e pernas em plástico resistente, com pernas dobráveis e ajustáveis",
      "Suporta até 150 kg distribuídos; acomoda 6 pessoas conforme o anúncio",
      "Para camping, praia, piquenique, churrasco, festas e áreas externas ou internas",
    ],
    categoryId: "casa-organizacao",
    price: 259.99,
    compareAtPrice: 520.9,
    maxInstallments: 12,
    installmentLabel: "12x de R$ 25,43",
    images: [
      { src: "/images/products/meli-prod-link-2cUmGZJ-1.jpg", alt: "Mesa Dobrável Portátil Vira Maleta Leve Com Alça 1.80m Para Camping Pesca Churrasco Festas Área Externa Interna 6 Pessoas Cor Branco Cadeiras Inc — imagem 1" },
      { src: "/images/products/meli-prod-link-2cUmGZJ-2.jpg", alt: "Mesa Dobrável Portátil Vira Maleta Leve Com Alça 1.80m Para Camping Pesca Churrasco Festas Área Externa Interna 6 Pessoas Cor Branco Cadeiras Inc — imagem 2" },
      { src: "/images/products/meli-prod-link-2cUmGZJ-3.jpg", alt: "Mesa Dobrável Portátil Vira Maleta Leve Com Alça 1.80m Para Camping Pesca Churrasco Festas Área Externa Interna 6 Pessoas Cor Branco Cadeiras Inc — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 3369,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / vendedor", value: "Cadeiras INC" },
      { label: "Tipo", value: "Mesa dobrável portátil vira maleta" },
      { label: "Cor", value: "Branco" },
      { label: "Comprimento", value: "1,80 m" },
      { label: "Largura", value: "74 cm" },
      { label: "Altura total", value: "74 cm" },
      { label: "Material", value: "Plástico" },
      { label: "Peso suportado", value: "150 kg distribuídos" },
      { label: "Capacidade", value: "6 pessoas (informada no título do anúncio)" },
      { label: "Transporte", value: "Dobra em maleta com alça" },
    ],
    curationNote: "Oferta com 50% OFF sobre o preço anterior (R$ 520,90), em até 12x de R$ 25,43; mesa dobrável vira maleta de 1,80 m para 6 pessoas.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["mesa dobravel", "vira maleta", "portatil", "180m", "camping", "churrasco", "praia", "branca", "cadeiras inc"],
  },
  {
    id: "prod-link-2zkuMVA",
    sku: "DIG-HOME-047",
    slug: "guarda-sol-ombrelone-3-metros-madeira-verde",
    name: "Guarda Sol Ombrelone Sombreiro 3 Metros Madeira Barraca",
    shortDescription: "Guarda-sol ombrelone central de 3 m com estrutura em madeira, tecido poliéster impermeável com proteção UV, haste bipartida e saída de ar no topo, na cor verde-escuro.",
    description: `Ombrelone Guarda-Sol Gigante 3 Metros Sombreiro Piscina Redondo Central Poliéster Tenda Mesa Alumínio
Tudo pronto para decorar seu Jardim? Com o nosso Ombrelone de Madeira você consegue inovar na sua piscina, varanda ou até mesmo na praia.
Ombrelone com estrutura em madeira, longa durabilidade e alta qualidade. A escolha perfeita para piscinas, jardins, ambientes externos, áreas de lazer e outros.
Além de deixar o ambiente mais charmoso, possui a capacidade de filtrar 100% dos raios UV nocivos à saúde, garantindo assim, uma proteção eficaz. Fabricado em Poliéster e Silver Coating o que proporciona uma proteção intensa dos raios solares. Tem como função se fixar em um local (devido ao seu tamanho e peso), proporcionando um grande espaço de lazer ao bloquear a luz do sol, e há também uma saída de ar no topo do Ombrelone que auxilia na sua estabilidade no chão.
Garanta seu produto de qualidade HOJE, com a entrega mais rápida da internet.
Características:
Ideal para Praias, Clubes, Residências e Hotelaria;
6 varetas em Madeira;
Cabo reto Reforçado;
Material: Poliéster de Alta Qualidade, apropriado para ambientes externos;
Armação em Madeira;
Não acompanha bolsa para carregar;
Diâmetro: 3 metros;
Diâmetro da Haste: 38mm, oferecendo mais resistência a ventos e chuvas fortes;
Funcional e Prático;
Podendo ser Branco, Bege ou Verde;
Conector de alumínio 15cm Dourado;
Boa Ventilação;
Peso: Aprox. 4Kg, portanto, deve ser movido com cautela para não causar danos.
OBS.: NÃO ACOMPANHA MESA E JOGO DE CADEIRAS.
Garantia do vendedor: 30 dias`,
    highlights: [
      "Diâmetro de 3 m e altura total de 2,45 m, com haste bipartida de madeira de 38 mm de diâmetro",
      "Tecido de poliéster com Silver Coating e proteção UV, impermeável, com saída de ar no topo para estabilidade",
      "6 varetas em madeira, cabo reto reforçado e conector de alumínio dourado de 15 cm",
      "Indicado para piscina, jardim, clube, praia e área de lazer; não acompanha base, mesa, cadeiras nem bolsa",
    ],
    categoryId: "casa-organizacao",
    price: 339,
    maxInstallments: 12,
    installmentLabel: "12x de R$ 33,16",
    images: [
      { src: "/images/products/meli-prod-link-2zkuMVA-1.jpg", alt: "Guarda Sol Ombrelone Sombreiro 3 Metros Madeira Barraca — imagem 1" },
      { src: "/images/products/meli-prod-link-2zkuMVA-2.jpg", alt: "Guarda Sol Ombrelone Sombreiro 3 Metros Madeira Barraca — imagem 2" },
      { src: "/images/products/meli-prod-link-2zkuMVA-3.jpg", alt: "Guarda Sol Ombrelone Sombreiro 3 Metros Madeira Barraca — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 1074,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "AVJ — Central" },
      { label: "Cor", value: "Verde-escuro" },
      { label: "Diâmetro", value: "3 m" },
      { label: "Altura total", value: "2,45 m" },
      { label: "Peso", value: "3 kg (descrição informa aproximadamente 4 kg)" },
      { label: "Estrutura", value: "Madeira, 6 varetas, haste bipartida de 38 mm" },
      { label: "Tecido", value: "Poliéster com Silver Coating" },
      { label: "Proteção UV", value: "Sim" },
      { label: "Impermeável", value: "Sim" },
      { label: "Altura ajustável", value: "Sim" },
      { label: "Acessórios incluídos", value: "Haste bipartida e conector de alumínio 15 cm dourado" },
      { label: "Base inclusa", value: "Não" },
      { label: "Usos recomendados", value: "Clube, fazenda, jardim, piscina, praia, sítio e área de lazer" },
      { label: "Garantia do vendedor", value: "30 dias" },
    ],
    curationNote: "Ombrelone AVJ de 3 metros com estrutura em madeira e proteção UV, em até 12x de R$ 33,16; base, mesa e cadeiras não acompanham.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["guarda sol", "ombrelone", "sombreiro", "3 metros", "madeira", "piscina", "praia", "protecao uv", "verde"],
  },
  {
    id: "prod-link-1yq6bre",
    sku: "DIG-HOME-048",
    slug: "guarda-sol-ombrelone-2m-franja-off-white",
    name: "Guarda Sol Ombrelone 2m Franja Sombreiro Piscina Praia Sol",
    shortDescription: "Ombrelone guarda-sol central de 2 m com franja na cor off-white, estrutura em alumínio, haste de 38 mm, poliéster e algodão com proteção UV e saída de ar no topo.",
    description: `ENVIO IMEDIATO!
Postamos seu produto em até 24hrs úteis!
Ombrelone Guarda Sol Gigante 2,00 Metros Sobreiro Piscina Central com Franja na cor OFF WHITE
Tudo pronto para decorar seu Jardim? Com o nosso Ombrelone você consegue inovar na sua piscina, varanda ou até mesmo na praia.
Ombrelone com estrutura em metal jateado, longa durabilidade e alta qualidade. A escolha perfeita para piscinas, jardins, ambientes externos, áreas de lazer e outros.
Além de deixar o ambiente mais charmoso e sofisticado, tem como função se fixar em um local (devido ao seu tamanho e peso), proporcionando um grande espaço de lazer ao bloquear a luz do sol, e há também uma saída de ar no topo do Ombrelone que auxilia na sua estabilidade no chão.
Garanta seu produto de qualidade HOJE, com a entrega mais rápida da internet.
Características:
Ideal para Praias, Clubes e Residências;
Cabo reto Reforçado;
Cor: OFF WHITE
Material: Poliéster e algodão;
Material da estrutura: Alumínio
Apropriado para ambientes externos;
Não acompanha bolsa para carregar;
Diâmetro: 2 metros;
Altura: 2,33 metros;
Funcional e Prático;
Cor: Off White
Boa Ventilação;
Espessura Haste Central: 38mm
Envergadura ou abertura: 2,00 m
OBS 1.: A cor do ombrelone de franja é off white, mas não tem essa opção de cor para marcar no anúncio, por isso está como "branco".
OBS 2: As fotos aqui veiculadas são de propriedade da Loja. Proibida a utilização sem nossa autorização.
OBS 3.: NÃO ACOMPANHA MESA E JOGO DE CADEIRAS.
Garantia do vendedor: 30 dias`,
    highlights: [
      "Diâmetro de 2 m e altura de 2,33 m (specs: 2,41 m), haste central de 38 mm em alumínio",
      "Tecido de poliéster e algodão na cor off-white (marcado como branco no anúncio), com franja",
      "Cabo reto reforçado e saída de ar no topo para ventilação e estabilidade",
      "Para piscina, praia, jardim e áreas externas; não acompanha bolsa, mesa nem cadeiras; garantia de 30 dias",
    ],
    categoryId: "casa-organizacao",
    price: 319,
    maxInstallments: 12,
    installmentLabel: "12x de R$ 31,21",
    images: [
      { src: "/images/products/meli-prod-link-1yq6bre-1.jpg", alt: "Guarda Sol Ombrelone 2m Franja Sombreiro Piscina Praia Sol — imagem 1" },
      { src: "/images/products/meli-prod-link-1yq6bre-2.jpg", alt: "Guarda Sol Ombrelone 2m Franja Sombreiro Piscina Praia Sol — imagem 2" },
      { src: "/images/products/meli-prod-link-1yq6bre-3.jpg", alt: "Guarda Sol Ombrelone 2m Franja Sombreiro Piscina Praia Sol — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 5,
    reviewCount: 73,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "JVV Store — Central" },
      { label: "Cor", value: "Branco (off-white com franja, conforme descrição)" },
      { label: "Diâmetro", value: "2 m" },
      { label: "Altura total", value: "2,41 m (descrição: 2,33 m)" },
      { label: "Peso", value: "3,4 kg" },
      { label: "Estrutura", value: "Alumínio, haste bipartida de 38 mm" },
      { label: "Tecido", value: "Poliéster e algodão" },
      { label: "Proteção UV", value: "Sim" },
      { label: "Impermeável", value: "Sim" },
      { label: "Usos recomendados", value: "Jardim, piscina, praia e área de lazer" },
      { label: "Acessórios incluídos", value: "Haste bipartida" },
      { label: "Garantia do vendedor", value: "30 dias" },
    ],
    curationNote: "Ombrelone central de 2 m com franja off-white e estrutura em alumínio, em até 12x de R$ 31,21; base, mesa e cadeiras não acompanham.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["guarda sol", "ombrelone", "2m", "franja", "off white", "aluminio", "piscina", "praia", "protecao uv"],
  },
  {
    id: "prod-link-2uMskRb",
    sku: "DIG-HOME-049",
    slug: "ombrelone-guarda-sol-240m-madeira-tauari-bagum",
    name: "Ombrelone Guarda Sol 2,40m Redondo Madeira Bagum C/abas",
    shortDescription: "Ombrelone guarda-sol redondo de 2,40 m com abas, estrutura em madeira tauari de reflorestamento, 8 varetas, lona bagum impermeável e proteção UV; base não inclusa.",
    description: `SOMBRA PARA A FAMÍLIA TODA, NÃO SÓ PARA QUEM CHEGOU PRIMEIRO
Guarda-sol pequeno é aquela disputa de sempre: duas cadeiras cabem na sombra e o resto da turma fica no sol. Este ombrelone redondo de 2,40 m com estrutura em madeira tauari, lona bagum e abas cobre uma área generosa ao redor da mesa, da piscina ou na areia. Dá sombra de verdade para a família e os amigos, com o visual clássico de madeira que combina com qualquer área de lazer.
POR QUE ESTE PRODUTO É O DIFERENCIAL?
2,40 m de diâmetro: sombra ampla para a família, a mesa inteira ou um grupo de espreguiçadeiras.
Madeira tauari de reflorestamento: estrutura firme, com o acabamento natural que os compradores elogiam.
8 varetas: o dobro do modelo quadrado pequeno, com sustentação e distribuição de tensão melhores na lona.
Lona bagum com abas: visual tradicional de ombrelone, resistente a manchas, descascamento e desbotamento.
Peças em PVC de alta densidade: rodízios e copinhos mais duráveis no uso ao ar livre.
Para casa ou para o seu negócio: jardim, piscina, praia, bar, pousada ou clube.
ESPECIFICAÇÕES TÉCNICAS
Tipo: Ombrelone central (guarda-sol de mastro)
Formato: Redondo, com abas
Diâmetro da cobertura: 2,40 m
Altura total aberto: Aprox. 2,68 m
Estrutura: Madeira tauari de reflorestamento
Espessura do mastro: 32 mm
Cabo inferior: 1,45 m
Cabo superior: 1,31 m
Varetas: 8
Cobertura: Lona bagum impermeável
Proteção UV informada: Até 30%
Rodízios e copinhos: PVC de alta densidade
Peso aproximado: 7,8 kg
Base: Não inclusa
Cores: Conforme as variações do anúncio
Garantia: 3 meses (fábrica)
O QUE VEM NA EMBALAGEM
1 x Ombrelone redondo 2,40 m com abas, na cor escolhida
A base não acompanha o produto. Compre separadamente uma base compatível com mastro de 32 mm e com peso adequado para um ombrelone de 2,40 m.
DICA DE ESPECIALISTA
Quanto maior o ombrelone, mais ele “pega vento”. Por isso, para 2,40 m, invista numa base pesada e firme, e na areia use um suporte de enterrar bem fundo. Feche sempre que o vento aumentar e quando não estiver em uso. Para limpar a lona, lave só à mão, com água até 40 °C e sabão neutro, sem cloro e sem solvente, e deixe secar aberta antes de guardar. Na madeira, reaplique verniz próprio para área externa quando o acabamento ficar opaco.
A proteção UV da lona reduz, mas não bloqueia totalmente, a radiação solar.
PRODUTO DISPONÍVEL COM ENVIO IMEDIATO: SOMBRA PARA A FAMÍLIA TODA COM A ENTREGA MAIS RÁPIDA DO BRASIL!`,
    highlights: [
      "Diâmetro de 2,40 m com abas e 8 varetas em madeira tauari de reflorestamento, mastro de 32 mm",
      "Lona bagum impermeável, resistente a manchas e desbotamento, com proteção UV informada de até 30%",
      "Rodízios e copinhos em PVC de alta densidade; resistência ao vento informada de 45 km/h",
      "Preço à vista no Pix com 8% OFF (R$ 381,80) ou 8x de R$ 51,88 sem juros (R$ 415,00); base não acompanha",
    ],
    categoryId: "casa-organizacao",
    price: 381.8,
    compareAtPrice: 415,
    maxInstallments: 8,
    installmentLabel: "8x de R$ 51,88 sem juros (R$ 415,00)",
    images: [
      { src: "/images/products/meli-prod-link-2uMskRb-1.jpg", alt: "Ombrelone Guarda Sol 2,40m Redondo Madeira Bagum C/abas — imagem 1" },
      { src: "/images/products/meli-prod-link-2uMskRb-2.jpg", alt: "Ombrelone Guarda Sol 2,40m Redondo Madeira Bagum C/abas — imagem 2" },
      { src: "/images/products/meli-prod-link-2uMskRb-3.jpg", alt: "Ombrelone Guarda Sol 2,40m Redondo Madeira Bagum C/abas — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.6,
    reviewCount: 97,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "Cadeiras Brasil Tropical — Tauari Central Grande Piscina" },
      { label: "Formato", value: "Redondo com abas" },
      { label: "Diâmetro da cobertura", value: "2,40 m" },
      { label: "Altura total aberto", value: "Aprox. 2,68 m (specs: 1,47 m)" },
      { label: "Estrutura", value: "Madeira tauari de reflorestamento, mastro de 32 mm, 8 varetas" },
      { label: "Cobertura", value: "Lona bagum impermeável" },
      { label: "Proteção UV", value: "Até 30% (reduz, não bloqueia totalmente)" },
      { label: "Resistência ao vento", value: "45 km/h" },
      { label: "Rodízios e copinhos", value: "PVC de alta densidade" },
      { label: "Peso aproximado", value: "7,8 kg (specs: 7,48 kg)" },
      { label: "Base inclusa", value: "Não — comprar base compatível com mastro de 32 mm" },
      { label: "Usos recomendados", value: "Jardim, piscina, praia, bar, pousada e clube" },
      { label: "Garantia", value: "3 meses (fábrica)" },
    ],
    curationNote: "Oferta com 8% OFF no Pix (R$ 381,80 ante R$ 415,00) ou 8x de R$ 51,88 sem juros; ombrelone de 2,40 m em madeira tauari com lona bagum e abas.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["ombrelone", "guarda sol", "240m", "madeira tauari", "lona bagum", "abas", "8 varetas", "piscina", "protecao uv"],
  },
  {
    id: "prod-link-2rnybdd",
    sku: "DIG-TECH-028",
    slug: "controle-gamesir-t4-nova-lite-hall-effect-sem-fio-cinza",
    name: "Controle Gamesir T4 Nova Lite Sem Fio Para Pc Switch Android Ios Steam Hall Effect Cor Cinza",
    shortDescription: "Controle sem fio GameSir T4 Nova Lite com sticks Hall Effect anti-drift, conexão Bluetooth/dongle/USB-C, Turbo 20Hz e compatibilidade com PC, Steam, Switch, iOS e Android.",
    description: `Controle GameSir T4 Nova Lite: A Revolução do Jogo
Apresentamos o Controle GameSir T4 Nova Lite, projetado para elevar sua experiência de jogo a um novo patamar. Com sticks Hall Effect de alta precisão, você pode dar adeus ao famoso stick drift e desfrutar de um controle duradouro e confiável.
Características Principais:
Sticks Anti-drift GameSir™ Hall Effect: Proporcionam uma performance consistente e suave, otimizando sua jogabilidade com algoritmos especialmente desenvolvidos.
Conectividade Tri-modal: Conecte-se com facilidade através de Bluetooth, Wireless Dongle ou USB-C, permitindo uma experiência de jogo sem complicações em diferentes plataformas.
Compatibilidade Multi-plataforma: Funciona perfeitamente com PC, Steam, Switch, iOS e Android. Desfrute de uma jogabilidade fluida com mínima latência.
Função Turbo para Respostas Rápidas: O Nova Lite oferece uma função Turbo de 20Hz com botões personalizáveis, permitindo que você ative ou desative a função rapidamente para um desempenho aprimorado.
Botão M Multi-funcional: Ajuste facilmente as configurações, como intensidade da vibração e layout dos botões, tudo através do prático botão M.
Especificações Técnicas:
Plataformas Compatíveis: PC, Steam, Android, iOS, Switch
Conectividade: Bluetooth, Wireless Dongle, USB
Bateria: 600mAh
Peso: 205 g
Conforto e Design:
O controle é leve e ergonomicamente projetado, garantindo conforto durante longas sessões de jogo.
Praticidade:
O pacote inclui o Controle GameSir T4 Nova Lite, manual do usuário e um cartão de agradecimento e suporte pós-venda.
Por que escolher o Controle GameSir T4 Nova Lite?
Durabilidade: Sticks de alta qualidade que resistem ao tempo.
Versatilidade: Ideal para diversos dispositivos e estilos de jogo.
Acessibilidade: Tecnologia avançada a um preço super acessível.
Experimente o GameSir T4 Nova Lite e transforme a forma como você joga!`,
    highlights: [
      "Sticks Hall Effect anti-drift GameSir™ de alta precisão para eliminar o desgaste e o stick drift",
      "Conectividade tri-modal: Bluetooth, dongle sem fio e USB-C, com compatibilidade para PC, Steam, Switch, iOS e Android",
      "Função Turbo de 20Hz, botões personalizáveis e botão M para ajustar vibração e layout",
      "Bateria de 600 mAh e peso de 205 g; 42% OFF no Pix (R$ 172,80) ou R$ 192,00 em outros meios",
    ],
    categoryId: "tech-acessorios",
    price: 172.8,
    compareAtPrice: 299,
    maxInstallments: 1,
    installmentLabel: "ou R$ 192,00 em outros meios",
    images: [
      { src: "/images/products/meli-prod-link-2rnybdd-1.jpg", alt: "Controle Gamesir T4 Nova Lite Sem Fio Para Pc Switch Android Ios Steam Hall Effect Cor Cinza — imagem 1" },
      { src: "/images/products/meli-prod-link-2rnybdd-2.jpg", alt: "Controle Gamesir T4 Nova Lite Sem Fio Para Pc Switch Android Ios Steam Hall Effect Cor Cinza — imagem 2" },
      { src: "/images/products/meli-prod-link-2rnybdd-3.jpg", alt: "Controle Gamesir T4 Nova Lite Sem Fio Para Pc Switch Android Ios Steam Hall Effect Cor Cinza — imagem 3" },
    ],
    badges: ["curadoria", "mais-vendido"],
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 24869,
    stockStatus: "in_stock",
    specs: [
      { label: "Marca / modelo", value: "GameSir — T4 Nova Lite" },
      { label: "Cor", value: "Cinza" },
      { label: "Sticks", value: "Hall Effect anti-drift GameSir™" },
      { label: "Conectividade", value: "Bluetooth, Wireless Dongle e USB-C" },
      { label: "Plataformas", value: "PC, Steam, Switch, iOS e Android" },
      { label: "Função Turbo", value: "20Hz, com botões personalizáveis" },
      { label: "Botão M", value: "Ajuste de intensidade da vibração e layout dos botões" },
      { label: "Bateria", value: "600 mAh" },
      { label: "Peso", value: "205 g" },
      { label: "Conteúdo", value: "1 controle, manual do usuário e cartão de suporte" },
    ],
    curationNote: "Oferta com 42% OFF no Pix (R$ 172,80 ante R$ 299,00) ou R$ 192,00 em outros meios; controle GameSir T4 Nova Lite com sticks Hall Effect.",
    shippingEstimate: "Prazo, frete e pagamento exibidos no anúncio do Mercado Livre",
    partnerLabel: "Mercado Livre",
    keywords: ["controle", "gamesir", "t4 nova lite", "hall effect", "anti drift", "sem fio", "bluetooth", "pc", "switch", "steam"],
  }
];
