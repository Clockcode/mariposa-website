/* Curated external reading, checked 6 December 2026. Summaries are original;
   publication dates refer to the linked sources, not this website. */
const readingCollections = {
  news: {
    title: 'News', eyebrow: 'BOOKS · AUTHORS · PUBLISHING', heading: 'The literary world.',
    intro: 'Publishing news, author conversations, and the voices shaping our shelves, with Latin American women at the heart of the conversation.',
    articles: [
      {title:'Working with the Hidden Story: A Conversation with Fernanda Trías on Miembro fantasma',source:'Latin American Literature Today',date:'September 2026',type:'Author interview',language:'English',summary:'Juan Camilo Rincón talks with the Uruguayan writer about her new story collection, estrangement, language, and the mysteries of everyday relationships.',url:'https://latinamericanliteraturetoday.org/2026/09/working-with-the-hidden-story-and-weaving-together-all-that-remains-unseen-a-conversation-with-fernanda-trias-on-miembro-fantasma/'},
      {title:'Author Samanta Schweblin wins one million euros for Aena Narrative Prize',source:'Buenos Aires Herald',date:'9 April 2026',type:'Literary awards',language:'English',summary:'The Argentine writer receives the inaugural prize for her story collection, bringing recognition to her work and the Argentine literary tradition.',url:'https://buenosairesherald.com/culture-ideas/author-samanta-schweblin-wins-million-euro-aena-narrative-prize'},
      {title:'Las grandes autoras latinoamericanas resucitan',source:'EL PAÍS · Babelia',date:'26 April 2025',type:'Publishing feature',language:'Spanish',summary:'How reissues are bringing writers including Elena Garro, Marvel Moreno, and María Luisa Bombal back into view, and reopening conversations about the literary canon.',url:'https://elpais.com/babelia/2025-04-26/las-grandes-autoras-latinoamericanas-resucitan.html'},
      {title:'Alexis Daria Talks Latina Representation in Romance Literature & Latest Book',source:'HipLatina',date:'26 February 2025',type:'Author interview',language:'English',summary:'Sofía Aguilar speaks with the Puerto Rican author about Along Came Amor, family, and making space for Latina lives in mainstream romance.',url:'https://hiplatina.com/alexis-daria-romance-novels-latina/'},
      {title:'Participación de las mujeres en el sector editorial latinoamericano',source:'CERLALC',date:'2024',type:'Industry report',language:'Spanish',summary:'Daniela Szpilbarg and Ivana Mihal examine women’s roles and working conditions in publishing across Argentina, Colombia, Chile, Guatemala, and Peru.',url:'https://cerlalc.org/publicaciones/participacion-de-las-mujeres-en-el-sector-editorial-latinoamericano/'},
      {title:'Librerías independientes de la CDMX, espacios de resistencia',source:'Gatopardo',date:'Publication date not confirmed',type:'Bookselling feature',language:'Spanish',summary:'A look at Mexico City’s independent bookshops, their communities, and the challenges of keeping diverse voices on shelves, including women-led publishing projects.',url:'https://www.gatopardo.com/articulos/librerias-independientes-de-la-ciudad-de-mexico-espacios-de-resistencia'},
      {title:'“These are the stories I grew up with”: Silvia Moreno-Garcia on The Tiger Came to the Mountains',source:'The Mujerista',date:'3 April 2023',type:'From the archive · interview',language:'English',summary:'The Mexican-Canadian author discusses survival during the Mexican Revolution and the stories she hopes more Latinx writers will have room to tell.',url:'https://www.themujerista.com/stories/silvia-moreno-garcia-the-tiger-came-to-the-mountains'},
      {title:'My Name Is Emilia del Valle',source:'Isabel Allende · official website',date:'Undated author page',type:'From the author',language:'English',summary:'Explore Allende’s own introduction to her novel, with links to an excerpt and international editions.',url:'https://www.isabelallende.com/en/book/emilia/summary'}
    ]
  },
  activism: {
    title:'Literacy',eyebrow:'LITERACY · ACCESS · THE RIGHT TO READ',heading:'For the right to read.',
    intro:'The people and projects making books and literacy accessible to everyone, especially children and communities across Latin America.',
    articles:[
      {title:'Working together to strengthen literacy policies in Latin America and the Caribbean',source:'UNESCO',date:'23 September 2026',type:'Literacy policy · Latin America',language:'English',summary:'Education organisations from six countries meet in Mexico to share approaches that help children acquire foundational reading and writing skills.',url:'https://www.unesco.org/en/articles/organizations-working-education-technical-assistance-and-cooperation-meet-mexico-strengthen-literacy'},
      {title:'Más de 13.000 niñas y niños se beneficiarán con mil rincones de lectura en hogares comunitarios',source:'ICBF · Colombia',date:'8 May 2026',type:'Early childhood · Colombia',language:'Spanish',summary:'A Colombian initiative announces reading corners in community homes across eight departments, bringing books and early learning opportunities closer to children.',url:'https://www.icbf.gov.co/noticias/mas-de-13000-ninas-y-ninos-se-beneficiaran-con-mil-rincones-de-lectura-en-hogares'},
      {title:'New ways to read: how Accessible Digital Textbooks work',source:'UNICEF Colombia',date:'30 July 2025',type:'Disability inclusion · Colombia',language:'English',summary:'Narration, sign language, and flexible formats help children with different access needs read and learn together. UNICEF explains the approach and its Colombian pilot.',url:'https://www.unicef.org/colombia/historias/new-ways-to-read'},
      {title:'IBBY-Yamada 2025: Dominican Republic — BIBLIOCAB',source:'IBBY',date:'2025 project report · undated page',type:'Rural libraries · Dominican Republic',language:'English',summary:'A rotating library brings books to rural primary schools in Cabrera, combining teacher training, book borrowing, and community involvement to widen access to reading.',url:'https://www.ibby.org/awards-activities/activities/ibby-yamada-fund/ibby-yamada-2025-dominican-republic'},
      {title:'Leer para pensar',source:'EL PAÍS · Colombia',date:'24 May 2025',type:'Opinion · Reading advocacy',language:'Spanish',summary:'An argument for reading as a shared right and civic practice, drawing on Fundalectura’s work with children, families, and reading mediators in Colombia.',url:'https://elpais.com/america-colombia/2025-05-24/leer-para-pensar.html'},
      {title:'Ghana’s Libraries Without Walls wins the UNESCO King Sejong Literacy Prize',source:'UNESCO',date:'9 September 2024',type:'Global perspective · Ghana',language:'English',summary:'Mobile libraries, local-language books, and bilingual story sessions offer an example of community literacy work reaching children beyond traditional library buildings.',url:'https://www.unesco.org/en/articles/ghanas-libraries-without-walls-wins-2024-unesco-king-sejong-literacy-prize'}
    ]
  }
};
/* Keep publication date keys separate from human-readable labels.
   Month/year-only dates use their first day as a sorting lower bound;
   pages without a confirmed publication date remain last. */
const publicationDates = {
  'September 2026':'2026-09-01','9 April 2026':'2026-04-09',
  '26 April 2025':'2025-04-26','26 February 2025':'2025-02-26',
  '2024':'2024-01-01','3 April 2023':'2023-04-03',
  '23 September 2026':'2026-09-23','8 May 2026':'2026-05-08',
  '30 July 2025':'2025-07-30','24 May 2025':'2025-05-24','9 September 2024':'2024-09-09'
};
for(const collection of Object.values(readingCollections)){
  collection.articles.forEach(article=>{article.publishedAt=publicationDates[article.date]||null;});
}
readingCollections.news.articles.push(
  {title:'Josefina Licitra recibe el Sor Juana Inés de la Cruz',source:'EL PAÍS México',date:'3 December 2026',publishedAt:'2026-12-03',type:'Literary awards',language:'Spanish',url:'https://elpais.com/mexico/2026-12-03/josefina-licitra-recibe-el-sor-juana-ines-de-la-cruz-los-libros-son-pulmones-de-silencio-en-un-mundo-a-gritos.html',image:'assets/articles/fil-guadalajara-2024.webp',featured:true},
  {title:'Hay que decirlo una y otra vez: Ximena Santaolalla',source:'FIL Guadalajara',date:'6 December 2026',publishedAt:'2026-12-06',type:'Author conversation',language:'Spanish',url:'https://www.fil.com.mx/prensa/boletin.asp?id=3474&ids=1',image:'assets/articles/fil-guadalajara-entrance-2024.webp'},
  {title:'Mariana Enriquez, escritora: “El vampiro hoy come dátiles y la bruja está con el sérum”',source:'EL PAÍS',date:'27 October 2026',publishedAt:'2026-10-27',type:'Author interview',language:'Spanish',summary:'The Argentine author discusses Conversación con la oscuridad, the place of horror in ordinary life, and the mark of dictatorship on her writing.',url:'https://elpais.com/cultura/2026-10-27/mariana-enriquez-escritora-el-vampiro-hoy-come-datiles-y-la-bruja-esta-con-el-serum.html'},
  {title:'Núcleo de estudos da USP recebe Leda Maria Martins, referência nos estudos da performance e culturas afro-brasileiras',source:'Jornal da USP',date:'21 October 2026',publishedAt:'2026-10-21',type:'Poetry, memory & culture',language:'Português (Brasil)',summary:'A USP apresenta um encontro com a poeta, dramaturga e ensaísta Leda Maria Martins sobre oralitura, memória e a transmissão de saberes pelas performances.',url:'https://jornal.usp.br/diversidade/nucleo-de-estudos-da-usp-recebe-leda-maria-martins-referencia-nos-estudos-da-performance-e-culturas-afro-brasileiras/'},
  {title:'Isabel Allende wins Spain’s Premio Planeta',source:'The Guardian',date:'17 October 2026',publishedAt:'2026-10-17',type:'Literary awards',language:'English',summary:'Allende receives the award for a sequel to her debut novel.',url:'https://www.theguardian.com/books/2026/oct/17/isabel-allende-wins-premio-planeta-spanish-literary-prize-pseudonym'},
  {title:'Prêmio Jabuti anuncia finalistas da edição 2026; confira a íntegra',source:'Agência Brasil',date:'14 October 2026',publishedAt:'2026-10-14',type:'Publishing & literary awards',language:'Português (Brasil)',summary:'A reportagem reúne os finalistas do Jabuti e as novidades da edição, com categorias que reconhecem literatura, tradução, produção editorial e incentivo à leitura.',url:'https://agenciabrasil.ebc.com.br/cultura/noticia/2026-10/premio-jabuti-anuncia-finalistas-da-edicao-2026'},
  {title:'Ghost town: Mariana Enriquez’s stories come alive on Netflix',source:'Buenos Aires Herald',date:'25 September 2026',publishedAt:'2026-09-25',type:'Books on screen',language:'English',summary:'A look at My Sad Dead, a screen adaptation drawing on the Argentine writer’s short fiction and unsettling literary worlds.',url:'https://buenosairesherald.com/culture-ideas/film-series/ghost-town-mariana-enriquezs-stories-come-alive-on-netflix'},
  {title:'Mulheres, tradução e mercado editorial: USP debate maternidade e trabalho de cuidado',source:'Jornal da USP',date:'26 August 2026',publishedAt:'2026-08-26',type:'Women in publishing',language:'Português (Brasil)',summary:'O encontro Trema reúne olhares sobre gênero, tradução e trabalho de cuidado, discutindo a presença e as condições de trabalho das mulheres no mercado editorial.',url:'https://jornal.usp.br/diversidade/mulheres-traducao-e-mercado-editorial-usp-debate-maternidade-e-trabalho-de-cuidado/'},
  {title:'Redes sociais ajudam a despertar interesse por livros, diz escritora',source:'Agência Brasil',date:'9 August 2026',publishedAt:'2026-08-09',type:'Author conversation',language:'Português (Brasil)',summary:'Durante a Flipelô, Carla Madeira comenta a circulação dos livros nas redes sociais, o interesse pela leitura e as conversas que nascem nos clubes do livro.',url:'https://agenciabrasil.ebc.com.br/cultura/noticia/2026-08/redes-sociais-ajudam-despertar-interesse-por-livros-diz-escritora'}
);
readingCollections.activism.articles.push(
  {title:'13 Mexican states commit to ensuring foundational learning in primary schools',source:'UNESCO',date:'1 December 2026',publishedAt:'2026-12-01',type:'Children’s literacy · Mexico',language:'English',url:'https://www.unesco.org/en/articles/13-mexican-states-commit-ensuring-foundational-learning-primary-schools',image:'assets/articles/acuexcomatl-reading-room.webp'},
  {title:'New UN resolution calls for intensified action on literacy',source:'UNESCO',date:'26 November 2026',publishedAt:'2026-11-26',type:'The right to literacy · Global',language:'English',url:'https://www.unesco.org/en/articles/new-un-resolution-calls-intensified-action-literacy',image:'assets/articles/mexico-library-fondo-mexico.webp'},
  {title:'Avanços, limites e desafios das políticas de alfabetização no Brasil são tema de evento',source:'Jornal da USP',date:'13 October 2026',publishedAt:'2026-10-13',type:'Literacy policy · Brazil',language:'Português (Brasil)',summary:'A reportagem apresenta um debate sobre o Compromisso Nacional Criança Alfabetizada, com foco em metas de aprendizagem, desigualdades e continuidade das políticas públicas.',url:'https://jornal.usp.br/campus-ribeirao-preto/avancos-limites-e-desafios-das-politicas-de-alfabetizacao-no-brasil-sao-tema-de-evento/'},
  {title:'Garantizar el aprendizaje de la lectura y la escritura: confianza y seguridad para niñas y niños',source:'UNESCO',date:'1 October 2026',publishedAt:'2026-10-01',type:'Children’s literacy · Mexico',language:'Spanish',summary:'Stories from Yucatán show how support for teachers and early literacy can help children build reading skills and confidence at school.',url:'https://www.unesco.org/es/articles/garantizar-el-aprendizaje-de-la-lectura-y-la-escritura-confianza-y-seguridad-para-ninas-y-ninos'},
  {title:'Papel da Educação Infantil no processo de alfabetização é tema de conferência',source:'Jornal da USP',date:'15 September 2026',publishedAt:'2026-09-15',type:'Early childhood literacy · Brazil',language:'Português (Brasil)',summary:'Um debate sobre como a Educação Infantil pode apoiar a leitura e a escrita, considerando políticas públicas e desigualdades nas oportunidades de aprendizagem.',url:'https://jornal.usp.br/campus-ribeirao-preto/papel-da-educacao-infantil-no-processo-de-alfabetizacao-e-tema-de-conferencia/'},
  {title:'Dia Mundial da Alfabetização é celebrado nesta terça-feira (8)',source:'Radioagência Nacional · EBC',date:'8 September 2026',publishedAt:'2026-09-08',type:'The right to literacy · Brazil',language:'Português (Brasil)',summary:'A reportagem em áudio aborda a alfabetização como direito e apresenta indicadores recentes sobre crianças alfabetizadas e os desafios do Brasil.',url:'https://agenciabrasil.ebc.com.br/radioagencia-nacional/educacao/audio/2026-09/dia-mundial-da-alfabetizacao-e-celebrado-nesta-terca-feira-8'},
  {title:'Literacy on time for children in Mexico',source:'UNESCO',date:'14 May 2026 · updated 1 October 2026',publishedAt:'2026-05-14',type:'Early reading · Mexico',language:'English',summary:'UNESCO explains its support for Mexican state education systems, using monitoring and practical tools to help children learn to read and write in early primary school.',url:'https://www.unesco.org/en/articles/literacy-time-children-mexico'}
);
readingCollections.news.articles.push({title:'Julia Alvarez on Aging, Mortality, & Why She’ll Never Stop Writing',source:'HipLatina',date:'26 June 2026',publishedAt:'2026-06-26',type:'Author interview',language:'English',summary:'The Dominican author reflects on growing older, the stories missing from the shelves of her youth, and writing as a lifelong way of making sense of the world.',url:'https://hiplatina.com/julia-alvarez-interview-aging-mortality-why-shell-never-stop-writing/'});
readingCollections.activism.articles.push({title:'Brazil’s Projeto Uerê wins the Library of Congress’ top literacy award',source:'Library of Congress',date:'14 September 2026',publishedAt:'2026-09-14',type:'Community literacy · Brazil',language:'English',summary:'A Rio de Janeiro project receives the David M. Rubenstein Prize for helping children affected by trauma rebuild the skills and confidence they need to learn.',url:'https://blogs.loc.gov/loc/2026/09/helping-homeless-kids-with-reading-brazils-projeto-uere-wins-librarys-top-literacy-award/'});
// Preserve the link between preview photos and their source articles when sorting.
const previewImages={
  'Mariana Enriquez, escritora: “El vampiro hoy come dátiles y la bruja está con el sérum”':'assets/articles/enriquez.jpg',
  'Núcleo de estudos da USP recebe Leda Maria Martins, referência nos estudos da performance e culturas afro-brasileiras':'assets/articles/leda.jpg',
  'Isabel Allende wins Spain’s Premio Planeta':'assets/articles/allende.jpg',
  'Avanços, limites e desafios das políticas de alfabetização no Brasil são tema de evento':'assets/articles/alfabetizacao.jpg',
  'Working with the Hidden Story: A Conversation with Fernanda Trías on Miembro fantasma':'assets/articles/trias.png',
  'Author Samanta Schweblin wins one million euros for Aena Narrative Prize':'assets/articles/schweblin.png',
  'Working together to strengthen literacy policies in Latin America and the Caribbean':'assets/articles/literacy.webp',
  'New ways to read: how Accessible Digital Textbooks work':'assets/articles/accessible.jpg'
};
for(const collection of Object.values(readingCollections)){
  collection.articles.forEach(article=>{article.image??=previewImages[article.title];});
  collection.articles.sort((a,b)=>(b.publishedAt||'').localeCompare(a.publishedAt||''));
}

const collectionPhotos = {
  news: 'assets/articles/fil-guadalajara-entrance-2024.webp',
  activism: 'assets/articles/mexico-library-fondo-mexico.webp'
};
const photoCredits = {
  'assets/articles/fil-guadalajara-2024.webp': {
    caption: 'Guadalajara International Book Fair, 2024',
    author: 'Christian Cariño',
    source: 'https://commons.wikimedia.org/wiki/File:FIL_Guadalajara_2024.jpg',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  },
  'assets/articles/fil-guadalajara-entrance-2024.webp': {
    caption: 'Guadalajara International Book Fair entrance, 2024',
    author: 'Freddy eduardo',
    source: 'https://commons.wikimedia.org/wiki/File:Entrada_a_la_FIL_Guadalajara_2024.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  'assets/articles/acuexcomatl-reading-room.webp': {
    caption: 'Children’s reading room at Acuexcomatl, Mexico City, 2015',
    author: 'Celinebj',
    source: 'https://commons.wikimedia.org/wiki/File:Children%27s_reading_room_02.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  'assets/articles/mexico-library-fondo-mexico.webp': {
    caption: 'Biblioteca México reading room, 2024',
    author: 'ProtoplasmaKid',
    source: 'https://commons.wikimedia.org/wiki/File:Fondo_M%C3%A9xico_de_la_Biblioteca_M%C3%A9xico_Jos%C3%A9_Vasconcelos_01.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  }
};

function articleImage(article, image, featured = false) {
  const photo = `<a class="${featured ? 'feature-image' : 'preview-image'}" href="${article.url}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="${image}" alt="" ${featured ? 'fetchpriority="high"' : 'loading="lazy"'}></a>`;
  const credit = photoCredits[image];
  const caption = credit ? `<figcaption class="photo-credit">${credit.caption} · <a href="${credit.source}">${credit.author}</a> · <a href="${credit.licenseUrl}">${credit.license}</a> · cropped</figcaption>` : '';
  return `<figure class="article-media">${photo}${caption}</figure>`;
}

function renderReadingCollection(section){
  const collection=readingCollections[section];
  return `<section class="reading-collection reading-collection-${section}"><div class="page-intro"><h1>${collection.heading}</h1></div><div class="reading-grid">${collection.articles.map(article=>`<article class="reading-card">${articleImage(article, article.image ?? collectionPhotos[section])}<span class="eyebrow">${article.type}</span><h2><a href="${article.url}" target="_blank" rel="noopener noreferrer">${article.title}</a></h2><p class="reading-source">${article.source} · ${article.language}<br>${article.date}</p>${article.summary ? `<p>${article.summary}</p>` : ''}<a class="text-link" href="${article.url}" target="_blank" rel="noopener noreferrer" aria-label="Read ${article.title} at ${article.source}">Read at ${article.source} ↗</a></article>`).join('')}</div></section>`;
}

function homeArticlePreview(article, section){
  return `<article class="home-article">${articleImage(article, article.image ?? collectionPhotos[section])}<a class="eyebrow" href="#${section}">${section==='news'?'NEWS':'LITERACY'} · ${article.type}</a><h3><a href="${article.url}" target="_blank" rel="noopener noreferrer">${article.title}</a></h3>${article.summary ? `<p>${article.summary}</p>` : ''}<p class="preview-source">${article.source}<br>${article.date} · ${article.language}</p><a class="text-link" href="${article.url}" target="_blank" rel="noopener noreferrer">Read the article ↗</a></article>`;
}
function renderHome(){
  const news=readingCollections.news.articles;
  const activism=readingCollections.activism.articles;
  const featured=news.find(article=>article.featured) ?? news[0];
  return `<section class="home-feature" aria-labelledby="home-feature-title">${articleImage(featured, featured.image ?? collectionPhotos.news, true)}<div class="feature-story"><a class="eyebrow" href="#news">NEWS · ${featured.type}</a><h1 id="home-feature-title"><a href="${featured.url}" target="_blank" rel="noopener noreferrer">${featured.title}</a></h1>${featured.summary ? `<p>${featured.summary}</p>` : ''}<p class="preview-source">${featured.source} · ${featured.date}</p><a class="text-link" href="${featured.url}" target="_blank" rel="noopener noreferrer">Read the article ↗</a></div></section><section class="home-reading"><div class="section-head"><h2>Books, voices & the literary world</h2><a href="#news">All news ↗</a></div><div class="home-news-layout">${news.filter(article=>article!==featured).slice(0,4).map(article=>homeArticlePreview(article,'news')).join('')}</div></section><section class="home-reading"><div class="section-head"><h2>The right to read</h2><a href="#activism">More literacy ↗</a></div><div class="home-activism-layout">${activism.slice(0,4).map(article=>homeArticlePreview(article,'activism')).join('')}</div></section>`;
}
