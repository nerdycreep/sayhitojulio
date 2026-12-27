// ============================================
//  EDIT SEMUANYA DI SINI
//  Ubah teks di dalam tanda kutip saja.
// ============================================
window.LOVE_CONFIG = {
  // ---------- Nama ----------
  partner: '(nama pasangan)',   // muncul di halaman pembuka
  petName: 'Meng',              // nama bawaan kucing
  nickname: 'love',             // panggilan sayang

  // ---------- Warna kucing ----------
  colors: {
    fur: '#f2ae68',             // bulu
    stripe: '#d98f4e',          // ekor & belang
    outline: '#b9743c'          // garis tepi
  },

  // ---------- Makanan (boleh tambah / hapus baris) ----------
  foods: [
    { icon: '🍵', name: 'Matcha',   reply: 'Our favorite matcha! So yummy, love!' },
    { icon: '🍓', name: 'Stroberi', reply: 'Sweet, but still not as sweet as you.' },
    { icon: '🍪', name: 'Cookies',  reply: 'Yum! I’m saving one for you.' }
  ],

  // ---------- Obrolan: q = pertanyaan, a = jawaban ----------
  chats: [
    { q: 'Do you love me?',              a: 'Of course I do. Do you even need to ask?' },
    { q: 'Do you miss me?',              a: 'Always, especially when we haven’t talked all day.' },
    { q: 'Why are you so cute?',         a: 'I think I caught it from you.' },
    { q: 'What do you want to say today?', a: 'Thank you for always being there. I’m really happy to have you around.' }
  ],

  // ---------- Reaksi saat kucing dielus ----------
  petLines: [
    'Purrr, that tickles...',
    'This feels so nice~',
    'Meow, more!',
    'Your hands are so warm ♡',
    'I’m so happy!'
  ],

  // ---------- Surat ----------
  // Pisahkan paragraf dengan satu baris kosong.
  // Paragraf pertama = salam, paragraf terakhir = tanda tangan.
  // Jangan pakai tanda ` di dalam surat.
  letter: `
Happy mensive, my sweetest love!

I hope you know how much happiness you bring into my life, even in the simplest ways. Having you by my side makes ordinary days feel worth remembering. I love every little thing about us, from our silly conversations and endless laughter to the quiet moments when simply knowing I have you is enough to make everything feel right.

I wish for us to have so much more ahead of us. More memories to look back on, more dreams to share, more little adventures, and more days where we get to choose each other all over again. I may not always have the perfect words to express how much you mean to me, but I hope you never doubt how deeply you are loved. If there’s one thing I’m certain of, it’s that having you in my life is one of the sweetest things that has ever happened to me.

I’m so grateful that out of all the people in this world, I get to love you and be loved by you. And in every chapter that comes next, I hope it’s still your hand I’ll be holding. I love you endlessly, my love. More than yesterday, and always with room for more.

Forever yours (your name)
`
};
