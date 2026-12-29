// code|English|native|greeting|lat|lon|time zones|fact
const L=`en|English|English|Hello, World!|51.5|-0.1|London,New_York,Chicago,Denver,Los_Angeles,Toronto,Sydney,Dublin|“Hello” caught on as a telephone greeting in the late 1800s.
ur|Urdu|اردو|سلام، دنیا!|31.5|74.3|Karachi|Urdu is written right to left, usually in the flowing Nastaliq style.
hi|Hindi|हिन्दी|नमस्ते, दुनिया!|28.6|77.2|Kolkata,Calcutta|“Namaste” comes from Sanskrit and means roughly “I bow to you”.
bn|Bengali|বাংলা|হ্যালো, বিশ্ব!|23.8|90.4|Dhaka|International Mother Language Day grew out of the 1952 Bengali language movement.
ar|Arabic|العربية|مرحبًا بالعالم!|24.7|46.7|Riyadh,Dubai,Cairo,Baghdad,Qatar,Amman,Kuwait|“Marhaban” shares a root with words for spaciousness: there is room for you.
fa|Persian|فارسی|سلام، دنیا!|35.7|51.4|Tehran|The greeting “salam” comes from the Arabic word for peace.
tr|Turkish|Türkçe|Merhaba, Dünya!|41|29|Istanbul|Turkish moved to a Latin-based alphabet in 1928.
fr|French|Français|Bonjour, le monde !|48.9|2.4|Paris,Brussels|French puts a space before an exclamation mark.
es|Spanish|Español|¡Hola, Mundo!|19.4|-99.1|Madrid,Mexico_City,Bogota,Lima,Buenos_Aires,Santiago|Spanish opens an exclamation with an upside-down mark.
de|German|Deutsch|Hallo, Welt!|52.5|13.4|Berlin,Vienna,Zurich|German capitalizes every noun, including “Welt” (world).
it|Italian|Italiano|Ciao, mondo!|41.9|12.5|Rome|“Ciao” comes from a Venetian phrase meaning “your servant”.
pt|Portuguese|Português|Olá, Mundo!|-23.5|-46.6|Sao_Paulo,Lisbon|Most native Portuguese speakers live in Brazil.
nl|Dutch|Nederlands|Hallo, wereld!|52.4|4.9|Amsterdam|Dutch is also an official language of Suriname.
ru|Russian|Русский|Привет, мир!|55.8|37.6|Moscow|“Мир” means both “world” and “peace”.
el|Greek|Ελληνικά|Γεια σου, Κόσμε!|38|23.7|Athens|The word “alphabet” comes from the Greek letters alpha and beta.
zh|Chinese|中文|你好，世界！|39.9|116.4|Shanghai,Hong_Kong,Taipei|“你好” pairs the characters for “you” and “good”.
ja|Japanese|日本語|こんにちは、世界！|35.7|139.7|Tokyo|“こんにちは” originally opened a sentence about “today”.
ko|Korean|한국어|안녕하세요, 세계!|37.6|127|Seoul|The Hangul alphabet was created in the 1440s under King Sejong.
th|Thai|ไทย|สวัสดีชาวโลก!|13.8|100.5|Bangkok|Thai is usually written without spaces between words.
id|Indonesian|Bahasa Indonesia|Halo, Dunia!|-6.2|106.8|Jakarta|Indonesian often forms plurals by repeating a word.
sw|Swahili|Kiswahili|Habari, Dunia!|-1.3|36.8|Nairobi,Dar_es_Salaam|“Habari” literally means “news”.
vi|Vietnamese|Tiếng Việt|Xin chào, thế giới!|21|105.8|Ho_Chi_Minh,Saigon|Vietnamese uses a Latin alphabet with marks that show tone.`.split('\n').map(r=>{const[c,en,name,hi,lat,lon,tz,fact]=r.split('|');return{c,en,name,hi,lat:+lat,lon:+lon,tz:tz.split(','),fact}});
