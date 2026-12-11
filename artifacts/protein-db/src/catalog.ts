// Pure catalog logic (search, filters, sort). No React, so node --test can import it directly.
export type Shop = { name: string; url: string; price: number };
export type Product = { id:number; brand:string; name:string; fullName:string; type:string; origin:string; price:number; weight:number; protein:number; flavors:string[]; rating:number; lactoseFree:boolean; vegan:boolean; wheyBased:boolean; shops:Shop[]; kcal:number; carbs:number; fat:number; serving:number; bcaa:number; desc:string };
export type Filters = { search:string; origin:string; type:string; whey:string; flavor:string; weight:string; price:number; prot:number; rating:number; lactose:string };

export const photos: Record<number,string> = {1:'1.jpg',2:'2.jpg',3:'3.jpg',4:'4.jpg',5:'5.jpg',6:'6.jpg',7:'7.jpg',8:'8.jpg',9:'9.jpg',11:'11.jpg',12:'12.jpg',13:'13.jpg',14:'14.webp',15:'15.webp',16:'16.webp',18:'18.webp',19:'19.jpg',20:'20.jpg',21:'21.jpg',22:'22.webp',23:'23.jpg',24:'24.jpg',25:'25.jpg'};
export const flavorTerms: Record<string,string[]> = {'Čokoláda':['cokolad'],'Vanilka':['vanilk'],'Jahoda':['jahod'],'Natural':['natural','bez prichute'],'Karamel':['karamel'],'Cookies':['cookies'],'Orech':['orech','arasid','peanut','pb'],'Banán':['banan'],'Pistácia':['pistaci']};

export const fresh = (): Filters => ({search:'',origin:'all',type:'all',whey:'all',flavor:'all',weight:'all',price:150,prot:60,rating:0,lactose:'all'});
export const norm = (s:string) => String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
export const weightBand = (w:number) => w<=500?'xs':w<=1000?'s':w<=2000?'m':'l';

export function flavorMatch(p:Product, f:string) {
  if (f==='all') return true;
  const terms = flavorTerms[f] || [norm(f)];
  return p.flavors.some(x => terms.some(t => norm(x).includes(t)));
}

const typeWords: Record<string,string> = {WPC:'koncentrát koncentrat syrovátkový',WPI:'izolát isolate',WPH:'hydrolyzát hydrolyzovaný hydrolyzed',Blend:'zmes viaczložkový vícesložkový',Vegan:'vegan vegánsky veganský rastlinný rostlinný'};
const originWords: Record<string,string> = {SK:'Slovensko slovenský',CZ:'Česko český',EU:'Európa európsky',Global:'svet globálny'};

export function searchMatch(p:Product, q:string) {
  const tokens = norm(q).split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const text = norm([
    p.brand, p.name, p.fullName, p.type, typeWords[p.type], p.origin, originWords[p.origin],
    'proteín protein bielkoviny', ...p.flavors,
    ...Object.keys(flavorTerms).filter(f => flavorMatch(p,f)).map(f => f==='Natural'?'natural bez príchute':f),
    `${p.weight} g`, `${p.weight/1000} kg`,
    p.wheyBased ? 'srvátka srvátkový syrovátka syrovátkový whey' : '',
    p.lactoseFree ? 'bez laktózy bezlaktózový lactose free' : '',
  ].join(' '));
  const compact = text.replace(/\s/g,'');
  return tokens.every(t => text.includes(t) || compact.includes(t));
}

export function filterProducts(db:Product[], f:Filters, sort:string) {
  const a = db.filter(p =>
    searchMatch(p,f.search) &&
    (f.origin==='all' || p.origin===f.origin) &&
    (f.type==='all' || p.type===f.type) &&
    (f.whey==='all' || (f.whey==='yes' ? p.wheyBased : !p.wheyBased)) &&
    flavorMatch(p,f.flavor) &&
    (f.weight==='all' || weightBand(p.weight)===f.weight) &&
    p.price<=f.price && p.protein>=f.prot && p.rating>=f.rating &&
    (f.lactose!=='no' || p.lactoseFree));
  if (sort==='pa') a.sort((x,y) => x.price-y.price);
  else if (sort==='pd') a.sort((x,y) => y.price-x.price);
  else if (sort==='r') a.sort((x,y) => y.rating-x.rating);
  else if (sort==='pr') a.sort((x,y) => y.protein-x.protein);
  else if (sort==='n') a.sort((x,y) => x.name.localeCompare(y.name));
  return a;
}
