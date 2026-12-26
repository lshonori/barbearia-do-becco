/* ==========================================================
   CONTEÚDO EDITÁVEL — Barbearia do Becco
   Altere preços, horários e avaliações aqui. Nada mais precisa mudar.
   ========================================================== */

export const contato = {
  whatsapp: '5532998378083',
  telefoneExibicao: '(32) 99837-8083',
  instagram: 'https://www.instagram.com/barbeariadobeccojf/',
  instagramUser: '@barbeariadobeccojf',
  endereco: 'R. Tomás Gonzaga, 108 — Francisco Bernardino',
  cidade: 'Juiz de Fora - MG, 36081-690',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=-21.7343492,-43.3941746',
  avaliacoesUrl:
    'https://www.google.com/maps/search/?api=1&query=Barbearia+do+Becco+Juiz+de+Fora',
  // Pino do mapa: posição do nº 98 segundo o Google Maps (o nº 108 cai no lugar errado).
  lat: -21.7343492,
  lng: -43.3941746,
};

/* PREÇOS PROVISÓRIOS — substitua pelos valores reais.
   duracao em minutos. categoria: corte | barba | combos | extras */
export const servicos = [
  { id: 'corte', categoria: 'corte', nome: 'Corte', desc: 'Máquina e tesoura, acabamento na navalha.', duracao: 40, preco: 40 },
  { id: 'corte-tesoura', categoria: 'corte', nome: 'Corte na tesoura', desc: 'Para cabelos médios e longos, todo na tesoura.', duracao: 50, preco: 50 },
  { id: 'degrade', categoria: 'corte', nome: 'Degradê', desc: 'Transição baixa, média ou alta, do jeito que você pedir.', duracao: 45, preco: 45 },
  { id: 'infantil', categoria: 'corte', nome: 'Corte infantil', desc: 'Até 12 anos.', duracao: 30, preco: 35 },

  { id: 'barba', categoria: 'barba', nome: 'Barba', desc: 'Toalha quente, navalha e balm.', duracao: 30, preco: 35 },
  { id: 'barba-desenho', categoria: 'barba', nome: 'Barba desenhada', desc: 'Contorno e alinhamento sem tirar o volume.', duracao: 20, preco: 25 },

  { id: 'combo-corte-barba', categoria: 'combos', nome: 'Corte + barba', desc: 'O atendimento completo.', duracao: 70, preco: 70 },
  { id: 'combo-corte-sobrancelha', categoria: 'combos', nome: 'Corte + sobrancelha', desc: 'Corte com sobrancelha na navalha.', duracao: 50, preco: 50 },
  { id: 'combo-completo', categoria: 'combos', nome: 'Corte + barba + sobrancelha', desc: 'Tudo em uma visita.', duracao: 80, preco: 80 },

  { id: 'sobrancelha', categoria: 'extras', nome: 'Sobrancelha', desc: 'Limpeza na navalha.', duracao: 10, preco: 15 },
  { id: 'pigmentacao', categoria: 'extras', nome: 'Pigmentação', desc: 'Corrige falhas na barba ou no cabelo.', duracao: 20, preco: 25 },
  { id: 'hidratacao', categoria: 'extras', nome: 'Hidratação', desc: 'Tratamento para cabelo ou barba.', duracao: 20, preco: 30 },
];

export const categorias = [
  { id: 'corte', nome: 'Corte' },
  { id: 'barba', nome: 'Barba' },
  { id: 'combos', nome: 'Combos' },
  { id: 'extras', nome: 'Extras' },
];

/* HORÁRIOS PROVISÓRIOS — 0 = domingo … 6 = sábado. null = fechado.
   Formato 'HH:MM'. */
export const horarios = [
  null,                      // domingo
  null,                      // segunda
  ['09:00', '19:00'],        // terça
  ['09:00', '19:00'],        // quarta
  ['09:00', '19:00'],        // quinta
  ['09:00', '19:00'],        // sexta
  ['08:00', '17:00'],        // sábado
];

/* AVALIAÇÕES REAIS DO GOOGLE — copie o texto exatamente como está lá.
   Enquanto a lista estiver vazia, a seção mostra só a nota e o link.
   Exemplo:
   { nome: 'João', texto: 'Texto da avaliação…', estrelas: 5 },
*/
export const avaliacoes = [];

export const nota = { valor: '4,9', total: 27 };
