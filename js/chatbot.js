(()=>{
 const panel=document.getElementById('chatPanel'),launch=document.getElementById('chatLaunch'),log=document.getElementById('chatLog');
 if(!panel||!launch||!log)return;
 const input=document.getElementById('chatInput'), language=document.getElementById('chatLanguage');
 let lang='en',busy=false;
 const info={
  en:{welcome:'Hi there! 👋 I’m ChilliBot. Ask me about our menu, location, timings, table enquiries or celebrations. How can I help?',
   location:'Of course! 😊 You can find CHILLI N SOY at D/2, Ambedkar Path, Jyotipuram Colony, Rukanpura, Patna, Bihar 800014. Open our Find Us page for the map.',
   hours:'I’d love to tell you! Our current opening hours can change, so please call or WhatsApp the team on +91 70049 88571 to confirm before visiting.',
   contact:'You can call or WhatsApp our friendly team on +91 70049 88571. They’ll be happy to help! 😊',
   menu:'Yum, great choice! 🍜 You can explore dishes and listed prices on our Menu page. Please contact the restaurant to confirm what’s available today.',
   table:'Absolutely! 🪑 Open the Book a Table page and send your preferred date, time and guest count. The team will reply to confirm availability. Your enquiry is not confirmed until they respond.',
   event:'Yes, we welcome event enquiries! 🎉 We can take enquiries for birthday parties, kitty parties, weddings, anniversaries, family functions, parties and get-togethers. Visit Events & Functions and share your date, guest count and requirements. Our team will contact you to discuss arrangements.',
   takeaway:'Please call or WhatsApp +91 70049 88571 to check takeaway or delivery availability. Our team can guide you.',
   dietary:'Thanks for checking! 🌱 For ingredients, spice levels or allergy-related questions, please contact the restaurant directly so the team can confirm details for the exact dish.',
   fallback:'That’s a good question! I don’t have that detail in my restaurant guide just yet. Please call or WhatsApp +91 70049 88571 and the team can help you. 😊',
   thinking:'One moment…',placeholder:'Ask me anything…'},
  hi:{welcome:'नमस्ते! 👋 मैं ChilliBot हूँ। मेन्यू, लोकेशन, टाइमिंग, टेबल बुकिंग या पार्टी के बारे में पूछिए। मैं आपकी कैसे मदद करूँ?',
   location:'बिल्कुल! 😊 CHILLI N SOY का पता है: D/2, Ambedkar Path, Jyotipuram Colony, Rukanpura, Patna, Bihar 800014। मैप देखने के लिए Find Us पेज खोलें।',
   hours:'ज़रूर बताता, लेकिन हमारे खुलने का समय बदल सकता है। आने से पहले कृपया +91 70049 88571 पर कॉल या WhatsApp करके समय कन्फर्म कर लें।',
   contact:'आप हमारी टीम को +91 70049 88571 पर कॉल या WhatsApp कर सकते हैं। हमारी टीम आपकी मदद करेगी! 😊',
   menu:'वाह! 🍜 हमारे Menu पेज पर जाकर डिश और उनकी दी गई कीमतें देख सकते हैं। आज कौन-सी डिश उपलब्ध है, यह रेस्टोरेंट से कन्फर्म कर लें।',
   table:'बिल्कुल! 🪑 Book a Table पेज पर जाकर अपनी तारीख, समय और मेहमानों की संख्या भेजें। टीम उपलब्धता कन्फर्म करेगी। टीम के जवाब के बाद ही बुकिंग पक्की होगी।',
   event:'हाँ जी! 🎉 यहाँ जन्मदिन, किटी पार्टी, शादी, सालगिरह, पारिवारिक फंक्शन और पार्टी/गेट-टुगेदर के लिए enquiry भेज सकते हैं। Events & Functions पेज पर तारीख, मेहमानों की संख्या और ज़रूरतें भरें। हमारी टीम आपसे बात करेगी।',
   takeaway:'Takeaway या delivery की उपलब्धता जानने के लिए +91 70049 88571 पर कॉल या WhatsApp करें।',
   dietary:'खाने की सामग्री, तीखापन या allergy से जुड़ी जानकारी के लिए कृपया सीधे रेस्टोरेंट से बात करें, ताकि टीम सही डिश की जानकारी दे सके।',
   fallback:'अच्छा सवाल है! 😊 इस जानकारी का जवाब अभी मेरे पास नहीं है। कृपया +91 70049 88571 पर कॉल या WhatsApp करें, हमारी टीम मदद करेगी।',
   thinking:'एक पल…',placeholder:'अपना सवाल लिखें…'}
 };
 const intents=[
  {id:'location',keys:['location','address','where','direction','find you','लोकेशन','पता','कहाँ','कहां','जगह']},
  {id:'hours',keys:['hour','time','open','close','timing','समय','कितने बजे','कब खुल','कब बंद']},
  {id:'contact',keys:['phone','call','contact','whatsapp','number','नंबर','फोन','संपर्क','कॉल']},
  {id:'menu',keys:['menu','food','dish','price','cost','मेन्यू','खाना','डिश','कीमत','रेट']},
  {id:'table',keys:['reserve','reservation','table','booking','book','टेबल','बुक','आरक्षण']},
  {id:'event',keys:['event','marriage','wedding','function','birthday','party','anniversary','kitty','get together','शादी','जन्मदिन','पार्टी','किटी','सालगिरह','फंक्शन']},
  {id:'takeaway',keys:['takeaway','take away','delivery','पार्सल','डिलीवरी','घर भेज']},
  {id:'dietary',keys:['ingredient','allergy','allergic','vegetarian','veg','spicy','अलर्जी','एलर्जी','शाकाहारी','तीखा','मसाला']}
 ];
 function add(text,cls){const p=document.createElement('p');p.className=cls;p.textContent=text;log.appendChild(p);log.scrollTop=log.scrollHeight;return p}
 function getAnswer(q){const t=q.toLocaleLowerCase();const hit=intents.find(x=>x.keys.some(k=>t.includes(k)));return info[lang][hit?hit.id:'fallback']}
 function typeReply(text){busy=true;const p=add('', 'bot-message typing-out');let i=0;const speed=lang==='hi'?13:17;function tick(){if(!panel.isConnected)return;p.textContent=text.slice(0,i);i+=Math.max(1,Math.ceil(text.length/150));log.scrollTop=log.scrollHeight;if(i<=text.length){setTimeout(tick,speed)}else{p.classList.remove('typing-out');busy=false;input?.focus()}}tick()}
 function ask(q){if(!q.trim()||busy)return;add(q,'user-message');const wait=add('•••','bot-message typing-indicator');setTimeout(()=>{wait.remove();typeReply(getAnswer(q))},420)}
 launch.addEventListener('click',()=>{panel.hidden=false;launch.setAttribute('aria-expanded','true');setTimeout(()=>input?.focus(),80)});
 document.getElementById('chatClose')?.addEventListener('click',()=>{panel.hidden=true;launch.setAttribute('aria-expanded','false')});
 document.getElementById('chatForm')?.addEventListener('submit',e=>{e.preventDefault();if(busy)return;const q=input.value;input.value='';ask(q);});
 document.querySelectorAll('.chat-suggestions button').forEach(b=>b.addEventListener('click',()=>ask(lang==='hi'?(b.dataset.questionHi||b.dataset.question):b.dataset.question)));
 language?.addEventListener('change',()=>{lang=language.value;input.placeholder=info[lang].placeholder;log.innerHTML='';add(info[lang].welcome,'bot-message')});
})();
