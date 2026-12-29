/* ============================================================================
   FRONTEIRA DE FERRO — Árvore de Benefícios Exclusivos das 5 Facções Rivais
   (js/data-faction-perks.js)
   150 benefícios únicos (30 por facção × 5 facções), desbloqueados
   progressivamente conforme a Reputação (3 a 100) em cada facção.
   Expõe: window.FRONTIER_FACTION_PERKS
   Sem ES Modules.
   ============================================================================ */
(function (root) {
  'use strict';

  // Formato compacto: [id, repReq, icon, name, desc, effectType, effectValue]
  var RAW_PERKS = {
    /* ========================================================================
       1. ⚡ FRENTE FERROVIÁRIA LIVRE (30 benefícios: Logística, Energia & Mecânica)
       ======================================================================== */
    ferroviaria: [
      ['fer_01', 3,  '🔧', 'Chave de Boca Clandestina', 'Reduz em ₵ 2 a indenização ao arrombar caixas legítimas.', 'crateFeeDiscount', 2],
      ['fer_02', 6,  '⚡', 'Dínamo de Locomotiva', 'Concede +1 ⚡ de Energia Forense por veículo no posto.', 'extraEnergy', 1],
      ['fer_03', 9,  '🚂', 'Tabela de Taras Ferroviárias', 'Bônus de +₵ 4 ao auditar veículos de carga corretamente.', 'cargoApproveBonus', 4],
      ['fer_04', 12, '🛠️', 'Pé-de-Cabra Temperado', 'Reduz em mais ₵ 2 a taxa de arrombamento de caixas.', 'crateFeeDiscount', 2],
      ['fer_05', 15, '⚖️', 'Nivelador de Trilhos', 'Calibra automaticamente a balança rodoviária instável (Sem. 6+).', 'autoCalibrateScale', 1],
      ['fer_06', 18, '🔋', 'Bateria de Tração Auxiliar', 'Concede +1 ⚡ adicional de Energia Forense por veículo.', 'extraEnergy', 1],
      ['fer_07', 21, '📦', 'Selo de Cooperativa Amigo', 'Contratos da Frente Ferroviária pagam +₵ 12 extras.', 'proposalBonus', 12],
      ['fer_08', 24, '🔩', 'Manual de Eixos & Chassis', 'Bônus de +₵ 6 ao concluir qualquer inspeção correta.', 'correctBonus', 6],
      ['fer_09', 27, '⛽', 'Desvio de Diesel Estatal', 'Renda clandestina diária de +₵ 10 no fim do turno.', 'dailyPassiveIncome', 10],
      ['fer_10', 30, '🚧', 'Trava Hidráulica de Cancela', 'Bônus de +₵ 15 ao neutralizar tentativas de fuga.', 'fleeStopBonus', 15],
      ['fer_11', 33, '🔌', 'Transformador de Subestação', 'Concede +1 ⚡ adicional de Energia Forense por veículo.', 'extraEnergy', 1],
      ['fer_12', 36, '🧰', 'Kit de Gazua Sindical', 'Reduz em mais ₵ 3 a taxa de arrombamento de caixas.', 'crateFeeDiscount', 3],
      ['fer_13', 39, '📡', 'Telégrafo da Linha Sul', 'Reduz em 4% qualquer multa administrativa do Ministério.', 'fineDiscountPct', 4],
      ['fer_14', 42, '🚛', 'Manifesto Paralelo', 'Contratos clandestinos pagam +₵ 15 extras.', 'proposalBonus', 15],
      ['fer_15', 45, '⚙️', 'Engrenagem de Precisão', 'Bônus de +₵ 8 ao aprovar veículos comerciais em ordem.', 'cargoApproveBonus', 8],
      ['fer_16', 48, '🔥', 'Caldeira Sob Pressão', 'Concede +1 ⚡ adicional de Energia Forense por veículo.', 'extraEnergy', 1],
      ['fer_17', 51, '🪛', 'Mestre de Fechaduras', 'Reduz em mais ₵ 3 a taxa de arrombamento de caixas.', 'crateFeeDiscount', 3],
      ['fer_18', 54, '🚆', 'Vagão Blindado Fantasma', 'Renda clandestina diária adicional de +₵ 14.', 'dailyPassiveIncome', 14],
      ['fer_19', 57, '🧲', 'Bobina Eletromagnética', 'Bônus de +₵ 10 em apreensões de contrabando.', 'seizureBonus', 10],
      ['fer_20', 60, '🛑', 'Freio Pneumático Remoto', 'Bônus adicional de +₵ 20 ao deter fugas na cancela.', 'fleeStopBonus', 20],
      ['fer_21', 64, '⚡', 'Gerador Clandestino de Setor', 'Concede +1 ⚡ adicional de Energia Forense por veículo.', 'extraEnergy', 1],
      ['fer_22', 68, '📜', 'Passe Livre dos Ferroviários', 'Reduz em mais 5% todas as multas do Ministério.', 'fineDiscountPct', 5],
      ['fer_23', 72, '🏗️', 'Guindaste de Entreposto', 'Contratos clandestinos pagam +₵ 20 extras.', 'proposalBonus', 20],
      ['fer_24', 76, '🔦', 'Refletor de Locomotiva', 'Bônus de +₵ 10 em qualquer inspeção correta.', 'correctBonus', 10],
      ['fer_25', 80, '🧤', 'Luvas de Aço Operárias', 'Zera quase por completo a taxa de arrombamento (-₵ 5).', 'crateFeeDiscount', 5],
      ['fer_26', 84, '🚂', 'Comboio Noturno de Valk', 'Renda clandestina diária adicional de +₵ 20.', 'dailyPassiveIncome', 20],
      ['fer_27', 88, '🛡️', 'Blindagem de Guarita', 'Protege +1% de Lealdade em decisões arriscadas.', 'loyaltyShield', 1],
      ['fer_28', 92, '⚡', 'Sobrecarga Ferroviária', 'Concede +2 ⚡ extras de Energia Forense por veículo.', 'extraEnergy', 2],
      ['fer_29', 96, '🏆', 'Sindicato em Greve Geral', 'Reduz em mais 6% todas as multas do Ministério.', 'fineDiscountPct', 6],
      ['fer_30', 100,'🌟', 'Comandante dos Trilhos Livres', 'Bônus supremo: +₵ 35 em contratos e +₵ 25/dia de logística livre.', 'dailyPassiveIncome', 25]
    ],

    /* ========================================================================
       2. 🕯️ ORDEM DA TINTA NEGRA (30 benefícios: Documentos, Censura & Contra-Auditoria)
       ======================================================================== */
    tinta_negra: [
      ['tin_01', 3,  '✒️', 'Tinta Simpática', 'Reduz em 3% multas aplicadas pelo Ministério.', 'fineDiscountPct', 3],
      ['tin_02', 6,  '📰', 'Dossiê de Cartório', 'Bônus de +₵ 5 em cada inspeção documental correta.', 'correctBonus', 5],
      ['tin_03', 9,  '🕯️', 'Lâmpada de Tipógrafo', 'Concede +1 ⚡ de Energia Forense por veículo.', 'extraEnergy', 1],
      ['tin_04', 12, '📄', 'Relatório Maquiado', 'Protege +1% de Lealdade em erros ou desvios.', 'loyaltyShield', 1],
      ['tin_05', 15, '🔎', 'Lente de Revisor Banido', 'Contratos da Tinta Negra pagam +₵ 12 extras.', 'proposalBonus', 12],
      ['tin_06', 18, '📚', 'Índice de Falsificações', 'Bônus de +₵ 8 em apreensões de documentos falsos.', 'seizureBonus', 8],
      ['tin_07', 21, '🖋️', 'Assinatura de Censor', 'Reduz em mais 4% todas as multas do Ministério.', 'fineDiscountPct', 4],
      ['tin_08', 24, '📻', 'Rádio Pirata FM-85', 'Renda clandestina diária de +₵ 10 por assinaturas secretas.', 'dailyPassiveIncome', 10],
      ['tin_09', 27, '🗂️', 'Arquivo Morto Alterado', 'Protege mais +1% de Lealdade contra auditorias.', 'loyaltyShield', 1],
      ['tin_10', 30, '🔦', 'Filtro Ultravioleta Artesanal', 'Concede +1 ⚡ adicional de Energia Forense por veículo.', 'extraEnergy', 1],
      ['tin_11', 33, '✉️', 'Desvio de Telegrama', 'Reduz em mais 4% as multas do Ministério.', 'fineDiscountPct', 4],
      ['tin_12', 36, '📖', 'Edição Especial Proibida', 'Contratos clandestinos pagam +₵ 15 extras.', 'proposalBonus', 15],
      ['tin_13', 39, '🎭', 'Pseudônimo na Folha', 'Protege mais +2% de Lealdade ao liberar contrabando.', 'loyaltyShield', 2],
      ['tin_14', 42, '🧾', 'Contabilidade Criativa', 'Renda clandestina diária adicional de +₵ 12.', 'dailyPassiveIncome', 12],
      ['tin_15', 45, '🔍', 'Manual de Microimpressão', 'Bônus de +₵ 8 em cada inspeção correta.', 'correctBonus', 8],
      ['tin_16', 48, '🖨️', 'Prensa Portátil de Porão', 'Reduz em mais 5% todas as multas do Ministério.', 'fineDiscountPct', 5],
      ['tin_17', 51, '🕯️', 'Vela de Cera Secreta', 'Concede +1 ⚡ adicional de Energia Forense por veículo.', 'extraEnergy', 1],
      ['tin_18', 54, '📜', 'Carimbo Clandestino K-85', 'Contratos clandestinos pagam +₵ 18 extras.', 'proposalBonus', 18],
      ['tin_19', 57, '🕵️', 'Informante no 4º Andar', 'Protege mais +2% de Lealdade contra a Corregedoria.', 'loyaltyShield', 2],
      ['tin_20', 60, '🗃️', 'Dossiê de Chantagem', 'Reduz em mais 5% todas as multas do Ministério.', 'fineDiscountPct', 5],
      ['tin_21', 64, '📡', 'Frequência de Telex Pirata', 'Bônus de +₵ 10 em apreensões táticas.', 'seizureBonus', 10],
      ['tin_22', 68, '📰', 'Tiragem Nacional Clandestina', 'Renda clandestina diária adicional de +₵ 18.', 'dailyPassiveIncome', 18],
      ['tin_23', 72, '✒️', 'Caneta de Ouro do Censor', 'Bônus de +₵ 10 em cada inspeção correta.', 'correctBonus', 10],
      ['tin_24', 76, '🔒', 'Cofre de Provas Falsas', 'Protege mais +2% de Lealdade por turno.', 'loyaltyShield', 2],
      ['tin_25', 80, '📚', 'Biblioteca Subterrânea', 'Contratos clandestinos pagam +₵ 25 extras.', 'proposalBonus', 25],
      ['tin_26', 84, '⚡', 'Bateria de Transmissor', 'Concede +2 ⚡ adicionais de Energia Forense por veículo.', 'extraEnergy', 2],
      ['tin_27', 88, '⚖️', 'Anulação de Processo', 'Reduz em mais 6% todas as multas do Ministério.', 'fineDiscountPct', 6],
      ['tin_28', 92, '🕯️', 'Voz de Helena-0', 'Renda clandestina diária adicional de +₵ 22.', 'dailyPassiveIncome', 22],
      ['tin_29', 96, '🛡️', 'Escudo Editorial Total', 'Protege mais +3% de Lealdade contra qualquer sanção.', 'loyaltyShield', 3],
      ['tin_30', 100,'🌟', 'Arquivista Supremo da Verdade', 'Reduz multas em mais 8% e garante respeito absoluto na imprensa livre.', 'fineDiscountPct', 8]
    ],

    /* ========================================================================
       3. 🐺 PUNHO DE AÇO DO NORTE (30 benefícios: Captura, Confisco, Fuga & Tática)
       ======================================================================== */
    punho_norte: [
      ['pun_01', 3,  '🐺', 'Olhar de Sentinela', 'Bônus de +₵ 6 em cada confisco/apreensão correta.', 'seizureBonus', 6],
      ['pun_02', 6,  '🚨', 'Sirene Reforçada', 'Bônus de +₵ 10 ao impedir fugas na cancela.', 'fleeStopBonus', 10],
      ['pun_03', 9,  '🎯', 'Cartaz de Alvos do Norte', 'Bônus de +₵ 15 ao capturar o Procurado do Dia.', 'wantedBonus', 15],
      ['pun_04', 12, '🪓', 'Arrombamento Tático', 'Reduz em ₵ 3 a taxa ao forçar caixas legítimas.', 'crateFeeDiscount', 3],
      ['pun_05', 15, '🛡️', 'Disciplina de Quartel', 'Protege +1% de Lealdade em ações duras.', 'loyaltyShield', 1],
      ['pun_06', 18, '⚔️', 'Bônus de Apreensão Bélica', 'Bônus adicional de +₵ 8 em confiscos corretos.', 'seizureBonus', 8],
      ['pun_07', 21, '💣', 'Contrabando de Montanha', 'Propostas do Punho de Aço pagam +₵ 15 extras.', 'proposalBonus', 15],
      ['pun_08', 24, '🚧', 'Barricada de Espinhos', 'Bônus adicional de +₵ 15 ao neutralizar fugas.', 'fleeStopBonus', 15],
      ['pun_09', 27, '🎖️', 'Recompensa de Guerrilha', 'Bônus adicional de +₵ 20 ao capturar Procurados.', 'wantedBonus', 20],
      ['pun_10', 30, '⚡', 'Rádio Militar de Campo', 'Concede +1 ⚡ de Energia Forense por veículo.', 'extraEnergy', 1],
      ['pun_11', 33, '🔫', 'Arsenal Confiscado', 'Renda clandestina diária de +₵ 12 com peças apreendidas.', 'dailyPassiveIncome', 12],
      ['pun_12', 36, '🐺', 'Alcateia de Norte-4', 'Bônus adicional de +₵ 10 em confiscos corretos.', 'seizureBonus', 10],
      ['pun_13', 39, '⛓️', 'Algemas de Aço Forjado', 'Bônus adicional de +₵ 25 ao capturar Procurados.', 'wantedBonus', 25],
      ['pun_14', 42, '🛑', 'Bloqueio Antitanque', 'Bônus adicional de +₵ 20 ao deter fugas.', 'fleeStopBonus', 20],
      ['pun_15', 45, '🔥', 'Pólvora Seca', 'Contratos clandestinos pagam +₵ 18 extras.', 'proposalBonus', 18],
      ['pun_16', 48, '🪖', 'Capacete de Desertor', 'Reduz em 4% multas do Ministério.', 'fineDiscountPct', 4],
      ['pun_17', 51, '🪛', 'Pé-de-Cabra Militar', 'Reduz em mais ₵ 4 a taxa de arrombamento de caixas.', 'crateFeeDiscount', 4],
      ['pun_18', 54, '🎖️', 'Honra de Korsakov', 'Protege mais +2% de Lealdade.', 'loyaltyShield', 2],
      ['pun_19', 57, '💥', 'Sabotagem de Blindados', 'Bônus adicional de +₵ 12 em confiscos corretos.', 'seizureBonus', 12],
      ['pun_20', 60, '🚨', 'Cão de Guerra K-9', 'Bônus de +₵ 8 em qualquer inspeção correta.', 'correctBonus', 8],
      ['pun_21', 64, '🎯', 'Mira de Caçador', 'Bônus adicional de +₵ 30 ao capturar Procurados.', 'wantedBonus', 30],
      ['pun_22', 68, '⚡', 'Bateria de Campanha', 'Concede +1 ⚡ adicional de Energia Forense.', 'extraEnergy', 1],
      ['pun_23', 72, '🏔️', 'Tributo das Montanhas', 'Renda clandestina diária adicional de +₵ 18.', 'dailyPassiveIncome', 18],
      ['pun_24', 76, '⚔️', 'Golpe Relâmpago', 'Bônus adicional de +₵ 25 ao neutralizar fugas.', 'fleeStopBonus', 25],
      ['pun_25', 80, '💣', 'Paiol Clandestino', 'Contratos clandestinos pagam +₵ 25 extras.', 'proposalBonus', 25],
      ['pun_26', 84, '🐺', 'Lobo Solitário', 'Bônus adicional de +₵ 15 em confiscos corretos.', 'seizureBonus', 15],
      ['pun_27', 88, '🛡️', 'Couraça de Norte-4', 'Reduz em mais 5% todas as multas.', 'fineDiscountPct', 5],
      ['pun_28', 92, '🎯', 'Cabeça a Prêmio', 'Bônus adicional de +₵ 40 ao capturar Procurados.', 'wantedBonus', 40],
      ['pun_29', 96, '🔥', 'Insurreição Armada', 'Renda clandestina diária adicional de +₵ 25.', 'dailyPassiveIncome', 25],
      ['pun_30', 100,'🌟', 'Marechal da Resistência', 'Bônus supremo de +₵ 25 em todos os confiscos e apreensões.', 'seizureBonus', 25]
    ],

    /* ========================================================================
       4. 💰 CÍRCULO DOURADO DE KORINTH (30 benefícios: Lucro, Suborno & Mercado Negro)
       ======================================================================== */
    circulo_dourado: [
      ['cir_01', 3,  '🪙', 'Troco de Câmbio', 'Aumenta em 8% o valor de qualquer suborno aceito.', 'bribeBonusPct', 8],
      ['cir_02', 6,  '💼', 'Comissão de Despachante', 'Renda clandestina diária de +₵ 10 no fim do turno.', 'dailyPassiveIncome', 10],
      ['cir_03', 9,  '💰', 'Envelope Forrado', 'Contratos clandestinos pagam +₵ 15 extras.', 'proposalBonus', 15],
      ['cir_04', 12, '💎', 'Pedra Sem Nota', 'Bônus de +₵ 5 em cada inspeção correta.', 'correctBonus', 5],
      ['cir_05', 15, '🏦', 'Conta Numerada em Korinth', 'Renda clandestina diária adicional de +₵ 12.', 'dailyPassiveIncome', 12],
      ['cir_06', 18, '🤝', 'Taxa de Agilização', 'Aumenta em mais 10% o valor de subornos aceitos.', 'bribeBonusPct', 10],
      ['cir_07', 21, '💳', 'Desconto em Multas', 'Reduz em 4% qualquer multa financeira do Ministério.', 'fineDiscountPct', 4],
      ['cir_08', 24, '💍', 'Anel do Contrabandista', 'Contratos clandestinos pagam +₵ 18 extras.', 'proposalBonus', 18],
      ['cir_09', 27, '📈', 'Juros do Mercado Negro', 'Renda clandestina diária adicional de +₵ 15.', 'dailyPassiveIncome', 15],
      ['cir_10', 30, '🏠', 'Aluguel Negociado', 'Reduz em ₵ 8 os custos familiares no fim do dia.', 'familyCostDiscount', 8],
      ['cir_11', 33, '💵', 'Notas Limpas de Valéria', 'Aumenta em mais 12% o valor de subornos aceitos.', 'bribeBonusPct', 12],
      ['cir_12', 36, '⚖️', 'Advogado Comprado', 'Reduz em mais 5% todas as multas do Ministério.', 'fineDiscountPct', 5],
      ['cir_13', 39, '💼', 'Maleta de Divisas', 'Contratos clandestinos pagam +₵ 22 extras.', 'proposalBonus', 22],
      ['cir_14', 42, '🥂', 'Brinde com Generais', 'Protege +1% de Lealdade em desvios.', 'loyaltyShield', 1],
      ['cir_15', 45, '🪙', 'Barra de Ouro Fracionada', 'Renda clandestina diária adicional de +₵ 18.', 'dailyPassiveIncome', 18],
      ['cir_16', 48, '💎', 'Avaliador de Gemas', 'Bônus de +₵ 8 em cada inspeção correta.', 'correctBonus', 8],
      ['cir_17', 51, '🤝', 'Negociador Implacável', 'Aumenta em mais 15% o valor de subornos aceitos.', 'bribeBonusPct', 15],
      ['cir_18', 54, '🏛️', 'Cofre Clandestino', 'Reduz em mais ₵ 10 os custos familiares no fim do dia.', 'familyCostDiscount', 10],
      ['cir_19', 57, '💰', 'Cartel da Fronteira', 'Contratos clandestinos pagam +₵ 28 extras.', 'proposalBonus', 28],
      ['cir_20', 60, '📉', 'Quebra da Moeda Estatal', 'Reduz em mais 5% todas as multas do Ministério.', 'fineDiscountPct', 5],
      ['cir_21', 64, '🏦', 'Dividendos de Midas-85', 'Renda clandestina diária adicional de +₵ 22.', 'dailyPassiveIncome', 22],
      ['cir_22', 68, '💵', 'Propina Corporativa', 'Aumenta em mais 15% o valor de subornos aceitos.', 'bribeBonusPct', 15],
      ['cir_23', 72, '⚡', 'Equipamento Importado', 'Concede +1 ⚡ de Energia Forense por veículo.', 'extraEnergy', 1],
      ['cir_24', 76, '💎', 'Diamante de Contrabando', 'Bônus de +₵ 12 em apreensões.', 'seizureBonus', 12],
      ['cir_25', 80, '💼', 'Sócio do Círculo', 'Contratos clandestinos pagam +₵ 35 extras.', 'proposalBonus', 35],
      ['cir_26', 84, '🛡️', 'Suborno na Corregedoria', 'Protege mais +2% de Lealdade.', 'loyaltyShield', 2],
      ['cir_27', 88, '🏦', 'Banco Privado Subterrâneo', 'Renda clandestina diária adicional de +₵ 28.', 'dailyPassiveIncome', 28],
      ['cir_28', 92, '💵', 'Monopólio do Câmbio', 'Aumenta em mais 20% o valor de subornos aceitos.', 'bribeBonusPct', 20],
      ['cir_29', 96, '👑', 'Mão de Midas', 'Bônus de +₵ 15 em todas as inspeções corretas.', 'correctBonus', 15],
      ['cir_30', 100,'🌟', 'Barão do Ouro de Korinth', 'Renda diária suprema de +₵ 40 e domínio econômico do posto.', 'dailyPassiveIncome', 40]
    ],

    /* ========================================================================
       5. 🌿 RAIZ SILENCIOSA (30 benefícios: Família, Saúde, Sobrevivência & Povo)
       ======================================================================== */
    raiz_silenciosa: [
      ['rai_01', 3,  '🍞', 'Cesta da Cooperativa Livre', 'Reduz em ₵ 5 os custos familiares no fim do dia.', 'familyCostDiscount', 5],
      ['rai_02', 6,  '🌿', 'Chá de Ervas Quente', 'Concede +1 ⚡ de Energia Forense por veículo.', 'extraEnergy', 1],
      ['rai_03', 9,  '💊', 'Remédio Clandestino', 'Reduz em mais ₵ 5 os custos familiares no fim do dia.', 'familyCostDiscount', 5],
      ['rai_04', 12, '❤️', 'Apoio da Vizinhança', 'Protege +1% de Lealdade em decisões difíceis.', 'loyaltyShield', 1],
      ['rai_05', 15, '🥕', 'Colheita Secreta', 'Contratos da Raiz Silenciosa pagam +₵ 12 extras.', 'proposalBonus', 12],
      ['rai_06', 18, '🔥', 'Lenha Seca Entregue em Casa', 'Reduz em mais ₵ 6 os custos familiares no fim do dia.', 'familyCostDiscount', 6],
      ['rai_07', 21, '🩺', 'Consulta da Dra. Nadia', 'Bônus de +₵ 5 em cada inspeção correta.', 'correctBonus', 5],
      ['rai_08', 24, '🌾', 'Sementes Resistentes', 'Renda clandestina diária de +₵ 10 em doações populares.', 'dailyPassiveIncome', 10],
      ['rai_09', 27, '🧪', 'Antídoto de Fronteira', 'Reduz em 4% qualquer multa do Ministério.', 'fineDiscountPct', 4],
      ['rai_10', 30, '🍲', 'Sopa Comunitária', 'Reduz em mais ₵ 7 os custos familiares no fim do dia.', 'familyCostDiscount', 7],
      ['rai_11', 33, '🌱', 'Horta de Porão', 'Renda clandestina diária adicional de +₵ 12.', 'dailyPassiveIncome', 12],
      ['rai_12', 36, '💚', 'Solidariedade Popular', 'Protege mais +2% de Lealdade.', 'loyaltyShield', 2],
      ['rai_13', 39, '🚑', 'Clínica Subterrânea', 'Contratos clandestinos pagam +₵ 16 extras.', 'proposalBonus', 16],
      ['rai_14', 42, '🔋', 'Tônico Revigorante', 'Concede +1 ⚡ adicional de Energia Forense por veículo.', 'extraEnergy', 1],
      ['rai_15', 45, '🧥', 'Casacos de Lã de Ovelha', 'Reduz em mais ₵ 8 os custos familiares no fim do dia.', 'familyCostDiscount', 8],
      ['rai_16', 48, '🌻', 'Óleo de Girassol Puro', 'Bônus de +₵ 8 em cada inspeção correta.', 'correctBonus', 8],
      ['rai_17', 51, '🩺', 'Passe Sanitário Comunitário', 'Reduz em mais 5% todas as multas do Ministério.', 'fineDiscountPct', 5],
      ['rai_18', 54, '🍯', 'Mel de Montanha', 'Renda clandestina diária adicional de +₵ 15.', 'dailyPassiveIncome', 15],
      ['rai_19', 57, '🌿', 'Rede de Camponeses', 'Contratos clandestinos pagam +₵ 20 extras.', 'proposalBonus', 20],
      ['rai_20', 60, '🏡', 'Abrigo Seguro pra Família', 'Reduz em mais ₵ 10 os custos familiares no fim do dia.', 'familyCostDiscount', 10],
      ['rai_21', 64, '❤️', 'Gratidão do Bairro', 'Protege mais +2% de Lealdade.', 'loyaltyShield', 2],
      ['rai_22', 68, '💊', 'Estoque de Antibióticos', 'Reduz em mais 5% todas as multas do Ministério.', 'fineDiscountPct', 5],
      ['rai_23', 72, '⚡', 'Elixir Botânico', 'Concede +1 ⚡ adicional de Energia Forense.', 'extraEnergy', 1],
      ['rai_24', 76, '🌾', 'Celeiro Clandestino', 'Renda clandestina diária adicional de +₵ 20.', 'dailyPassiveIncome', 20],
      ['rai_25', 80, '🍞', 'Pão Diário Garantido', 'Reduz em mais ₵ 12 os custos familiares no fim do dia.', 'familyCostDiscount', 12],
      ['rai_26', 84, '🌱', 'Primavera de Kravóvia', 'Contratos clandestinos pagam +₵ 28 extras.', 'proposalBonus', 28],
      ['rai_27', 88, '🩺', 'Médica-Chefe da Fronteira', 'Bônus de +₵ 12 em cada inspeção correta.', 'correctBonus', 12],
      ['rai_28', 92, '💚', 'Escudo Humanitário', 'Protege mais +3% de Lealdade.', 'loyaltyShield', 3],
      ['rai_29', 96, '🏡', 'Família Intocável', 'Reduz em mais ₵ 15 os custos familiares no fim do dia.', 'familyCostDiscount', 15],
      ['rai_30', 100,'🌟', 'Guardião da Raiz Viva', 'Concede +2 ⚡ de energia e amparo total do povo de Kravóvia.', 'extraEnergy', 2]
    ]
  };

  var PERKS_BY_FACTION = {};
  var ALL_PERKS = [];

  Object.keys(RAW_PERKS).forEach(function (fid) {
    PERKS_BY_FACTION[fid] = RAW_PERKS[fid].map(function (r, idx) {
      var obj = {
        id: r[0],
        factionId: fid,
        tier: idx + 1,
        repReq: r[1],
        icon: r[2],
        name: r[3],
        desc: r[4],
        effectType: r[5],
        effectValue: r[6]
      };
      ALL_PERKS.push(obj);
      return obj;
    });
  });

  function getPerksForFaction(factionId) {
    return PERKS_BY_FACTION[factionId] ? PERKS_BY_FACTION[factionId].slice() : [];
  }

  function getUnlockedPerks(factionRepMap) {
    var rep = factionRepMap || {};
    return ALL_PERKS.filter(function (p) {
      return (Number(rep[p.factionId]) || 0) >= p.repReq;
    });
  }

  function computeActiveBonuses(factionRepMap) {
    var unlocked = getUnlockedPerks(factionRepMap);
    var b = {
      unlockedCount: unlocked.length,
      extraEnergy: 0,
      crateFeeDiscount: 0,
      cargoApproveBonus: 0,
      autoCalibrateScale: false,
      proposalBonus: 0,
      correctBonus: 0,
      dailyPassiveIncome: 0,
      fleeStopBonus: 0,
      fineDiscountPct: 0,
      seizureBonus: 0,
      wantedBonus: 0,
      loyaltyShield: 0,
      bribeBonusPct: 0,
      familyCostDiscount: 0
    };

    for (var i = 0; i < unlocked.length; i++) {
      var p = unlocked[i];
      if (p.effectType === 'autoCalibrateScale') {
        b.autoCalibrateScale = true;
      } else if (typeof b[p.effectType] === 'number') {
        b[p.effectType] += Number(p.effectValue) || 0;
      }
    }
    b.fineDiscountPct = Math.min(60, b.fineDiscountPct);
    b.extraEnergy = Math.min(10, b.extraEnergy);
    return b;
  }

  function getStats() {
    var counts = {};
    Object.keys(PERKS_BY_FACTION).forEach(function (k) {
      counts[k] = PERKS_BY_FACTION[k].length;
    });
    return {
      totalPerks: ALL_PERKS.length,
      perFaction: counts
    };
  }

  root.FRONTIER_FACTION_PERKS = {
    PERKS_BY_FACTION: PERKS_BY_FACTION,
    ALL_PERKS: ALL_PERKS,
    getPerksForFaction: getPerksForFaction,
    getUnlockedPerks: getUnlockedPerks,
    computeActiveBonuses: computeActiveBonuses,
    getStats: getStats
  };
})(window);
