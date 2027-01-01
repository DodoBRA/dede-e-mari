// Tudo que é próprio deste app fica aqui. O resto do código é igual ao do Vai Pra Onde.
// A config do Firebase NÃO é senha: quem protege os dados são as regras em firebase/.
export const FIREBASE = {
  apiKey: 'AIzaSyDMB1f7DpLAcvwa549DCdNvCnsTv3XUFTc',
  authDomain: 'dede-e-mari.firebaseapp.com',
  projectId: 'dede-e-mari',
  storageBucket: 'dede-e-mari.firebasestorage.app',
  messagingSenderId: '2077295500',
  appId: '1:2077295500:web:a9e00fdf3896d291cf0ca9',
};

export const NOME = 'Vai Pra Onde? Dedé e Mari';

// Separa o que cada app guarda no celular, porque os dois moram no mesmo endereço do GitHub.
// O mesmo prefixo está escrito em sw.js e no script do index.html.
export const PREFIXO = 'dm-';

// Capas prontas: cada uma é img/capa-<chave>.jpg. Capa nova entra aqui e na lista do sw.js.
export const CAPAS = { praia: 'Praia', aviao: 'Avião', casal: 'Nós dois' };

// Abertura em vídeo: coloque o arquivo em img/ e escreva o caminho, ex.: 'img/abertura.mp4'.
export const SPLASH_VIDEO = null;

// Tempo mínimo da abertura na tela, em milissegundos.
export const SPLASH_MINIMO = 1100;

// Fuso de casa, para o Modo Embarque comparar com a hora do destino.
export const FUSO_CASA = 'America/Sao_Paulo';
