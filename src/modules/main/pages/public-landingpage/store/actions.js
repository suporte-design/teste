import * as types from "./mutation-types";
// import services from "@/shared/http";

/**
 * @param commit
 * @return {*}
 */
export const setInfluProductsByCategories = ({ commit }, payload) => {
  commit(types.SET_INFLU_PRODUCTS_BY_CATEGORIES, payload);
};

export const setInfluencerHeaderData = ({ commit }, payload) => {
  commit(types.SET_INFLU_HEADER_DATA, payload);
};

/**
 * @param dispatch
 * @return {*}
 */
export const fetchInfluProductsByCategories = ({ dispatch }, payload) => {
  console.log(payload);

  const payloadSkafold = {
    current_page: 1,
    data: [
      {
        id: 25813,
        title: "Condicionador",
        url: null,
        parent_id: 117455,
        description: "",
        full_category_tree: "Cabelos > Condicionador",
        category_id: 25761,
        external_id: null,
        updated_at: "2024-08-27T10:00:42.000000Z",
        created_at: "2024-08-27T10:00:42.000000Z",
        deleted_at: null,
        prods: [
          {
            product_id: 551072,
            prod_ref: "B48022",
            prod_ref2: "B48022",
            partner_id: 117455,
            age_group: null,
            brand_id: 12044,
            category_title: "Condicionador",
            full_category_tree: "Cabelos > Condicionador",
            brand_name: "Nativa SPA",
            collection_id: null,
            name: "Condicionador para Cabelos Reparados Nativa SPA Caviar 300ml",
            description:
              "O Condicionador para Cabelos Reparados Nativa SPA Caviar recupera os danos dos 3 \u00faltimos procedimentos qu\u00edmicos e deixa seus cabelos reparados e saud\u00e1veis. Sua f\u00f3rmula oferece repara\u00e7\u00e3o absoluta para cabelos danificados atrav\u00e9s do poder do Caviar Verde e de um poderoso complexo de Prote\u00ednas e Amino\u00e1cidos , que restauram os fios dos danos mais profundos causados pela qu\u00edmica e ajudam a manter a hidrata\u00e7\u00e3o natural do cabelo. O produto traz uma fragr\u00e2ncia Floriental Floral t\u00e3o luxuosa quanto sua f\u00f3rmula: a combina\u00e7\u00e3o energizante de frutas c\u00edtricas como a Mandarina e a Bergamota se mistura \u00e0s folhas verdes e a flores nobres como o Jasmim, o L\u00edrio Branco e a Orqu\u00eddea. A flor de Ylang-Ylang completa essa fragr\u00e2ncia envolvente, que completa sua rotina de cuidados capilares com uma fragr\u00e2ncia deliciosa. SOBRE A LINHA A linha Nativa SPA Caviar traz uma das iguarias mais raras do mundo para recuperar os danos profundos causados pela qu\u00edmica. O \nCaviar \u00e9 rico em lip\u00eddios e cria uma verdadeira barreira, mantendo a hidrata\u00e7\u00e3o e os nutrientes dentro dos fios por mais tempo. Al\u00e9m disso, vitaminas e minerais fazem parte da sua composi\u00e7\u00e3o, nutrindo e fortalecendo os fios para um tratamento completo. Nenhum produto O Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Condicionador para Cabelos Reparados Nativa SPA Caviar 300ml",
            full_category: "Cabelos > Condicionador",
            gender: "f",
            install_amount: 20.75,
            install_months: 2,
            is_available: 1,
            price_ref: 51.9,
            sale_price: 41.5,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/condicionador-para-cabelos-reparados-nativa-spa-caviar-300ml-v2/",
            category_id: 25813,
            path: "admin/public/users/products/117455/NSPA-COND-CVR-300ml-V2_B48022.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/NSPA-COND-CVR-300ml-V2_B48022.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B48022/NSPA-COND-CVR-300ml-V2_B48022.jpg",
            pivot: {
              category_id: 25813,
              product_id: 551072,
            },
          },
          {
            product_id: 550981,
            prod_ref: "B48514",
            prod_ref2: "B48514",
            partner_id: 117455,
            age_group: null,
            brand_id: 12041,
            category_title: "Condicionador",
            full_category_tree: "Cabelos > Condicionador",
            brand_name: "Lily",
            collection_id: null,
            name: "Condicionador Acetinado Lily 250ml",
            description:
              "O Condicionador Acetinado Lily traz a fragr\u00e2ncia amada e encantadora, agora com o poder do toque aveludado para os seus fios. O toque aveludado de Lili agora far\u00e1 parte da sua rotina de cuidados capilares . Para todos os tipos de cabelo , entrega hidrata\u00e7\u00e3o intensa e aveludada com brilho radiante. Al\u00e9m de fortalecer os fios. Junto ao uso da linha completa, promove um ritual de revitaliza\u00e7\u00e3o aos fios, enquanto condiciona. Com \u00d3leo de Argan e Extrato de L\u00edrios, o condicionador lily possui uma textura diferenciada e toque acetinado para real\u00e7ar a beleza dos seus cabelos. Al\u00e9m disso, entrega a fragr\u00e2ncia intensa de Lily Tradicional e uma embalagem sofisticada, tornando-se tamb\u00e9m o melhor dos presentes. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description: "Condicionador Acetinado Lily 250ml",
            full_category: "Cabelos > Condicionador",
            gender: "f",
            install_amount: 20.97,
            install_months: 3,
            is_available: 1,
            price_ref: 62.9,
            sale_price: 62.9,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/condicionador-acetinado-lily-250ml/",
            category_id: 25813,
            path: "admin/public/users/products/117455/fc981e44-5879-48f0-b818-07df38b28fd7-bot-48514-lily-condicionador-acetinado-frontal-01.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/fc981e44-5879-48f0-b818-07df38b28fd7-bot-48514-lily-condicionador-acetinado-frontal-01.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/product/B48514/fc981e44-5879-48f0-b818-07df38b28fd7-bot-48514-lily-condicionador-acetinado-frontal-01.jpg",
            pivot: {
              category_id: 25813,
              product_id: 550981,
            },
          },
          {
            product_id: 552292,
            prod_ref: "B55106",
            prod_ref2: "B55106",
            partner_id: 117455,
            age_group: null,
            brand_id: 12062,
            category_title: "Condicionador",
            full_category_tree: "Cabelos > Condicionador",
            brand_name: "Cuide-se bem",
            collection_id: null,
            name: "Condicionador Mel Vegano Cuide-se Bem Feira 170ml",
            description:
              "Com Cuide-se Bem Feira , a feira \u00e9 diferente, est\u00e1 em toda parte, vai com voc\u00ea aonde voc\u00ea for, no dia e na hora que voc\u00ea quiser! O Condicionador Mel Vegano Cuide-se Bem Feira rep\u00f5e os nutrientes e promove hidrata\u00e7\u00e3o imediata aos seus fios. Indicado para todos os tipos de cabelos , sua f\u00f3rmula cont\u00e9m Mel do extrato da planta Agave , proporcionando benef\u00edcios aos seus fios: -Fios mais macios; -Brilho saud\u00e1vel; -Redu\u00e7\u00e3o do excesso de frizz. Vegano e com ingredientes queridinhos especialmente selecionados, o condicionador de mel de Cuide-se Bem Feira tamb\u00e9m \u00e9 embalado com pl\u00e1stico vegetal, trazendo cuidado com voc\u00ea e com o planeta. Para uma rotina mais pr\u00e1tica, leve e sustent\u00e1vel, o Condicionador Mel Vegano Cuide-se Bem Feira traz a diversidade de uma feira para voc\u00ea se cuidar! SOBRE CUIDE-SE BEM FEIRA: A linha Cuide-se Bem Feira traz uma variedade de frutas, cores e texturas para voc\u00ea aproveitar uma feira deliciosa e 100% vegana . Com \ndiversas fragr\u00e2ncias e nova f\u00f3rmula mais hidratante, voc\u00ea tem uma mistura de deliciosas vantagens. *Produto n\u00e3o comest\u00edvel. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Condicionador Mel Vegano Cuide-se Bem Feira 170ml",
            full_category: "Cabelos > Condicionador",
            gender: "f",
            install_amount: 24.9,
            install_months: 1,
            is_available: 1,
            price_ref: 24.9,
            sale_price: 24.9,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/condicionador-mel-vegano-cuidese-bem-feira-170ml/",
            category_id: 25813,
            path: "admin/public/users/products/117455/f45f78e8-306c-43e8-bb49-ad683bded0f0-bot-55106-cuide-se-bem-feira-mel-condicionador.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/f45f78e8-306c-43e8-bb49-ad683bded0f0-bot-55106-cuide-se-bem-feira-mel-condicionador.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/product/B55106/f45f78e8-306c-43e8-bb49-ad683bded0f0-bot-55106-cuide-se-bem-feira-mel-condicionador.jpg",
            pivot: {
              category_id: 25813,
              product_id: 552292,
            },
          },
        ],
      },
      {
        id: 25760,
        title: "Kits de Tratamento",
        url: null,
        parent_id: 117455,
        description: "",
        full_category_tree: "Corpo e Banho > Kits de Tratamento",
        category_id: 25755,
        external_id: null,
        updated_at: "2024-08-27T10:00:34.000000Z",
        created_at: "2024-08-27T10:00:34.000000Z",
        deleted_at: null,
        prods: [
          {
            product_id: 555099,
            prod_ref: "B2021111625",
            prod_ref2: "B2021111625",
            partner_id: 117455,
            age_group: null,
            brand_id: 12038,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Match.",
            collection_id: null,
            name: "Combo o Botic\u00e1rio Match Refil M\u00e1scara P\u00f3s-Qu\u00edmica (3 unidades)",
            description:
              "O Combo o Botic\u00e1rio Match Refil M\u00e1scara P\u00f3s-Qu\u00edmica traz os refis da m\u00e1scara que consegue reparar os danos da fibra capilar sem pesar nos fios. Assim, voc\u00ea pode fazer a mudan\u00e7a que quiser no visual, desde alisamento, descolora\u00e7\u00e3o, tintura, escova progressiva, relaxamento ou permanente, que a ajuda sempre estar\u00e1 \u00e0 m\u00e3o. As m\u00e1scaras possuem como ingrediente principal a Queratina Biomim\u00e9tica , que consegue repor a queratina perdida da fibra capilar e dar maciez, sem enrijecer os fios. Tudo isso logo na primeira aplica\u00e7\u00e3o. Os refis s\u00e3o \u00f3timos para guardar nos potes que voc\u00ea j\u00e1 tem em casa e ter um estoque pronto para o uso. Assim, oferece diversos benef\u00edcios para ajudar na cauteriza\u00e7\u00e3o dos fios: Recupera 3 anos de danos qu\u00edmicos na 1\u00aa aplica\u00e7\u00e3o; Refor\u00e7a a estrutura interna dos fios danificados por qu\u00edmica; Recupera a densidade perdida do fio; \u00c9 compat\u00edvel com qualquer qu\u00edmica; Pode ser usada at\u00e9 3x por semana. Experimente usar \ntoda a linha Match SOS Cauteriza\u00e7\u00e3o. Aliando a m\u00e1scara com os outros itens, al\u00e9m de reparar danos qu\u00edmicos severos desde a primeira aplica\u00e7\u00e3o, voc\u00ea tamb\u00e9m recupera 15 anos de danos em 1 m\u00eas sem remover a escova progressiva e nem reduzir a intensidade da cor dos cabelos tingidos. Confira o shampoo, o condicionador e o s\u00e9rum para um cuidado completo! Todos os produtos o Botic\u00e1rio s\u00e3o cruelty free, ou seja, a marca n\u00e3o faz testes em animais, al\u00e9m de serem dermatologicamente testados. As m\u00e1scaras s\u00e3o veganas, sem nenhum ingrediente com origem animal. INGREDIENTES*: AQUA (WATER); CETEARYL ALCOHOL; GLYCERIN; BEHENTRIMONIUM CHLORIDE; BIS- (ISOSTEAROYL/OLEOYL ISOPROPYL) DIMONIUM METHOSULFATE; BIS-CETEARYL AMODIMETHICONE; HYDROLYZED SOY PROTEIN\u00b9; HYDROLYZED CERATONIA SILIQUA SEED EXTRACT; AMARANTHUS HYPOCHONDRIACUS LEAF EXTRACT; POLYQUATERNIUM-16; POLYQUATERNIUM-7; GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE; ZEA MAYS STARCH [ZEA MAYS (CORN) STARCH; PARFUM (FRAGRANCE); HYDROLYZED \nCORN PROTEIN; HYDROLYZED WHEAT PROTEIN; ISOPROPYL ALCOHOL; DIMETHICONE; BUTYROSPERMUM PARKII BUTTER [BUTYROSPERMUM PARKII (SHEA) BUTTER]; SILICONE QUATERNIUM-16; BENZYL ALCOHOL; PHENOXYETHANOL; UNDECETH-11; TOCOPHERYL ACETATE; BUTYLOCTANOL; UNDECETH-5; POLYURETHANE-39; LACTIC ACID; DISODIUM EDTA; CETEARETH-7; CETEARETH-25; SODIUM HYDROXIDE; CITRONELLOL; GERANIOL; HEXYL CINNAMAL. \u00b9Queratina Vegetal Ingredientes atualizados na data desta publica\u00e7\u00e3o. Mas \u00e9 importante lembrar de sempre verificar a embalagem, a informa\u00e7\u00e3o mais atual \u00e9 a do r\u00f3tulo do produto. O Combo cont\u00e9m: 03 Refis M\u00e1scara Capilar P\u00f3s-Qu\u00edmica Match SOS Cauteriza\u00e7\u00e3o 250ml",
            short_description:
              "Combo o Botic\u00e1rio Match Refil M\u00e1scara P\u00f3s-Qu\u00edmica (3 unidades)",
            full_category: "Cabelos > Kits de Tratamento",
            gender: "f",
            install_amount: 20.59,
            install_months: 8,
            is_available: 1,
            price_ref: 164.7,
            sale_price: 164.7,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-o-boticario-match-refil-mascara-posquimica-3-unidades/",
            category_id: 25760,
            path: "admin/public/users/products/117455/BT_16_21_83443_combo_preview.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/BT_16_21_83443_combo_preview.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B2021111625/BT_16_21_83443_combo_preview.jpg",
            pivot: {
              category_id: 25760,
              product_id: 555099,
            },
          },
          {
            product_id: 556028,
            prod_ref: "B2022091413",
            prod_ref2: "B2022091413",
            partner_id: 117455,
            age_group: null,
            brand_id: 12062,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Cuide-se bem",
            collection_id: null,
            name: "Combo Cuide-se Bem Nuvem: Shampoo 250ml + Condicionador 250ml",
            description:
              "O Combo Nuvem Hidrata\u00e7\u00e3o entrega um kit de shampoo e condicionador que limpa e hidrata os cabelos, deixando-os macios e com frizz reduzido. A linha Cuide-se Bem Nuvem Hidrata\u00e7\u00e3o garante f\u00f3rmulas veganas que combatem o frizz e deixam seu cabelo macio, com muito brilho e maleabilidade. Proporcionando uma experi\u00eancia completa de cuidados para seu cabelo com os produtos da sua linha preferida. Com fragr\u00e2ncia levemente floral, envolve com uma textura suave seus fios, entregando cabelos delicados e limpos com muita hidrata\u00e7\u00e3o e perfuma\u00e7\u00e3o que dura o dia todo. SHAMPOO Em contato com o couro cabelo \u00famido o Shampoo Cuide-se Bem Nuvem limpa suavemente os fios danificados, enquanto prepara para o tratamento e cuidado com a fragr\u00e2ncia de nuvem. CONDICIONADOR O Condicionador Cuide-se Bem Nuvem Hidrata\u00e7\u00e3o promove hidrata\u00e7\u00e3o intensa e imediata que, aliada a a\u00e7\u00e3o antifrizz, deixa seus cabelos macios. Sua f\u00f3rmula n\u00e3o pesa e entrega muito brilho, \nmaleabilidade e balan\u00e7o. Nenhum produto O Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Combo Cuide-se Bem Nuvem: Shampoo 250ml + Condicionador 250ml",
            full_category: "Cabelos > Kits de Tratamento",
            gender: "f",
            install_amount: 28.4,
            install_months: 2,
            is_available: 1,
            price_ref: 62.8,
            sale_price: 56.8,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-cuidese-bem-nuvem-shampoo-250ml-condicionador-250ml/",
            category_id: 25760,
            path: "admin/public/users/products/117455/B2022091413_CBEM_NUVEM_SHAMP_COND_250ml.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/B2022091413_CBEM_NUVEM_SHAMP_COND_250ml.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B2022091413/B2022091413_CBEM_NUVEM_SHAMP_COND_250ml.jpg",
            pivot: {
              category_id: 25760,
              product_id: 556028,
            },
          },
          {
            product_id: 555298,
            prod_ref: "B2023060901",
            prod_ref2: "B2023060901",
            partner_id: 117455,
            age_group: null,
            brand_id: 12041,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Lily",
            collection_id: null,
            name: "Combo Lily Acetinados: Shampoo 250ml + Condicionador 250ml",
            description:
              "O Combo Lily Acetinados promove um ritual de revitaliza\u00e7\u00e3o di\u00e1rio para os fios.O toque aveludado e a fragr\u00e2ncia delicada e feminina de Lily agora fazem parte da sua rotina de cuidados capilares , com um Shampoo e um Condicionador. SHAMPOO Para todos os tipos de cabelo, o Shampoo Acetinado Lily entrega fios fortes, com brilho extremos e hidratados intensamente. Com textura diferenciada e toque acetinado , o shampoo lily possui f\u00f3rmula com \u00d3leo de Argan e Extrato de L\u00edrios que real\u00e7am a beleza das suas madeixas. Garante hidrata\u00e7\u00e3o intensa e toque aveludado para os cabelos, desde a primeira aplica\u00e7\u00e3o. CONDICIONADOR Com f\u00f3rmula intensamente hidratante, o Condicionador Acetinado Lily garante hidrata\u00e7\u00e3o intensa e fios aveludados com brilho radiante. Possui toque acetinado e textura diferenciada para real\u00e7ar a beleza de seus cabelos. Entrega a fragr\u00e2ncia intensa de Lily Tradicional e ingredientes ricos em propriedades hidratantes. Nenhum produto O \nBotic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Combo Lily Acetinados: Shampoo 250ml + Condicionador 250ml",
            full_category: "Cabelos > Kits de Tratamento",
            gender: "f",
            install_amount: 20.13,
            install_months: 6,
            is_available: 1,
            price_ref: 120.8,
            sale_price: 120.8,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-lily-acetinados-shampoo-250ml-condicionador-250ml/",
            category_id: 25760,
            path: "admin/public/users/products/117455/a76a94a2-cebc-4bc1-b4ef-e45df5946c28-bot-2023060901-lily-condicionador-shampoo-acetinado-frontal-01.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/a76a94a2-cebc-4bc1-b4ef-e45df5946c28-bot-2023060901-lily-condicionador-shampoo-acetinado-frontal-01.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/product/B2023060901/a76a94a2-cebc-4bc1-b4ef-e45df5946c28-bot-2023060901-lily-condicionador-shampoo-acetinado-frontal-01.jpg",
            pivot: {
              category_id: 25760,
              product_id: 555298,
            },
          },
          {
            product_id: 550869,
            prod_ref: "B2023071127",
            prod_ref2: "B2023071127",
            partner_id: 117455,
            age_group: null,
            brand_id: 12044,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Nativa SPA",
            collection_id: null,
            name: "Combo Nativa SPA Ameixa: Shampoo 300ml + Condicionador 300ml",
            description:
              "O Combo Nativa SPA Ameixa entrega em tr\u00eas produtos: cabelos fortes, saud\u00e1veis, luminosos e hidratados. Nativa SPA buscou na Ameixa-Europeia sua inspira\u00e7\u00e3o: um ativo rico em Vitamina E que traz um efeito antioxidativo aos fios, garantindo que as madeixas fiquem saud\u00e1veis e com um brilho surpreendente. SHAMPOO O Shampoo para Cabelos Luminosos Nativa SPA Ameixa limpa suavemente enquanto protege das agress\u00f5es do dia a dia, deixando os cabelos luminosos e macios. Sua f\u00f3rmula cont\u00e9m Provitamina B5 , respons\u00e1vel por manter os fios longos e fortes, e evitar a queda excessiva . Garante fortalecimento, maciez e hidrata\u00e7\u00e3o para seus cabelos diariamente. CONDICIONADOR O Condicionador Para Cabelos Luminosos Nativa SPA Ameixa condiciona suavemente os fios enquanto protege das agress\u00f5es externas, deixando os cabelos luminosos e macios. Al\u00e9m de garantir hidrata\u00e7\u00e3o intensa, traz a fragr\u00e2ncia ic\u00f4nica e suculenta de Ameixa que envolve sua rotina de cuidados \ncapilares com os melhores cuidados. Nenhum produto O Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Combo Nativa SPA Ameixa: Shampoo 300ml + Condicionador 300ml",
            full_category: "Cabelos > Kits de Tratamento",
            gender: "f",
            install_amount: 20.36,
            install_months: 5,
            is_available: 1,
            price_ref: 101.8,
            sale_price: 101.8,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-nativa-spa-ameixa-shampoo-300ml-condicionador-300ml/",
            category_id: 25760,
            path: "admin/public/users/products/117455/2ae5db89-186e-4a32-afa1-524c28af934f-bot-2023071127-nativa-spa-ameixa-shampoo-condicionador.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/2ae5db89-186e-4a32-afa1-524c28af934f-bot-2023071127-nativa-spa-ameixa-shampoo-condicionador.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/product/B2023071127/2ae5db89-186e-4a32-afa1-524c28af934f-bot-2023071127-nativa-spa-ameixa-shampoo-condicionador.jpg",
            pivot: {
              category_id: 25760,
              product_id: 550869,
            },
          },
          {
            product_id: 550795,
            prod_ref: "B2023100704",
            prod_ref2: "B2023100704",
            partner_id: 117455,
            age_group: null,
            brand_id: 12038,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Match.",
            collection_id: null,
            name: "Combo Match Nutri\u00e7\u00e3o Regeneradora: Shampoo 300ml + M\u00e1scara Capilar 250g",
            description:
              "Indicado para fios ressecados, o Combo Match Nutri\u00e7\u00e3o Regeneradora traz ativos aprimorados em laborat\u00f3rios, os \u00d3leos Fortalecedores e os Fito Adapt\u00f3genos , compostos naturais com propriedades antioxidantes .Com dois itens neste combo, o uso combinado da linha promove fios mais fortes e com 4x menos quebra, sendo ideal para o cronograma capilar nutri\u00e7\u00e3o . SHAMPOO: O Shampoo Match Nutri\u00e7\u00e3o Regeneradora inicia a rotina de cuidados capilares com uma limpeza nutritiva com alta perfuma\u00e7\u00e3o, removendo impurezas sem ressecar. M\u00c1SCARA CAPILAR: Atrav\u00e9s de uma f\u00f3rmula concentrada com 5x mais \u00f3leo *, a M\u00e1scara Capilar Match Nutri\u00e7\u00e3o Regeneradora proporciona um efeito fortalecedor e nutritivo, para cabelos mais fortes . Ideal para o seu cronograma capilar de nutri\u00e7\u00e3o . Nenhum produto O Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Combo Match Nutri\u00e7\u00e3o Regeneradora: Shampoo 300ml + M\u00e1scara Capilar 250g",
            full_category: "Cabelos > Kits de Tratamento",
            gender: "u",
            install_amount: 22.45,
            install_months: 4,
            is_available: 1,
            price_ref: 110.8,
            sale_price: 89.8,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-match-nutricao-regeneradora-shampoo-300ml-mascara-capilar-250g/",
            category_id: 25760,
            path: "admin/public/users/products/117455/2b039585-7f63-436f-b285-dc1490658f47-bot-2023100704-match-shampoo-mascara-nutricao-regeneradora.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/2b039585-7f63-436f-b285-dc1490658f47-bot-2023100704-match-shampoo-mascara-nutricao-regeneradora.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/product/B2023100704/2b039585-7f63-436f-b285-dc1490658f47-bot-2023100704-match-shampoo-mascara-nutricao-regeneradora.jpg",
            pivot: {
              category_id: 25760,
              product_id: 550795,
            },
          },
          {
            product_id: 551490,
            prod_ref: "B2023100703",
            prod_ref2: "B2023100703",
            partner_id: 117455,
            age_group: null,
            brand_id: 12038,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Match.",
            collection_id: null,
            name: "Combo Match Nutri\u00e7\u00e3o Regeneradora (4 itens)",
            description:
              "Indicado para fios ressecados, o Combo Match Nutri\u00e7\u00e3o Regeneradora traz ativos aprimorados em laborat\u00f3rios, os \u00d3leos Fortalecedores e os Fito Adapt\u00f3genos , compostos naturais com propriedades antioxidantes .Com quatro itens neste combo, o uso combinado da linha promove fios mais fortes e com 4x menos quebra. SHAMPOO: O Shampoo Match Nutri\u00e7\u00e3o Regeneradora inicia a rotina de cuidados capilares com uma limpeza nutritiva com alta perfuma\u00e7\u00e3o, removendo impurezas sem ressecar. M\u00c1SCARA CAPILAR: Atrav\u00e9s de uma f\u00f3rmula concentrada com 5x mais \u00f3leo *, a M\u00e1scara Capilar Match Nutri\u00e7\u00e3o Regeneradora proporciona um efeito fortalecedor e nutritivo, para cabelos mais fortes . Ideal para o seu cronograma capilar de nutri\u00e7\u00e3o . CONDICIONADOR O Condicionador Match Nutri\u00e7\u00e3o Regeneradora cumpre com efic\u00e1cia a fun\u00e7\u00e3o de desembara\u00e7ar os fios, al\u00e9m de reduzir a porosidade da fibra capilar. O resultado s\u00e3o fios desembara\u00e7ados, perfumados e nutridos. \u00d3LEO \nBIF\u00c1SICO O \u00d3leo Bif\u00e1sico Capilar Match Nutri\u00e7\u00e3o Regeneradora oferece prote\u00e7\u00e3o t\u00e9rmica de 230\u00b0C e UV, al\u00e9m de a\u00e7\u00e3o anti-umidade . Sem enx\u00e1gue , n\u00e3o pesa os fios e entrega cabelos 4x menos \u00e1speros e 2x mais sedosos. Nenhum produto O Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Combo Match Nutri\u00e7\u00e3o Regeneradora (4 itens)",
            full_category: "Cabelos > Kits de Tratamento",
            gender: "u",
            install_amount: 21.46,
            install_months: 10,
            is_available: 1,
            price_ref: 235.6,
            sale_price: 214.6,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-match-nutricao-regeneradora-4-itens/",
            category_id: 25760,
            path: "admin/public/users/products/117455/02d93622-e206-40a0-89af-b899050447eb-bot-2023100703-match-shampoo-condicionador-mascara-oleo-nutricao-regeneradora.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/02d93622-e206-40a0-89af-b899050447eb-bot-2023100703-match-shampoo-condicionador-mascara-oleo-nutricao-regeneradora.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/product/B2023100703/02d93622-e206-40a0-89af-b899050447eb-bot-2023100703-match-shampoo-condicionador-mascara-oleo-nutricao-regeneradora.jpg",
            pivot: {
              category_id: 25760,
              product_id: 551490,
            },
          },
          {
            product_id: 550796,
            prod_ref: "B2023100702",
            prod_ref2: "B2023100702",
            partner_id: 117455,
            age_group: null,
            brand_id: 12038,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Match.",
            collection_id: null,
            name: "Combo Match Nutri\u00e7\u00e3o Regeneradora: Shampoo 300ml + M\u00e1scara Capilar 250g + Condicionador 280ml",
            description:
              "Indicado para fios ressecados, o Combo Match Nutri\u00e7\u00e3o Regeneradora traz ativos aprimorados em laborat\u00f3rios, os \u00d3leos Fortalecedores e os Fito Adapt\u00f3genos , compostos naturais com propriedades antioxidantes .Com tr\u00eas itens neste combo, o uso combinado da linha promove fios mais fortes e com 4x menos quebra, sendo ideal para o cronograma capilar nutri\u00e7\u00e3o . SHAMPOO O Shampoo Match Nutri\u00e7\u00e3o Regeneradora inicia a rotina de cuidados capilares com uma limpeza nutritiva com alta perfuma\u00e7\u00e3o, removendo impurezas sem ressecar. M\u00c1SCARA CAPILAR: Atrav\u00e9s de uma f\u00f3rmula concentrada com 5x mais \u00f3leo *, a M\u00e1scara Capilar Match Nutri\u00e7\u00e3o Regeneradora proporciona um efeito fortalecedor e nutritivo, para cabelos mais fortes . Ideal para o seu cronograma capilar de nutri\u00e7\u00e3o . CONDICIONADOR O Condicionador Match Nutri\u00e7\u00e3o Regeneradora cumpre com efic\u00e1cia a fun\u00e7\u00e3o de desembara\u00e7ar os fios, al\u00e9m de reduzir a porosidade da fibra capilar. O resultado s\u00e3o \nfios desembara\u00e7ados, perfumados e nutridos. Nenhum produto O Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Combo Match Nutri\u00e7\u00e3o Regeneradora: Shampoo 300ml + M\u00e1scara Capilar 250g + Condicionador 280ml",
            full_category: "Cabelos > Kits de Tratamento",
            gender: "u",
            install_amount: 22.78,
            install_months: 6,
            is_available: 1,
            price_ref: 157.7,
            sale_price: 136.7,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-match-nutricao-regeneradora-shampoo-300ml-mascara-capilar-250g-condicionador-280ml/",
            category_id: 25760,
            path: "admin/public/users/products/117455/359cdfdb-3628-4cbf-b517-ca8bfc950964-bot-2023100702-match-shampoo-condicionador-mascara-nutricao-regeneradora.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/359cdfdb-3628-4cbf-b517-ca8bfc950964-bot-2023100702-match-shampoo-condicionador-mascara-nutricao-regeneradora.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/product/B2023100702/359cdfdb-3628-4cbf-b517-ca8bfc950964-bot-2023100702-match-shampoo-condicionador-mascara-nutricao-regeneradora.jpg",
            pivot: {
              category_id: 25760,
              product_id: 550796,
            },
          },
          {
            product_id: 550109,
            prod_ref: "B01302",
            prod_ref2: "B01302",
            partner_id: 117455,
            age_group: null,
            brand_id: 12041,
            category_title: "Kits de Tratamento",
            full_category_tree: "Corpo e Banho > Kits de Tratamento",
            brand_name: "Lily",
            collection_id: null,
            name: "Kit Desodorante Antitranspirante Lily (2 unidades)",
            description:
              "Perfeito para quem ama economizar e n\u00e3o abre m\u00e3o do seu item favorito na rotina de autocuidado, o Kit possui 2 Desodorantes Antitranspirantes Lily garante o dobro do seu desodorante favorito. Al\u00e9m de proporcionar mais vantagens na sua compra, o kit de antitranspirante de Lily do Botic\u00e1rio possui os mesmos benef\u00edcios que voc\u00ea j\u00e1 conhece e adora. Olha s\u00f3: \u00b7 Jato seco; \u00b7 Perfuma\u00e7\u00e3o sofisticada; \u00b7 Sem \u00e1lcool; \u00b7 Sem corantes; \u00b7 48 horas de prote\u00e7\u00e3o contra maus odores; \u00b7 Produto Cruelty Free. O desodorante aerossol proporciona pele mais macia e hidratada, sem contar que deixa voc\u00ea protegida e ainda mais confiante. Ele tamb\u00e9m deixar\u00e1 voc\u00ea envolta na fragr\u00e2ncia sofisticada e elegante que s\u00f3 Lily possui. Voc\u00ea n\u00e3o pode perder essa oportunidade para garantir o melhor no seu dia a dia! Nenhum produto do Botic\u00e1rio \u00e9 testado em animais. O Kit Lily cont\u00e9m: 02 Desodorante Antitranspirante Aerossol Lily 75g/125ml",
            short_description:
              "Kit Desodorante Antitranspirante Lily (2 unidades)",
            full_category: "Corpo e Banho > Kits de Tratamento",
            gender: "f",
            install_amount: 26.93,
            install_months: 2,
            is_available: 1,
            price_ref: 53.85,
            sale_price: 53.85,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/kit-desodorante-antitranspirante-lily-2-unidades/",
            category_id: 25760,
            path: "admin/public/users/products/117455/1302-01.png",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/1302-01.png",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B01302/1302-01.png",
            pivot: {
              category_id: 25760,
              product_id: 550109,
            },
          },
        ],
      },
      {
        id: 25766,
        title: "Batom",
        url: null,
        parent_id: 117455,
        description: "",
        full_category_tree: "Maquiagem > Boca > Batom",
        category_id: 25758,
        external_id: null,
        updated_at: "2024-08-27T10:00:34.000000Z",
        created_at: "2024-08-27T10:00:34.000000Z",
        deleted_at: null,
        prods: [
          {
            product_id: 550104,
            prod_ref: "B02094",
            prod_ref2: "B02100-B02150-B02094-B57766-B57767",
            partner_id: 117455,
            age_group: null,
            brand_id: 12039,
            category_title: "Batom",
            full_category_tree: "Maquiagem > Boca > Batom",
            brand_name: "Intense",
            collection_id: null,
            name: "Batom Cremoso Bege Am\u00eandoa Intense Pop! 3,6g",
            description:
              "O Batom Cremoso Bege Am\u00eandoa Intense Pop ! \u00e9 a \u00faltima tend\u00eancia da moda quando o assunto \u00e9 make. A cor Am\u00eandoa entrega um tom d e bege escuro uniforme j\u00e1 na primeira aplica\u00e7\u00e3o, com uma textura cremosa super confort\u00e1vel e f\u00e1cil de aplicar. Confira mais benef\u00edcios e se apaixone: \u2022 L\u00e1bios Hidratados \u2022 Cor Intensa \u2022 Alta Cobertura \u2022 Desliza Confortavelmente. Maquiagem sustent\u00e1vel vegana ? T-E-M-OS! Assim como todos os novos itens de Intense este batom \u00e9 100% vegano . A embalagem \u00e9 feita de pl\u00e1stico vegetal, o que reduz a emiss\u00e3o de G\u00e1s Carb\u00f4nico na atmosfera, enquanto a caixinha \u00e9 feita de papel 100% reciclado. \u00c9 muito amor n\u00e3o \u00e9 mesmo? Com uma embalagem t\u00e3o pr\u00e1tica que cabe na bolsa, mochila, n\u00e9cessaire e uma cor super tend\u00eancia, voc\u00ea n\u00e3o vai querer ficar sem esse batom pop em nenhuma ocasi\u00e3o. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Batom Cremoso Bege Am\u00eandoa Intense Pop! 3,6g",
            full_category: "Maquiagem > Boca > Batom",
            gender: "f",
            install_amount: 15.9,
            install_months: 1,
            is_available: 1,
            price_ref: 15.9,
            sale_price: 15.9,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/batom-cremoso-bege-amendoa-intense-pop-36g/",
            category_id: 25766,
            path: "admin/public/users/products/117455/INTENSE-BATOM-CREMOSO-POP-BEGE-AMENDOA_B02094.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/INTENSE-BATOM-CREMOSO-POP-BEGE-AMENDOA_B02094.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B02094/INTENSE-BATOM-CREMOSO-POP-BEGE-AMENDOA_B02094.jpg",
            pivot: {
              category_id: 25766,
              product_id: 550104,
            },
          },
          {
            product_id: 550103,
            prod_ref: "B02100",
            prod_ref2: "B02100-B02150-B02094-B57766-B57767",
            partner_id: 117455,
            age_group: null,
            brand_id: 12039,
            category_title: "Batom",
            full_category_tree: "Maquiagem > Boca > Batom",
            brand_name: "Intense",
            collection_id: null,
            name: "Batom Cremoso Rosa Intense Pop! 3,6g",
            description:
              "O Batom Cremoso Rosa Intense Pop ! \u00e9 a \u00faltima tend\u00eancia da moda quando o assunto \u00e9 make. A cor rosa entrega um tom moderno e uniforme j\u00e1 na primeira aplica\u00e7\u00e3o, com uma textura cremosa super confort\u00e1vel e f\u00e1cil de aplicar. Confira mais benef\u00edcios e se apaixone: \u2022 L\u00e1bios Hidratados \u2022 Cor Intensa \u2022 Alta Cobertura \u2022 Desliza Confortavelmente. Maquiagem sustent\u00e1vel vegana ? T-E-M-OS! Assim como todos os novos itens de Intense este batom \u00e9 100% vegano . A embalagem \u00e9 feita de pl\u00e1stico vegetal, o que reduz a emiss\u00e3o de G\u00e1s Carb\u00f4nico na atmosfera, enquanto a caixinha \u00e9 feita de papel 100% reciclado. \u00c9 muito amor n\u00e3o \u00e9 mesmo? Com uma embalagem t\u00e3o pr\u00e1tica que cabe na bolsa, mochila, n\u00e9cessaire e uma cor super tend\u00eancia, voc\u00ea n\u00e3o vai querer ficar sem esse batom pop em nenhuma ocasi\u00e3o. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description: "Batom Cremoso Rosa Intense Pop! 3,6g",
            full_category: "Maquiagem > Boca > Batom",
            gender: "f",
            install_amount: 15.9,
            install_months: 1,
            is_available: 1,
            price_ref: 15.9,
            sale_price: 15.9,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/batom-cremoso-rosa-intense-pop-36g/",
            category_id: 25766,
            path: "admin/public/users/products/117455/INTENSE-BATOM-CREMOSO-POP-ROSA_B02100.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/INTENSE-BATOM-CREMOSO-POP-ROSA_B02100.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B02100/INTENSE-BATOM-CREMOSO-POP-ROSA_B02100.jpg",
            pivot: {
              category_id: 25766,
              product_id: 550103,
            },
          },
        ],
      },
      {
        id: 25793,
        title: "Batom L\u00edquido",
        url: null,
        parent_id: 117455,
        description: "",
        full_category_tree: "Maquiagem > Boca > Batom L\u00edquido",
        category_id: 25758,
        external_id: null,
        updated_at: "2024-08-27T10:00:36.000000Z",
        created_at: "2024-08-27T10:00:36.000000Z",
        deleted_at: null,
        prods: [
          {
            product_id: 551875,
            prod_ref: "B2023020308",
            prod_ref2: "B2023020308",
            partner_id: 117455,
            age_group: null,
            brand_id: 12045,
            category_title: "Batom L\u00edquido",
            full_category_tree: "Maquiagem > Boca > Batom L\u00edquido",
            brand_name: "Make B.",
            collection_id: null,
            name: "Combo Batom L\u00edquido Diamond Make B. (3 itens)",
            description:
              "O Combo Batom L\u00edquido Diamond Make B. traz uma cole\u00e7\u00e3o de batons incr\u00edveis e com alta performance. e uma tecnologia de ativos inovadora que une que une o \u00c1cido Poliglut\u00e2mico e \u00c1cido Hialur\u00f4nico , resultando em alto poder de hidrata\u00e7\u00e3o e preenchimento, digna de uma dermomake, que hidrata at\u00e9 3 vezes mais . S\u00e3o quatro cores com efeito super brilho que entregam volume e rejuvenescimento que podem ser usadas nos l\u00e1bios, rosto e boca: . A cor Luxury , apresentada em um dourado luxuoso; . A cor Platinum, apresentada em um rosa sofisticado; . A cor Glow, apresentada em um rosa suave. Ideais para serem guardados na bolsa, mochila ou n\u00e9cessaire, o aplicador diferenciado de cada batom facilita o contorno da boca e promove resultado preciso. Tenha sempre atemporalidade, tecnologia e sofistica\u00e7\u00e3o com os batons Make B. Botic\u00e1rio. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Combo Batom L\u00edquido Diamond Make B. (3 itens)",
            full_category: "Maquiagem > Boca > Batom L\u00edquido",
            gender: "f",
            install_amount: 20.97,
            install_months: 9,
            is_available: 1,
            price_ref: 188.7,
            sale_price: 188.7,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-batom-liquido-diamond-make-b/",
            category_id: 25793,
            path: "admin/public/users/products/117455/B2023020308_MAKE-B_BATOM-LIQUIDO_DIAMOND_3-ITENS.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/B2023020308_MAKE-B_BATOM-LIQUIDO_DIAMOND_3-ITENS.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B2023020308/B2023020308_MAKE-B_BATOM-LIQUIDO_DIAMOND_3-ITENS.jpg",
            pivot: {
              category_id: 25793,
              product_id: 551875,
            },
          },
          {
            product_id: 551886,
            prod_ref: "B2022071116",
            prod_ref2: "B2022071116",
            partner_id: 117455,
            age_group: null,
            brand_id: 12045,
            category_title: "Batom L\u00edquido",
            full_category_tree: "Maquiagem > Boca > Batom L\u00edquido",
            brand_name: "Make B.",
            collection_id: null,
            name: "Combo Make B. Retinol+: Batom L\u00edquido Caramelo Salted Caramel 11ml + Batom L\u00edquido Vinho Wine Blossom 11ml",
            description:
              "Ideal para quem ama beauty care , o Combo Make B. Retinol+ traz dois batons l\u00edquidos que conectam maquiagem e cuidado. O Batom L\u00edquido Make B. Retinol H+ combina duplo Retinol e \u00c1cido Hialur\u00f4nico Vetorizado, que atuam na renova\u00e7\u00e3o e revitaliza\u00e7\u00e3o da apar\u00eancia dos l\u00e1bios. Ajuda a melhorar a firmeza e o volume dos l\u00e1bios, preenchendo as rugas, os vincos e redefinindo o seu contorno. E o melhor, o resultado \u00e9 vis\u00edvel logo na primeira aplica\u00e7\u00e3o . O combo vem com duas cores que n\u00e3o v\u00e3o sair do seu n\u00e9cessaire: SALTED CARAMEL: Com brilho discreto e textura aveludada que promove conforto absoluto, o batom caramelo, combina com todos os lugares e ocasi\u00f5es! WINE BLOSSOM: Com brilho discreto e textura aveludada que promove conforto absoluto, o batom vinho \u00e9 sofisficado e n\u00e3o pode faltar no seu kit de maquiagem. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, estes itens possuem selo Cruelty Free. Produto vegano.",
            short_description:
              "Combo Make B. Retinol+: Batom L\u00edquido Caramelo Salted Caramel 11ml + Batom L\u00edquido Vinho Wine Blossom 11ml",
            full_category: "Maquiagem > Boca > Batom L\u00edquido",
            gender: "f",
            install_amount: 22.26,
            install_months: 7,
            is_available: 1,
            price_ref: 155.8,
            sale_price: 155.8,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-make-b-retinol-batom-liquido-caramelo-salted-caramel-11ml-batom-liquido-vinho-wine-blossom-11ml/",
            category_id: 25793,
            path: "admin/public/users/products/117455/B2022071116_COMBO_MAKE-B_BAT-LIQ-RETIN-H_WINE_CARAMEL.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/B2022071116_COMBO_MAKE-B_BAT-LIQ-RETIN-H_WINE_CARAMEL.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B2022071116/B2022071116_COMBO_MAKE-B_BAT-LIQ-RETIN-H_WINE_CARAMEL.jpg",
            pivot: {
              category_id: 25793,
              product_id: 551886,
            },
          },
          {
            product_id: 551887,
            prod_ref: "B2022071115",
            prod_ref2: "B2022071115",
            partner_id: 117455,
            age_group: null,
            brand_id: 12045,
            category_title: "Batom L\u00edquido",
            full_category_tree: "Maquiagem > Boca > Batom L\u00edquido",
            brand_name: "Make B.",
            collection_id: null,
            name: "Combo Make B. Retinol+: Batom L\u00edquido Marrom Cinnamon Love 11ml + Batom L\u00edquido Rosa Easy Pink 11ml",
            description:
              "Ideal para quem ama beauty care , o Combo Make B. Retinol+ traz dois batons l\u00edquidos que conectam maquiagem e cuidado. O Batom L\u00edquido Make B. Retinol H+ combina duplo Retinol e \u00c1cido Hialur\u00f4nico Vetorizado, que atuam na renova\u00e7\u00e3o e revitaliza\u00e7\u00e3o da apar\u00eancia dos l\u00e1bios. Ajuda a melhorar a firmeza e o volume dos l\u00e1bios, preenchendo as rugas, os vincos e redefinindo o seu contorno. E o melhor, o resultado \u00e9 vis\u00edvel logo na primeira aplica\u00e7\u00e3o . O combo vem com duas cores que n\u00e3o v\u00e3o sair do seu n\u00e9cessaire: CINNAMON LOVE: Com brilho discreto e textura aveludada que promove conforto absoluto, o batom marrom combina com todos os lugares e ocasi\u00f5es, sendo indispens\u00e1vel na sua lista de maquiagem. EASY PINK: Com brilho discreto e textura aveludada que promove conforto absoluto, o batom rosa n\u00e3o pode faltar na sua bolsa para compor qualquer visual. O batom com retinol garante 24 horas de hidrata\u00e7\u00e3o profunda e prolongada para l\u00e1bios macios e \ncom apar\u00eancia saud\u00e1vel ao longo do dia! Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, estes itens possuem selo Cruelty Free. Produto vegano.",
            short_description:
              "Combo Make B. Retinol+: Batom L\u00edquido Marrom Cinnamon Love 11ml + Batom L\u00edquido Rosa Easy Pink 11ml",
            full_category: "Maquiagem > Boca > Batom L\u00edquido",
            gender: "f",
            install_amount: 20.03,
            install_months: 7,
            is_available: 1,
            price_ref: 155.8,
            sale_price: 140.2,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/combo-make-b-retinol-batom-liquido-marrom-cinnamon-love-11ml-batom-liquido-rosa-easy-pink-11ml/",
            category_id: 25793,
            path: "admin/public/users/products/117455/B2022071115_COMBO_MAKE-B_BAT-LIQ-RETIN-H_CINNAMON_PINK.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/B2022071115_COMBO_MAKE-B_BAT-LIQ-RETIN-H_CINNAMON_PINK.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B2022071115/B2022071115_COMBO_MAKE-B_BAT-LIQ-RETIN-H_CINNAMON_PINK.jpg",
            pivot: {
              category_id: 25793,
              product_id: 551887,
            },
          },
          {
            product_id: 551786,
            prod_ref: "B50680",
            prod_ref2: "B51172-B51174-B51175-B51177-B51178-B51181-B51182-B",
            partner_id: 117455,
            age_group: null,
            brand_id: 12045,
            category_title: "Batom L\u00edquido",
            full_category_tree: "Maquiagem > Boca > Batom L\u00edquido",
            brand_name: "Make B.",
            collection_id: null,
            name: "Batom L\u00edquido Mate Marrom Ultimate Brown Make B. 5ml",
            description:
              "Se voc\u00ea n\u00e3o abre m\u00e3o de escolher a melhor make para destacar a sua beleza e valoriza uma maquiagem com tratamento, o Batom L\u00edquido Mate Marrom Ultimate Brown Make B. ser\u00e1 essencial no seu n\u00e9cessaire. Inovador, este batom l\u00edquido trata seus l\u00e1bios com alta performance, devido \u00e0 tecnologia de ativos na f\u00f3rmula que une o \u00c1cido Poliglut\u00e2mico e \u00c1cido Hialur\u00f4nico , resultando em hidrata\u00e7\u00e3o por at\u00e9 24 horas e preenchimento dos l\u00e1bios, digna de uma dermomake. Conhe\u00e7a seus benef\u00edcios: -At\u00e9 10h De Dura\u00e7\u00e3o; -Alt\u00edssima Cobertura; -Textura Confort\u00e1vel; -F\u00f3rmula vegana; -Livre de Parabenos. S\u00e3o 15 cores pensadas para a tonalidade da pele brasileira e conectadas com as principais tend\u00eancias de cores do mercado de beleza. Em uma textura mate ultrafina, leve e de extremo conforto, a cor Ultimate Brow \u00e9 apresentada no tom marrom escuro , impactante e sofisticado. Ideal para guardar na bolsa, mochila ou n\u00e9cessaire e ter sempre ao seu lado, este \nbatom l\u00edquido mate \u00e9 de f\u00e1cil aplica\u00e7\u00e3o, n\u00e3o resseca, n\u00e3o transfere ou craquela os l\u00e1bios. Tenha sempre atemporalidade, tecnologia e sofistica\u00e7\u00e3o com o batom Make B. Botic\u00e1rio. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Batom L\u00edquido Mate Marrom Ultimate Brown Make B. 5ml",
            full_category: "Maquiagem > Boca > Batom L\u00edquido",
            gender: "f",
            install_amount: 29.95,
            install_months: 2,
            is_available: 1,
            price_ref: 59.9,
            sale_price: 59.9,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/batom-liquido-mate-marrom-ultimate-brown-make-b-5ml/",
            category_id: 25793,
            path: "admin/public/users/products/117455/MAKE_B_BATOM_LIQUIDO_MATE_Ultimate_Brown_B50680_ABERTO.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/MAKE_B_BATOM_LIQUIDO_MATE_Ultimate_Brown_B50680_ABERTO.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B50680/MAKE_B_BATOM_LIQUIDO_MATE_Ultimate_Brown_B50680_ABERTO.jpg",
            pivot: {
              category_id: 25793,
              product_id: 551786,
            },
          },
          {
            product_id: 551777,
            prod_ref: "B51175",
            prod_ref2: "B51172-B51174-B51175-B51177-B51178-B51181-B51182-B",
            partner_id: 117455,
            age_group: null,
            brand_id: 12045,
            category_title: "Batom L\u00edquido",
            full_category_tree: "Maquiagem > Boca > Batom L\u00edquido",
            brand_name: "Make B.",
            collection_id: null,
            name: "Batom L\u00edquido Mate Rosa Exotic Rose Make B. 5ml",
            description:
              "Se voc\u00ea n\u00e3o abre m\u00e3o de escolher a melhor make para destacar a sua beleza e valoriza uma maquiagem com tratamento, o Batom L\u00edquido Mate Rosa Exotic Rose Make B. ser\u00e1 essencial no seu n\u00e9cessaire. Inovador, este batom l\u00edquido trata seus l\u00e1bios com alta performance, devido \u00e0 tecnologia de ativos na f\u00f3rmula que une o \u00c1cido Poliglut\u00e2mico e \u00c1cido Hialur\u00f4nico , resultando em hidrata\u00e7\u00e3o por at\u00e9 24 horas e preenchimento dos l\u00e1bios, digna de uma dermomake. Conhe\u00e7a seus benef\u00edcios: -At\u00e9 10h de dura\u00e7\u00e3o; -Alt\u00edssima cobertura; -Textura confort\u00e1vel; -F\u00f3rmula vegana; -Livre de Parabenos. S\u00e3o 15 cores pensadas para a tonalidade da pele brasileira e conectadas com as principais tend\u00eancias de cores do mercado de beleza. Em uma textura mate ultrafina, leve e de extremo conforto, a cor Exotic Rose \u00e9 apresentada em um sofisticado e ex\u00f3tico tom de rosa. Ideal para guardar na bolsa, mochila ou n\u00e9cessaire e ter sempre ao seu lado, este batom l\u00edquido \nmate \u00e9 de f\u00e1cil aplica\u00e7\u00e3o, n\u00e3o resseca, n\u00e3o transfere ou craquela os l\u00e1bios. Tenha sempre atemporalidade, tecnologia e sofistica\u00e7\u00e3o com o batom Make B. Botic\u00e1rio. Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free.",
            short_description:
              "Batom L\u00edquido Mate Rosa Exotic Rose Make B. 5ml",
            full_category: "Maquiagem > Boca > Batom L\u00edquido",
            gender: "f",
            install_amount: 29.95,
            install_months: 2,
            is_available: 1,
            price_ref: 59.9,
            sale_price: 59.9,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/batom-liquido-mate-rosa-exotic-rose-make-b-5ml/",
            category_id: 25793,
            path: "admin/public/users/products/117455/MAKE_B_BATOM_LIQUIDO_MATE_Exotic_Rose_B51175.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/MAKE_B_BATOM_LIQUIDO_MATE_Exotic_Rose_B51175.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B51175/MAKE_B_BATOM_LIQUIDO_MATE_Exotic_Rose_B51175.jpg",
            pivot: {
              category_id: 25793,
              product_id: 551777,
            },
          },
        ],
      },
      {
        id: 25759,
        title: "Gloss e Brilho Labial",
        url: null,
        parent_id: 117455,
        description: "",
        full_category_tree: "Maquiagem > Boca > Gloss e Brilho Labial",
        category_id: 25758,
        external_id: null,
        updated_at: "2024-08-27T10:00:34.000000Z",
        created_at: "2024-08-27T10:00:34.000000Z",
        deleted_at: null,
        prods: [
          {
            product_id: 550105,
            prod_ref: "B01080",
            prod_ref2: "B50666-B01080-B50615",
            partner_id: 117455,
            age_group: null,
            brand_id: 12039,
            category_title: "Gloss e Brilho Labial",
            full_category_tree: "Maquiagem > Boca > Gloss e Brilho Labial",
            brand_name: "Intense",
            collection_id: null,
            name: "Gloss Labial Rosa Tutti Frutti Intense Bubbaloo 5ml",
            description:
              "Tem dias que bate uma nostalgia e vontade de voltar no tempo, n\u00e3o \u00e9 mesmo? Intense Botic\u00e1rio e Bubbaloo se juntaram em uma edi\u00e7\u00e3o limitada para fazer voc\u00ea reviver a fase mais divertida da vida. Com part\u00edculas de glitter, e uma fragr\u00e2ncia e textura deliciosas inspiradas no recheio inconfund\u00edvel de Bubbaloo Tutti Frutti , o Gloss Labial Rosa Tutti Frutti Intense Bubbaloo vai deixar aquela sensa\u00e7\u00e3o de l\u00e1bios hidratados ainda mais gostosa! Olha s\u00f3: \u2022Desliza confortavelmente nos l\u00e1bios; \u2022N\u00e3o escorre; \u2022Textura do recheio do bubbaloo; \u2022L\u00e1bios com cor saud\u00e1vel; \u2022Acabamento de brilho com efeito molhado; \u2022Sensa\u00e7\u00e3o de l\u00e1bios hidratados. Volte \u00e0 fase mais divertida da vida com l\u00e1bios hidratados, textura gostosa e cheirinho do chiclete de Bubbaloo Botic\u00e1rio! Nenhum produto do Botic\u00e1rio \u00e9 testado em animais, ou seja, este item possui selo Cruelty Free. Produto vegano. *Bubbaloo \u00e9 uma marca registrada da Mondelez Internacional Group \nutilizada sob permiss\u00e3o.",
            short_description:
              "Gloss Labial Rosa Tutti Frutti Intense Bubbaloo 5ml",
            full_category: "Maquiagem > Boca > Gloss e Brilho Labial",
            gender: null,
            install_amount: 27.9,
            install_months: 1,
            is_available: 1,
            price_ref: 42.9,
            sale_price: 27.9,
            seller_id: null,
            seller_name: null,
            original_link:
              "https://www.boticario.com.br/gloss-labial-rosa-tutti-frutti-intense-bubbaloo-5ml/",
            category_id: 25759,
            path: "admin/public/users/products/117455/INTENSE-GLOS-LAB-BUBBALOO-5ml_B01080_.jpg",
            full_url:
              "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/users/products/117455/INTENSE-GLOS-LAB-BUBBALOO-5ml_B01080_.jpg",
            origin_link_image:
              "https://res.cloudinary.com/beleza-na-web/image/upload/w_1500/f_auto/fl_progressive/q_auto:best/v1/imagens/products/B01080/INTENSE-GLOS-LAB-BUBBALOO-5ml_B01080_.jpg",
            pivot: {
              category_id: 25759,
              product_id: 550105,
            },
          },
        ],
      },
    ],
    first_page_url:
      "http://10.11.1.27:8090/api/v1/t2/products/queryProdCat/vanessam?page=1",
    from: 1,
    last_page: 1,
    last_page_url:
      "http://10.11.1.27:8090/api/v1/t2/products/queryProdCat/vanessam?page=1",
    links: [
      {
        url: null,
        label: "pagination.previous",
        active: false,
      },
      {
        url: "http://10.11.1.27:8090/api/v1/t2/products/queryProdCat/vanessam?page=1",
        label: "1",
        active: true,
      },
      {
        url: null,
        label: "pagination.next",
        active: false,
      },
    ],
    next_page_url: null,
    path: "http://10.11.1.27:8090/api/v1/t2/products/queryProdCat/vanessam",
    per_page: 15,
    prev_page_url: null,
    to: 5,
    total: 5,
  };

  dispatch("setInfluProductsByCategories", payloadSkafold.data);
};


export const fetchInfluencerHeaderData = async ({ dispatch }, payload) => {
  const { companySlug, influencerSlug } = payload;

  if ( !companySlug || !influencerSlug ) {
    throw new Error("Os campos 'companySlug' e 'influSlug', são obrigatórios");
  }

  const ENDPOINT = `https://admin.flip.net.br/api/v2/parceiro/ecomm/customization/${companySlug}/${influencerSlug}`;

  const response = await fetch(ENDPOINT, {
    method: 'GET',
    headers: {
        "Content-Type": "application/json",
    },
  })

  const data = await response.json();

  dispatch("setInfluencerHeaderData", data);
}