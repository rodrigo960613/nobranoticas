/* Dados do site. Para trocar telefone, endereço ou horários, edite aqui. */
/* ===== DADOS DA LOJA (edite aqui) ===== */
export const LOJA = {
  nome: 'Nobran Óticas',
  endereco: 'Av. Frei Cirilo, 4290, Loja 4',
  bairro: 'Messejana, Fortaleza - CE',
  whatsappNum: '558587533699',
  whatsappTxt: '+55 85 8753-3699',
  instagram: 'nobranoticas',
  horario: 'Seg a Sex, 9h às 18h',
  horarioSab: 'Sáb, 9h às 14h',
  slotsSem: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
  slotsSab: ['09:00', '10:00', '11:00', '12:00', '13:00'],
};
export const wa = (t) => `https://wa.me/${LOJA.whatsappNum}${t ? '?text=' + encodeURIComponent(t) : ''}`;
export const ROTA = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('Av. Frei Cirilo, 4290, Messejana, Fortaleza - CE');
export const MAPA = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Nobran Óticas, Av. Frei Cirilo, 4290, Messejana, Fortaleza');

/* Arquivos da pasta public/ (o BASE_URL cobre sites publicados em subpasta) */
const base = import.meta.env.BASE_URL;
export const img = (f) => base + 'img/' + f;
export const video = (f) => base + 'video/' + f;

export const LINKS = [['inicio', 'Início'], ['loja', 'Conheça a Loja'], ['colecao', 'Coleção'], ['duvidas', 'Dúvidas'], ['localizacao', 'Localização']];

export const MONT = [['s-elegancia.jpg', 'Armação dourada Santa Lolla'], ['s-sofisticacao.jpg', 'Armação preta Caili Barcelona'], ['s-autenticidade.jpg', 'Armação translúcida Calvin Klein'], ['s-sutileza.jpg', 'Armação sem aro Silmo Paris']];

/* Cada foto: [arquivo, rótulo, descrição]. Os arquivos ficam em public/img */
export const GRAU = Array.from({ length: 16 }, (_, i) => ['g' + (i + 1) + '.jpg', '', '']);
export const SOL = Array.from({ length: 10 }, (_, i) => ['o' + (i + 1) + '.jpg', '', '']);
export const INFANTIL = [
    ['k1.jpg', 'Óculos infantil', 'Armação infantil transparente com hastes azuis Silmo Kids'],
    ['k2.jpg', 'Transparente', 'Armação infantil transparente, detalhes laterais'],
    ['k3.jpg', 'Azul', 'Armação infantil azul claro Silmo Kids'],
    ['k4.jpg', 'Azul', 'Armação infantil azul claro, outros ângulos'],
    ['k5.jpg', 'Solar pink', 'Óculos de sol infantil pink Silmo Kids'],
    ['k6.jpg', 'Pink com clip solar', 'Armação infantil pink com clip solar'],
    ['k7.jpg', 'Preto', 'Armação infantil preta com hastes cinza'],
    ['k8.jpg', 'Preto', 'Armação infantil preta, outros ângulos'],
    ['k9.jpg', 'Violeta', 'Armação infantil violeta com tira elástica'],
    ['k10.jpg', 'Violeta', 'Armação infantil violeta, outros ângulos'],
    ['k11.jpg', 'Rosa', 'Armação infantil rosa Silmo Kids'],
    ['k12.jpg', 'Rosa', 'Armação infantil rosa, outros ângulos'],
    ['k13.jpg', 'Azul com clip solar', 'Armação infantil azul-marinho com clip solar magnético'],
    ['k14.jpg', 'Solar azul e preto', 'Óculos de sol infantil preto com hastes azuis'],
];

export const FAQ = [
  ['Preciso agendar para ser atendido?', 'O agendamento é a forma mais simples de garantir um atendimento dedicado no horário que fica melhor para você. Use o formulário abaixo ou chame a gente no WhatsApp.'],
  ['Posso levar minha receita?', 'Pode, e é o ideal. Traga sua receita atualizada e nossa equipe ajuda a escolher a armação mais adequada para o seu grau e o seu rosto.'],
  ['Quais marcas vocês têm?', 'Temos armações de grau, óculos de sol e linha infantil de várias marcas, nacionais e internacionais. As coleções mudam, então vale perguntar pelo WhatsApp o que acabou de chegar.'],
  ['Vocês têm óculos de grau e de sol?', 'Sim. Nossa vitrine reúne armações de grau e óculos solares, para uso diário, esporte e ocasiões especiais.'],
  ['Posso experimentar antes de escolher?', 'Claro. As armações ficam expostas e temos espelhos para você se ver com calma e comparar vários modelos.'],
  ['Como funcionam formas de pagamento e prazos?', 'Pagamento, prazos e garantia variam conforme o produto. Nossa equipe explica tudo com clareza no atendimento ou pelo WhatsApp.'],
];

export const MOTIVOS = ['Óculos de grau', 'Óculos de sol', 'Óculos infantil', 'Ajuste ou manutenção', 'Outro motivo'];
