const main=document.querySelector('main');
const art={books:'<div class="card-art book-scene"><div class="book"><small>THE MARIPOSA EDIT</small>Stories to get lost in<small>A READING LIST</small></div><div class="book"><small>ONE MORE CHAPTER</small>A slower kind of Sunday<small>BOOKS & LITTLE RITUALS</small></div></div>',ritual:'<div class="card-art photo"><img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=85" alt="A quiet writing desk with an open notebook and coffee" loading="lazy"></div>',quote:'<div class="card-art quote-art"><span>Between the pages,<br>something<br>begins.</span></div>'};
const stories=[{id:'slow-sunday',category:'recs',tag:'THE READING LIST',title:'For a Sunday with nowhere to be',desc:'Three invitations to slow down, look closer, and stay a little longer.',art:'books',time:'4 MIN READ'},{id:'reading-ritual',category:'blog',tag:'READING LIFE',title:'The small joy of a reading ritual',desc:'A favourite chair. A quiet corner. A few pages that belong only to you.',art:'ritual',time:'3 MIN READ'},{id:'our-beginning',category:'blog',tag:'FROM MARIPOSA',title:'Every good story starts with a little curiosity',desc:'A note on what we’re making, and why there’s a place here for you.',art:'quote',time:'2 MIN READ'}];
const card=s=>`<a class="card" href="#article/${s.id}">${art[s.art]}<span class="eyebrow">${s.tag}</span><h3>${s.title}</h3><p>${s.desc}</p><span class="meta">MARIPOSA NOTES · ${s.time}</span></a>`;
const bookClubEmail = 'bruna@brunaporto.com';
const bookClubSubject = 'Mariposa Book Club waitlist';
const bookClubFormKey = 'cc674ea1-644a-4e7f-86d1-7a6ee168d5bf';
const bookClubMessage = encodeURIComponent('Hi Bruna, please add this email address to the Mariposa Book Club waitlist. Thank you!');
const bookClubSignupLink = `mailto:${bookClubEmail}?subject=${encodeURIComponent(bookClubSubject)}&body=${bookClubMessage}`;
const club=()=>`<section class="club-teaser"><div class="club-art">A book.<br>A conversation.<br>A beginning.</div><div class="club-copy"><span class="eyebrow">THE MARIPOSA BOOK CLUB · COMING SOON</span><h2>Some stories are<br>better shared.</h2><p>A space to read together, exchange perspectives, and find connection between the pages. Our next chapter is on its way.</p><a class="text-link" href="#club">Be part of the first chapter ↗</a></div></section>`;
function render(){const route=location.hash.slice(1)||'home';document.querySelectorAll('nav[aria-label="Main navigation"] a').forEach(a=>a.classList.toggle('active',a.hash==='#'+route.split('/')[0]));let title='Home';
if(route==='home'){main.innerHTML=renderHome();}
else if(route==='about'){title='About';main.innerHTML=`<section class="about-copy"><h1>Our mission.</h1><p>To bring the stories of Latin American women to the hands and shelves of Canadians.</p><h2>Our vision.</h2><p>A little piece of the Universe where the stories of Latin American women are not on the margins, but at the heart of what we read, imagine, and understand about history, memory, motherhood, and feminism. Through books, conversation, and community events, we cultivate a space for discovery, connection, and the many voices of the women of Latin America.</p></section>`;}
else if(route==='recs'||route.startsWith('recs/')){title='Book Recs';const books=[
{title:'The House of the Spirits',author:'Isabel Allende',isbn:'9781501117015',cover:'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781501117015/the-house-of-the-spirits-9781501117015_lg.jpg'},
{title:'The Hour of the Star',author:'Clarice Lispector',isbn:'9780811219495',cover:'https://cdn.sanity.io/images/p34gzxcg/production/44980455d2eeb0d803454a048652ab3c177f4bc7-1538x2400.jpg?auto=format&w=500'},
{title:'Hurricane Season',author:'Fernanda Melchor',isbn:'9780811230735',cover:'https://cdn.sanity.io/images/p34gzxcg/production/b575a680290de901bab225158bcda2053df6f1d1-500x806.jpg?auto=format&w=500'},
{title:'Our Share of Night',author:'Mariana Enríquez',isbn:'9780451495150',cover:'https://images2.penguinrandomhouse.com/cover/9780451495150'},
{title:'Mexican Gothic',author:'Silvia Moreno-Garcia',isbn:'9780525620808',cover:'https://images.penguinrandomhouse.com/cover/9780525620808'},
{title:'Lost Children Archive',author:'Valeria Luiselli',isbn:'9780525436461',cover:'https://images.penguinrandomhouse.com/cover/9780525436461'},
{title:'Fever Dream',author:'Samanta Schweblin',isbn:'9780399184604'},
{title:'Little Eyes',author:'Samanta Schweblin',isbn:'9780525541363'},
{title:'The Wind Knows My Name',author:'Isabel Allende',isbn:'9780593598122'},
{title:'A Long Petal of the Sea',author:'Isabel Allende',isbn:'9781984820150'},
{title:'Violeta',author:'Isabel Allende',isbn:'9780593496206'},
{title:'Eva Luna',author:'Isabel Allende',isbn:'9781501117084'}
,
{title:'Like Water for Chocolate',author:'Laura Esquivel',isbn:'9780385420174'},
{title:'Delirium',author:'Laura Restrepo',isbn:'9780307278043'},
{title:'Fruit of the Drunken Tree',author:'Ingrid Rojas Contreras',isbn:'9780385542722'},
{title:'Infinite Country',author:'Patricia Engel',isbn:'9781982159481'},
{title:'Elena Knows',author:'Claudia Piñeiro',isbn:'9781999368432'},
{title:'Die, My Love',author:'Ariana Harwicz',isbn:'9781999722784'},
{title:'The Taiga Syndrome',author:'Cristina Rivera Garza',isbn:'9780997366679'},
{title:'Gods of Jade and Shadow',author:'Silvia Moreno-Garcia',isbn:'9780525620778'},
{title:'Velvet Was the Night',author:'Silvia Moreno-Garcia',isbn:'9780593356821'},
{title:'Silver Nitrate',author:'Silvia Moreno-Garcia',isbn:'9780593355367'},
{title:'The Daughter of Doctor Moreau',author:'Silvia Moreno-Garcia',isbn:'9780593355336'},
{title:'The Japanese Lover',author:'Isabel Allende',isbn:'9781501116971'}
,
{title:'Witches',author:'Brenda Lozano',isbn:'9781646221998'},
{title:'Mothers',author:'Brenda Lozano',isbn:'9781646223589'},
{title:'Paradais',author:'Fernanda Melchor',isbn:'9780811231329'},
{title:'The Passion According to G.H.',author:'Clarice Lispector',isbn:'9780811219686'},
{title:'The Wind That Lays Waste',author:'Selva Almada',isbn:'9781916465633'},
{title:'The Adventures of China Iron',author:'Gabriela Cabezón Cámara',isbn:'9781916465664'}
];const totalPages=Math.ceil(books.length/6);const requestedPage=Number(route.split('/')[1]||1);const page=Number.isInteger(requestedPage)?Math.min(totalPages,Math.max(1,requestedPage)):1;const visibleBooks=books.slice((page-1)*6,page*6);main.innerHTML=`<section class="book-recs"><h1>From Latin America to You.</h1><ul class="book-grid">${visibleBooks.map(b=>`<li class="book-pick"><img src="assets/covers/${b.isbn}.jpg" alt="${b.title} book cover" loading="lazy" width="250" height="390"><h2>${b.title}</h2><p>${b.author}</p><a class="text-link" href="https://www.amazon.ca/s?k=${b.isbn}" target="_blank" rel="noopener noreferrer" aria-label="Find ${b.title} by ${b.author} on Amazon Canada">Shop on Amazon ↗</a></li>`).join('')}</ul><nav class="book-pagination" aria-label="Book recommendation pages">${page>1?`<a href="#recs/${page-1}" aria-label="Previous page">← Previous</a>`:''}${Array.from({length:totalPages},(_,i)=>`<a href="#recs/${i+1}" ${page===i+1?'aria-current="page"':''} aria-label="Page ${i+1}">${i+1}</a>`).join('')}${page<totalPages?`<a href="#recs/${page+1}" aria-label="Next page">Next →</a>`:''}</nav></section>`;}
else if(route==='blog'){const recs=route==='recs';title=recs?'Book recommendations':'The blog';main.innerHTML=`<div class="page-intro"><span class="eyebrow">${recs?'YOUR NEXT GREAT READ':'THE MARIPOSA JOURNAL'}</span><h1>${recs?'Follow your <em>curiosity.</em>':'A life between <em>the pages.</em>'}</h1><p>${recs?'Your next read might take you somewhere unexpected. Explore thoughtful recommendations, with a special place for Latin American writers and stories that cross borders.':'Reading rituals, bookseller notes, and the stories behind a bookish life.'}</p></div>${!recs?'<div class="filters" aria-label="Filter articles"><button class="selected" data-filter="all">All stories</button><button data-filter="READING LIFE">Reading life</button><button data-filter="FROM MARIPOSA">From Mariposa</button></div>':''}<div class="grid" id="story-grid">${stories.filter(s=>s.category===route).map(card).join('')}</div><p class="draft-note">Sample editorial content for the template. ${recs?'Future lists could explore a mood, a place, a theme, or a reader’s request.':'Future series: author spotlights, reading rituals, behind the shelves, and conversations with readers.'}</p>`;}
else if(route==='news'){title='News';main.innerHTML=renderReadingCollection('news');}
else if(route==='activism'){title='Literacy';main.innerHTML=renderReadingCollection('activism');}
else if(route==='tools'){title='Tools';main.innerHTML=renderWritingTools();}
else if(route==='oruguita'){title='The Oruguitas Project';main.innerHTML=`<section class="oruguita-coming-soon"><h1>The Oruguitas Project.<br>In the making.</h1></section>`;}
else if(route==='club'){title='Book club';main.innerHTML=`<section class="club-coming-soon"><h1>Coming soon.</h1><button class="outline" data-club-signup>Join the waitlist ↗</button></section>`;}
else if(route.startsWith('article/')){const s=stories.find(s=>s.id===route.split('/')[1]);if(!s){location.hash='blog';return;}title=s.title;const body=s.id==='slow-sunday'?`<p>Some days ask for a book that lets you linger. These three reads offer very different paths into a quieter afternoon.</p><h2>For noticing the everyday</h2><p><em>The Book of Delights</em> by Ross Gay makes room for small observations and the pleasures of paying attention. Read an essay, take a walk, and see what you notice.</p><h2>For a life among books</h2><p><em>84, Charing Cross Road</em> by Helene Hanff follows a correspondence between a New York reader and a London bookseller. A lovely invitation to think about the friendships books can make possible.</p><h2>For somewhere to wander</h2><p><em>The Summer Book</em> by Tove Jansson brings a grandmother and granddaughter together on a small Finnish island. Give its unhurried chapters a little room to breathe.</p><p>Choose the one that speaks to you. There’s no reading deadline here.</p>`:s.id==='reading-ritual'?`<p>A reading ritual doesn’t need to be elaborate. Sometimes it is simply a way to tell yourself: this little piece of the day is mine.</p><h2>Start with a moment you already have.</h2><p>The first sip of morning coffee. The journey home. Ten minutes before the lights go out. Find a pocket of time that fits your life, then keep a book within reach.</p><h2>Let the small things count.</h2><p>A page is still a page. There’s no need to turn a pleasure into a target. Read slowly, skip back, or sit for a moment with a sentence you love.</p><h2>Make a little room for curiosity.</h2><p>Keep a note of the ideas you want to follow, the lines that stop you, and the book a friend mentioned. Let your next read begin with a question.</p>`:`<p>Mariposa begins with the pleasure of finding a book that feels as though it has been waiting for you.</p><p>We’re making a space for those discoveries: thoughtful reading lists, notes on a reading life, news from the literary world, and eventually, a book club to bring us together.</p><h2>A place for your next chapter.</h2><p>You don’t need a perfect reading habit or a shelf full of classics to belong here. Bring the book you love, the question you’re carrying, or simply your curiosity.</p><p>We’re glad you’re here at the beginning.</p>`;main.innerHTML=`<article class="article"><a class="text-link" href="#${s.category}">← Back to ${s.category==='recs'?'recommendations':'the blog'}</a><p class="draft-note">Sample article · Draft content for the website template</p><span class="eyebrow">${s.tag}</span><h1>${s.title}</h1><p class="meta">MARIPOSA NOTES · ${s.time}</p>${art[s.art]}${body}<button class="outline" data-newsletter>More stories in your inbox ↗</button></article>`;}
else if(route==='privacy'){title='Privacy & sign-ups';main.innerHTML=`<article class="article"><h1>Privacy &amp; sign-ups.</h1><h2>Newsletter</h2><p>Substack manages Mariposa’s newsletter. When you subscribe, Substack collects your email address. You can unsubscribe using the link in any newsletter email.</p><h2>Book club waitlist</h2><p>When you use the form, Web3Forms processes and stores your submission and emails it to Mariposa. Mariposa uses it to contact you about the book club. To leave the waitlist, email <a href="mailto:${bookClubEmail}">${bookClubEmail}</a>.</p><p>A session-only browser setting remembers whether the newsletter invitation has appeared. Some resources load from Substack, Google Fonts and Unsplash.</p></article>`;}
else{location.hash='home';return;}document.title=title+' — Mariposa Books';window.scrollTo(0,0);}
const modal=document.querySelector('#newsletter');let lastFocus;
const clubModal=document.createElement('dialog');
clubModal.id='club-signup';
clubModal.setAttribute('aria-labelledby','club-signup-title');
clubModal.innerHTML = `
  <button class="close" aria-label="Close book club sign-up">×</button>
  <h2 id="club-signup-title">Join the Mariposa book club</h2>
  <p>Get an email when the book club opens.</p>
  <form class="signup" action="https://api.web3forms.com/submit" method="post" aria-describedby="club-signup-status">
    <input type="hidden" name="access_key" value="${bookClubFormKey}">
    <input type="hidden" name="subject" value="${bookClubSubject}">
    <input type="hidden" name="from_name" value="Mariposa Books">
    <input type="checkbox" name="botcheck" hidden>
    <label for="club-email">Email address</label>
    <div class="input-row">
      <input id="club-email" name="email" type="email" autocomplete="email" maxlength="254" required>
      <button type="submit">Join the waitlist</button>
    </div>
    <p id="club-signup-status" class="form-status" role="status" aria-live="polite"></p>
  </form>
  <div class="newsletter-links">
    <a href="${bookClubSignupLink}">Join by email</a>
    <a class="privacy-link" href="#privacy">Privacy &amp; sign-ups</a>
  </div>`;
document.body.append(clubModal);

const clubForm = clubModal.querySelector('form');
const clubSubmit = clubForm.querySelector('button[type="submit"]');
const clubStatus = clubForm.querySelector('#club-signup-status');

clubForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (clubSubmit.disabled) return;

  const data = Object.fromEntries(new FormData(clubForm));
  clubSubmit.disabled = true;
  clubForm.elements.email.readOnly = true;
  clubStatus.textContent = 'Sending your waitlist request…';

  try {
    const response = await fetch(clubForm.action, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15000)
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error('Waitlist submission failed');

    clubStatus.textContent = 'Thanks! We received your waitlist request.';
    clubForm.reset();
  } catch {
    clubStatus.textContent = 'We couldn’t confirm your request. Try again or use “Join by email” below.';
  } finally {
    clubSubmit.disabled = false;
    clubForm.elements.email.readOnly = false;
  }
});
let clubTrigger;
document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-club-signup]');
  if(trigger){if(modal.open)modal.close();clubTrigger=trigger;clubModal.showModal();}
  if(e.target.closest('#club-signup .close')||e.target===clubModal)clubModal.close();
  if(e.target.closest('#club-signup .privacy-link'))clubModal.close();
});
clubModal.addEventListener('close',()=>clubTrigger?.focus());
function openNewsletter(){if(modal.open||clubModal.open)return;lastFocus=document.activeElement;modal.showModal();try{sessionStorage.setItem('mariposa-invited','yes')}catch{}}
document.addEventListener('click',e=>{if(e.target.closest('[data-newsletter]'))openNewsletter();if(e.target.closest('.close')||e.target===modal)modal.close();if(e.target.closest('.privacy-link'))modal.close();const filter=e.target.closest('[data-filter]');if(filter){document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('selected',b===filter));document.querySelector('#story-grid').innerHTML=stories.filter(s=>s.category==='blog'&&(filter.dataset.filter==='all'||s.tag===filter.dataset.filter)).map(card).join('');}});
modal.addEventListener('close',()=>lastFocus?.focus());
window.addEventListener('hashchange',render);document.querySelector('#year').textContent=new Date().getFullYear();render();setTimeout(()=>{try{if(!sessionStorage.getItem('mariposa-invited'))openNewsletter()}catch{}},18000);
