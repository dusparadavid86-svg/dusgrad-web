/*
  DUSGRAD — podaci stranice.
  Stvarni podaci: FIRMA, REFERENCE.
  PRIMJER (demo) podaci: ZGRADA i NAJAM — zamijenite ih stvarnima kad budu gotovi tlocrti i cijene.
  status: "slobodan" | "rezervisan" | "prodan"   (poslovni prostori: "slobodan" | "iznajmljen")
*/
window.DUSGRAD = {
  firma: {
    naziv: "DUSGRAD d.o.o.",
    adresa: "Katarine Zrinske 4",
    mjesto: "88240 Posušje",
    telefon: "+387 63 351 288",
    telefonLink: "+38763351288",
    email: "info@dusgrad.com",
    radnoVrijeme: "Ponedjeljak – petak, 08:00 – 16:00",
    karta: "https://www.google.com/maps/search/?api=1&query=Katarine+Zrinske+4+Posu%C5%A1je",
    privatnost: "https://dusgrad.com/politika-privatnosti",
    // URL servisa za forme (npr. Formspree). Prazno = forma otvara e-mail program.
    formEndpoint: ""
  },

  // PRIMJER: Naselje kod nove škole – Zgrada 3 (projekt stiže uskoro, raspored je ilustrativan)
  zgrada: {
    naziv: "Naselje kod nove škole",
    objekt: "Zgrada 3",
    katovi: [
      { id: "5", naziv: "5. kat", jedinice: [
        { id: "5A", sobe: 3, povrsina: 82.4, strana: "J-Z", status: "slobodan" },
        { id: "5B", sobe: 2, povrsina: 61.7, strana: "J",   status: "slobodan" },
        { id: "5C", sobe: 2, povrsina: 58.9, strana: "S-I", status: "slobodan" },
        { id: "5D", sobe: 1, povrsina: 41.2, strana: "S",   status: "rezervisan" } ] },
      { id: "4", naziv: "4. kat", jedinice: [
        { id: "4A", sobe: 3, povrsina: 82.4, strana: "J-Z", status: "rezervisan" },
        { id: "4B", sobe: 2, povrsina: 61.7, strana: "J",   status: "slobodan" },
        { id: "4C", sobe: 2, povrsina: 58.9, strana: "S-I", status: "slobodan" },
        { id: "4D", sobe: 1, povrsina: 41.2, strana: "S",   status: "slobodan" } ] },
      { id: "3", naziv: "3. kat", jedinice: [
        { id: "3A", sobe: 3, povrsina: 82.4, strana: "J-Z", status: "prodan" },
        { id: "3B", sobe: 2, povrsina: 61.7, strana: "J",   status: "slobodan" },
        { id: "3C", sobe: 2, povrsina: 58.9, strana: "S-I", status: "rezervisan" },
        { id: "3D", sobe: 1, povrsina: 41.2, strana: "S",   status: "slobodan" } ] },
      { id: "2", naziv: "2. kat", jedinice: [
        { id: "2A", sobe: 3, povrsina: 82.4, strana: "J-Z", status: "prodan" },
        { id: "2B", sobe: 2, povrsina: 61.7, strana: "J",   status: "prodan" },
        { id: "2C", sobe: 2, povrsina: 58.9, strana: "S-I", status: "slobodan" },
        { id: "2D", sobe: 1, povrsina: 41.2, strana: "S",   status: "slobodan" } ] },
      { id: "1", naziv: "1. kat", jedinice: [
        { id: "1A", sobe: 3, povrsina: 82.4, strana: "J-Z", status: "slobodan" },
        { id: "1B", sobe: 2, povrsina: 61.7, strana: "J",   status: "prodan" },
        { id: "1C", sobe: 2, povrsina: 58.9, strana: "S-I", status: "slobodan" },
        { id: "1D", sobe: 1, povrsina: 41.2, strana: "S",   status: "rezervisan" } ] },
      { id: "P", naziv: "Prizemlje", poslovni: true, jedinice: [
        { id: "P1", povrsina: 86.0,  strana: "J", status: "slobodan",   namjena: "Trgovina ili ured" },
        { id: "P2", povrsina: 64.5,  strana: "J", status: "iznajmljen", namjena: "Ugostiteljstvo" },
        { id: "P3", povrsina: 112.0, strana: "I", status: "slobodan",   namjena: "Ured ili ordinacija" } ] }
    ]
  },

  // Stvarne reference s dusgrad.com (fotografije u assets/img)
  reference: [
    { naziv: "Naselje stadion – Zgrada 5",          godina: 2026, tip: "Poslovno-stambena zgrada", img: "stadion-zgrada-5",        velika: true },
    { naziv: "Kuća Romić, Rakitno",                 godina: 2025, tip: "",                         img: "kuca-romic-rakitno",      velika: true },
    { naziv: "Naselje kod nove škole – Zgrada 2",   godina: 2025, tip: "Poslovno-stambena zgrada", img: "nova-skola-zgrada-2",     velika: true },
    { naziv: "Naselje stadion – Poslovna zgrada",   godina: 2025, tip: "Poslovna zgrada",          img: "stadion-poslovna-zgrada", velika: true },
    { naziv: "Naselje kod nove škole – Zgrada 1",   godina: 2022, tip: "Poslovno-stambena zgrada", img: "nova-skola-zgrada-1",     velika: true },
    { naziv: "Vila sa bazenom",                     godina: 2022, tip: "Moderna vila sa bazenom",  img: "vila-sa-bazenom",         velika: true },
    { naziv: "Bazen i strojarnica",                 godina: 2021, tip: "",                         img: "bazen-i-strojarnica",     velika: true },
    { naziv: "Naselje stadion – Zgrada 4",          godina: 2017, tip: "Poslovno-stambena zgrada", img: "stadion-zgrada-4",        velika: false },
    { naziv: "Naselje stadion – Zgrada 3",          godina: 2015, tip: "Poslovno-stambena zgrada", img: "stadion-zgrada-3",        velika: false },
    { naziv: "Naselje stadion – Zgrada 2",          godina: 2013, tip: "Poslovno-stambena zgrada", img: "stadion-zgrada-2",        velika: false },
    { naziv: "Naselje stadion – Zgrada 1",          godina: 2010, tip: "Poslovno-stambena zgrada", img: "stadion-zgrada-1",        velika: false }
  ]
};
