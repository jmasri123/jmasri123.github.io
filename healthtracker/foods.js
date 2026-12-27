// Estimates calories from a description such as "2 slices of pizza and a small coffee with milk". Runs on the device, sends nothing.
// Each food: names | calories per 100 g | grams of one (piece, slice or usual serving) | grams of a cup | grams when it only comes "with" something | grams of a whole one
const FOODS=`
bread,toast,white bread,whole wheat bread,sourdough|265|32
khobz,moroccan bread,batbout|265|80||||320
pita,pita bread|275|60
naan|310|90
msemen,rghaif,malawi|330|100
baghrir|200|50
harcha|330|70
tortilla,flour tortilla,wrap|300|50
corn tortilla|218|26
bagel|265|100
croissant|406|57
bun,burger bun,roll|275|55
muffin|375|113
cornbread|330|60
pancake|227|50
waffle|291|75
french toast|229|65
cereal|380|35|35
granola|470|50|110
oatmeal,porridge|68|234|234
oats|385|26|90
rice,white rice,basmati rice|130|158|158
brown rice|123|195|195
fried rice|170|200|140
biryani|165|300|200
pasta,spaghetti,noodles,penne,macaroni|157|200|140
pasta sauce,tomato sauce,marinara|50|125|250|60
mac and cheese|165|220|200
lasagna|140|250
ramen|90|500|240
couscous|112|200|157
couscous with meat and vegetables,couscous tfaya|130|400|200
quinoa|120|185|185
buckwheat|92|168|168
lentils,lentil|116|198|198
chickpeas|164|164|164
beans,black beans,kidney beans,bissara|130|172|172
refried beans|91|120|240
hummus|200|60|240|30
falafel|333|17
baked beans|94|130|254
potato,baked potato|93|173|150
mashed potato,mashed potatoes|113|210|210
sweet potato|90|130|200
french fries,fries|312|117|100
hash brown|265|55
chips,potato chips,crisps|536|28|28
tortilla chips,nachos|490|28|30
popcorn|400|24|8
pretzel|380|30
cracker|430|4
rice cake|387|9
egg,boiled egg|143|50
fried egg|196|46
scrambled eggs,scrambled egg|149|110|220
omelette,omelet|154|120
egg white|52|33|243
chicken breast,chicken,grilled chicken,roast chicken|165|140|140
chicken thigh|209|110|140
drumstick,chicken leg|185|60
chicken wing,wing|250|35
fried chicken|260|140
chicken nugget,nugget|296|17
chicken curry,butter chicken,tikka masala,curry|150|250|240
rotisserie chicken|190|140|140
turkey,turkey breast|150|85|140
beef,steak,ribeye,sirloin,london broil|230|170|140
ground beef,kofta,kefta,keema,minced meat|250|100|140
meatball|220|30
lamb,lamb chop|280|120|140
burger,hamburger|250|200
cheeseburger|263|230
hot dog|270|100
big mac|257|220
whopper|246|270
mcchicken|270|147
chicken sandwich|250|180
mcflurry|180|285
sausage,merguez|300|60
shawarma,chicken shawarma,beef shawarma|200|300
gyro,doner,kebab wrap|215|300
kebab,kabob,brochette,skewer|200|80
fish,cod,tilapia,white fish|110|140|140
fried fish|230|140
salmon|206|140|140
tuna,canned tuna|116|120|150
tuna salad|190|150|205
sardine,sardines|208|85
mackerel|205|100
shrimp,prawns|100|85|145
sushi,sushi roll|150|30||||200
tagine,tajine|140|350|240
tangia|230|250
pastilla,bastilla|250|200
rfissa|180|400
harira|75|300|245
soup,vegetable soup,chicken soup|45|300|240
lentil soup|65|300|245
broth|10|240|240
chili|110|300|250
stew|110|300|245
zaalouk|80|100|230
taktouka|70|100|230
samosa|290|60
briouat|320|40
spring roll,egg roll|250|65
pizza,cheese pizza|266|107|||||860
sandwich,sub|230|220
grilled cheese|320|120
quesadilla|280|180
taco|215|100
burrito|190|300
burrito bowl|140|500
salad,green salad,moroccan salad|30|150|75
caesar salad|150|200|120
greek salad|90|250|150
pasta salad|170|200|200
coleslaw|150|100|150
cheese,cheddar,mozzarella,gouda|380|28|113|28
cream cheese|342|30|232|15
feta|264|28|150
cottage cheese|82|113|226
laughing cow,cheese triangle|210|17
greek yogurt|70|170|245
yogurt|80|170|245
flavored yogurt,fruit yogurt|95|170|245
butter|717|7|227|7
olive oil,oil|884|14|216|14
ghee|876|14|205|7
mayo,mayonnaise|680|14|220|14
ketchup|112|17|240|17
ranch,salad dressing,dressing|450|30|240|30
gravy,sauce|80|60|240|40
jam,jelly|260|20|320|15
honey|304|21|340|14
sugar|387|4|200|4
nutella,chocolate spread|539|19|300|19
peanut butter|588|16|258|16
almond butter|614|16|250|16
amlou|580|20|250|15
maple syrup,syrup|260|20|320|30
walnut half,walnut halves|654|2
walnut,walnuts|654|4|100
almond,almonds|579|1.2|143
cashew,cashews|553|1.6|137
pistachio,pistachios|560|0.7|123
peanut,peanuts|585|1|146
nuts,mixed nuts,trail mix|580|30|140
seeds,chia seeds,sunflower seeds|550|15|140
raisins|299|40|145
dried apricot|241|8|130
date,deglet noor date|282|7|147
medjool date,medjool|277|24
fig|74|50
apple|52|182|120
banana|89|118|150
orange|47|140|180
clementine,tangerine,mandarin|47|75
grapes|69|5|151
strawberry,strawberries|32|12|152
blueberries|57|1.5|148
raspberries|52|2|123
berries,mixed berries|50|140|140
cherry,cherries|63|8|138
mango|60|200|165
pineapple|50|85|165
watermelon|30|280|152
melon,cantaloupe|34|150|160
pear|57|178|140
peach|39|150|154
plum|46|66
kiwi|61|70
pomegranate|83|280|174
avocado,guacamole|160|140|230|60
fruit salad,fruit|55|175|175
tomato|18|123|180
cucumber|15|150|120
carrot|41|61|128
broccoli|35|90|91
vegetables,veggies,zucchini,green beans,cauliflower|35|120|120
corn|96|100|150
olive,olives|145|4|135
pickle|12|35|140
onion|40|100|160
mushrooms|28|80|96
spinach|23|60|60
cookie,biscuit|488|16
chocolate chip cookie|488|30
oreo|475|11
brownie|440|56
cake,chocolate cake,birthday cake|370|95
cheesecake|321|125
cupcake|370|70
donut,doughnut|420|60
pie,apple pie|240|130
chebakia|480|35
baklava|430|40
kaab el ghzal,gazelle horn,cornes de gazelle|430|30
ghriba|480|25
sellou,sfouf|520|40
knafeh,kunafa,kunefe,knefe|350|120
ice cream|207|66|132
frozen yogurt|127|90|174
chocolate,milk chocolate|535|40|170
dark chocolate|580|10|170
chocolate bar,candy bar|490|45
candy|390|5
chocolate chips|480|15|170
granola bar|460|28
protein bar|360|60
whey,protein powder|400|30||||
protein shake|70|350|245
coffee,black coffee,americano|1|240|240
espresso|5|30
latte|55|350|240
cappuccino|40|240|240
mocha|85|350|240
iced coffee,frappuccino|70|450|240
tea|1|240|240
mint tea,moroccan tea|35|120|240
chai|60|240|240
hot chocolate|77|250|250
milk,whole milk|61|240|244|30
skim milk,low fat milk|42|240|244|30
almond milk|16|240|240|30
oat milk|48|240|240|30
cream,creamer,half and half|180|15|240|15
juice,orange juice,apple juice|46|240|248
smoothie|60|350|245
soda,coke,cola,pepsi,sprite,fanta|41|355|248
diet soda,diet coke,coke zero,sparkling water,water|0|355|240
lemonade|45|250|248
sports drink,gatorade|26|590|240
energy drink|45|250|240
avocado juice,avocado smoothie|100|300|245
lben,buttermilk,kefir|42|240|245
`.trim().split('\n').flatMap(l=>{const c=l.split('|');return c[0].split(',').map(n=>({n,k:+c[1],g:+c[2],cup:+c[3]||0,w:+c[4]||0,all:+(c[5]||c[6]||c[7])||0}))}).sort((a,b)=>b.n.length-a.n.length);
{
const NUM={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozen:12,couple:2,few:3,some:1,half:.5,quarter:.25,third:1/3,several:4};
const FR={'½':'.5','¼':'.25','¾':'.75','⅓':'.333','⅔':'.667'};
const DRINK=/coffee|tea|latte|mocha|cappuccino|milk|juice|soda|coke|cola|pepsi|sprite|fanta|lemonade|water|drink|gatorade|smoothie|shake|chai|chocolate$|lben|kefir|buttermilk/;
const sing=w=>w.replace(/(ies|ie)$/,'y').replace(/(ch|sh|ss|x|o)es$/,'$1').replace(/([^s])s$/,'$1');
const norm=t=>' '+t.split(' ').map(sing).join(' ')+' ';
for(const f of FOODS)f.m=norm(f.n);
FOODS.sort((a,b)=>b.m.length-a.m.length);
const U=[[/\b(kilograms?|kilos?|kgs?)\b/,1000],[/\b(grams?|gr|g)\b/,1],[/\b(milliliters?|ml)\b/,1],[/\b(liters?|litres?|l)\b/,1000],[/\b(ounces?|oz)\b/,28.35],[/\b(pounds?|lbs?)\b/,454],[/\b(tablespoons?|tbsps?|tbs|spoons?|spoonfuls?)\b/,'T'],[/\b(teaspoons?|tsps?)\b/,'t'],[/\bcups?\b/,'c'],[/\bbowls?\b/,'b'],[/\b(plates?|plateful)\b/,'p'],[/\bhandfuls?\b/,'h'],[/\b(glass|glasses|mugs?)\b/,'m'],[/\bbottles?\b/,'o'],[/\bcans?\b/,'n'],[/\b(whole|entire)\b/,'w'],[/\b(slices?|pieces?|servings?|portions?|scoops?|squares?|bars?|bags?|fillets?|packs?|packets?)\b/,'e']];
function one(seg,after){
  let s=seg.trim().replace(/\bof\b/g,' ').replace(/\s+/g,' ');if(!s)return null;
  const label=seg.trim().replace(/^(i |we )?(had|ate|have|drank|then|also|about|around|approximately|maybe|like)\s+/,'').replace(/^(had|ate|about|around)\s+/,'').trim();
  const kc=s.match(/(\d+)\s*(k?cals?|calories?)\b/);if(kc)return{t:label.replace(kc[0],'').trim()||'Food',c:+kc[1]};
  const m=norm(s),f=FOODS.find(x=>m.includes(x.m));
  if(!f)return{t:label,c:null};
  // quantity: digits, then number words, before the food's own words
  const rest=m.replace(f.m,' ');let q=null;
  const d=rest.match(/(\d+)\s+(\d+)\/(\d+)/)||null,fr=rest.match(/(\d+)\/(\d+)/),n=rest.match(/\d*\.?\d+/);
  if(d)q=+d[1]+d[2]/d[3];else if(fr)q=fr[1]/fr[2];else if(n)q=+n[0];
  else{const ws=rest.split(' ').filter(w=>w in NUM);if(ws.length){q=NUM[ws[0]];for(const w of ws.slice(1)){if(w==='dozen')q*=12;else if(w==='half'&&q>1)q+=.5;else if(NUM[w]>1||(NUM[w]<1&&q===1))q=NUM[w]}}}
  const src=' '+s+' ',u=U.find(x=>x[0].test(src.replace(new RegExp('\\b'+f.n+'s?\\b'),' ')));
  const cup=f.cup||(DRINK.test(f.n)?240:200);let g;
  if(u)g=typeof u[1]==='number'?u[1]:{T:cup/16,t:cup/48,c:cup,b:/soup|harira|broth|chili|stew|ramen/.test(f.n)?350:cup*1.5,p:f.cup?cup*1.75:Math.max(f.g,250),h:30,m:DRINK.test(f.n)?240:cup,o:500,n:DRINK.test(f.n)?355:f.g,w:f.all||f.g,e:f.g}[u[1]];
  else g=after&&f.w&&q===null?f.w:f.all&&(q===.5||q===.25||q===1/3)?f.all:f.g;
  const z=/\b(extra large|xl|huge)\b/.test(src)?1.6:/\b(large|big|venti)\b/.test(src)?1.35:/\b(small|little|mini)\b/.test(src)?.7:1;
  if(u&&typeof u[1]==='number'&&q===null)q=1;
  const c=f.k*g*(q??1)*(u&&typeof u[1]==='number'?1:z)/100;
  return{t:label,c:c<3?0:Math.max(5,Math.round(c/5)*5)}}
window.estimate=text=>{
  let t=' '+String(text).toLowerCase()+' ';
  t=t.replace(/(\d)\s*([½¼¾⅓⅔])/g,(_,a,b)=>a+FR[b].slice(0)).replace(/[½¼¾⅓⅔]/g,x=>'0'+FR[x]).replace(/(\d),(\d{3})\b/g,'$1$2').replace(/(\d)(g|gr|kg|ml|oz|lb|lbs|cal|kcal|tbsp|tsp)\b/g,'$1 $2').replace(/[’'"!?()]/g,'').replace(/\b(\w+) and a half\b/g,'$1 half').replace(/half and half/g,'creamer').replace(/mac(aroni)? (and|n|&) cheese/g,'mac~and~cheese').replace(/\ba lot\b/g,'large').replace(/half (a )?dozen/g,'6').replace(/\bhalf (of )?(a|an|the)\b/g,'half').replace(/\.(?=\s)/g,',');
  const out=[];
  for(const p of t.split(/[,;\n]| and | plus | & |\+/)){const b=p.split(/ with | topped with /);b.forEach((x,i)=>{const r=one(x.replace(/~/g,' ').replace(/\bwithout .*/,''),i>0);if(r&&r.t)out.push(r)})}
  return out};
}
