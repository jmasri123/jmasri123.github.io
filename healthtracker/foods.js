// Estimates calories from a description such as "2 slices of pizza and a small coffee with milk". Runs on the device, sends nothing.
// Each food: names | calories per 100 g | grams of one (piece, slice or usual serving) | grams of a cup | grams when it only comes "with" something | grams of a whole one
// Protein, net carbs and fat per 100 g, by the first name of each food below.
const MACROS=Object.fromEntries('cooked spinach:3,1.4,.3;pecan half:9.2,4.3,72;bread:9,46,3;khobz:9,51,2;pita:9,53,1;naan:9,48,7;msemen:7,42,14;baghrir:6,40,1.5;harcha:7,45,13;tortilla:8,47,8;corn tortilla:6,38,3;bagel:10,50,1.5;croissant:8,43,21;bun:9,48,4;muffin:5,50,17;cornbread:7,45,13;pancake:6,27,10;waffle:8,31,14;french toast:8,24,11;cereal:8,75,4;granola:10,56,20;oatmeal:2.4,10,1.4;oats:13,57,7;rice:2.7,28,.3;brown rice:2.7,24,1;fried rice:5,25,5;biryani:8,20,6;pasta:6,29,1;pasta sauce:1.5,7,1.5;mac and cheese:7,18,7;lasagna:8,12,6;ramen:4,11,3;couscous:3.8,22,.2;couscous with meat and vegetables:7,14,4.5;quinoa:4.4,18,2;buckwheat:3.4,17,.6;lentils:9,12,.4;chickpeas:9,20,2.6;beans:8.5,16,.5;refried beans:5,10,1.5;hummus:7.5,9,14;falafel:13,26,18;baked beans:5,16,.4;potato:2.5,19,.1;mashed potato:2,15,4.2;sweet potato:2,17.4,.1;french fries:3.4,37,15;hash brown:3,33,12.5;chips:7,48,35;tortilla chips:7,60,24;popcorn:12,63,5;pretzel:10,76,3;cracker:9,66,13;rice cake:8,78,3;egg:12.6,1,9.5;fried egg:13.6,.8,15;scrambled eggs:10,1.6,11;omelette:10.6,.6,11.7;egg white:11,.7,.2;chicken breast:31,0,3.6;chicken thigh:26,0,11;drumstick:27,0,8;chicken wing:24,0,16.5;fried chicken:22,9,15;chicken nugget:15,15,19;chicken curry:12,6,8;rotisserie chicken:25,0,10;turkey:29,0,3;beef:27,0,13;ground beef:26,0,16;meatball:16,7,14;lamb:25,0,19;burger:13,17,13;cheeseburger:14,17,15;hot dog:10,20,16;big mac:12,18,14.5;whopper:10.5,17,15;mcchicken:10,26,14;chicken sandwich:14,24,10;mcflurry:4,27,6;sausage:15,2,26;shawarma:13,14,10;gyro:12,16,11;kebab:20,3,11;fish:23,0,2;fried fish:15,15,12;salmon:22,0,12.5;tuna:25,0,1;tuna salad:16,9,9;smoked oyster:16.5,7,15.3;oyster:9.5,5,2.3;sardine:24.6,0,11.5;mackerel:23,0,12;shrimp:24,0,.5;sushi:5,27,2;tagine:12,6,7;tangia:24,2,15;pastilla:12,20,13;rfissa:12,16,7.5;harira:3.5,9,2;soup:2.5,5,1.5;lentil soup:4,7,1.5;broth:1.5,.5,.3;chili:8,7,5;stew:8,7,5;zaalouk:1.2,5,5.5;taktouka:1.2,5,4.5;samosa:6,28,16;briouat:9,28,19;spring roll:7,25,13;pizza:11,31,10;sandwich:12,24,9;grilled cheese:13,28,17;quesadilla:14,22,15;taco:10,17,11.5;burrito:8.5,22,6.5;burrito bowl:9,13,5;salad:1.3,3.5,.5;caesar salad:5,5,12;greek salad:3,4,7;pasta salad:4.5,21,7;coleslaw:1,12,10.5;cheese:23,2.5,31;cream cheese:6,4,34;feta:14,4,21;cottage cheese:11,4.5,2.3;laughing cow:10,5,17;greek yogurt:10,3.8,1.5;yogurt:4.5,6,3.2;flavored yogurt:4,15,2;butter:.9,.1,81;olive oil:0,0,100;ghee:0,0,99;mayo:1,.6,75;ketchup:1,27,.1;ranch:1,7,46;gravy:1.5,7,5;jam:.4,64,.1;honey:.3,82,0;sugar:0,100,0;nutella:6,58,31;peanut butter:25,14,50;almond butter:21,9,55.5;amlou:12,20,50;maple syrup:0,66,0;walnut half:15,7,65;walnut:15,7,65;almond:21,9,50;cashew:18,27,44;pistachio:20,17,45;peanut:26,8,49;nuts:20,13,50;seeds:19,10,42;raisins:3,75,.5;dried apricot:3.4,55,.5;date:2.5,67,.4;medjool date:1.8,68,.2;fig:.8,16,.3;apple:.3,11.4,.2;banana:1.1,20,.3;orange:.9,9.4,.1;clementine:.8,10.3,.2;grapes:.7,17,.2;strawberry:.7,5.7,.3;blueberries:.7,12,.3;raspberries:1.2,5.5,.7;berries:.9,8,.4;cherry:1,14,.2;mango:.8,13.4,.4;pineapple:.5,11.7,.1;watermelon:.6,7.2,.2;melon:.8,7.3,.2;pear:.4,12,.1;peach:.9,8,.3;plum:.7,10,.3;kiwi:1.1,11.7,.5;pomegranate:1.7,14.7,1.2;avocado:2,1.8,14.7;fruit salad:.7,12,.2;tomato:.9,2.7,.2;cucumber:.7,3.1,.1;carrot:.9,6.8,.2;broccoli:2.4,4,.4;vegetables:1.8,4.5,.4;corn:3.4,18.6,1.5;olive:1,1,15;pickle:.5,1.4,.3;onion:1.1,7.6,.1;mushrooms:3.1,2.3,.3;spinach:2.9,1.4,.4;cookie:5,64,23;chocolate chip cookie:5,62,24;oreo:4,68,19;brownie:5,54,21;cake:4.5,50,16;cheesecake:5.5,25,22;cupcake:3.5,52,16;donut:5,48,23;pie:2,33,11;chebakia:7,55,26;baklava:6,35,29;kaab el ghzal:9,48,21;ghriba:8,53,26;sellou:12,48,31;knafeh:8,40,17;ice cream:3.5,23,11;frozen yogurt:3,24,3;chocolate:7.6,56,30;dark chocolate:8,35,43;chocolate bar:5,60,25;candy:0,97,.3;chocolate chips:4,58,30;granola bar:9,62,18;protein bar:33,28,10;whey:80,9,5;protein shake:9,5,1.5;latte:3.3,5,2.2;cappuccino:2.2,3.6,2;mocha:3,11,3;iced coffee:1.5,12,2;espresso:.1,1,.2;mint tea:0,8.8,0;chai:1.5,9,1.8;hot chocolate:3.5,10,2.3;milk:3.2,4.8,3.3;skim milk:3.4,5,.6;almond milk:.5,1,1.1;oat milk:1,6,2;cream:2.8,4.5,17;juice:.6,10.5,.1;smoothie:1.5,12,.7;soda:0,10.6,0;lemonade:0,11,0;sports drink:0,6.5,0;energy drink:0,11,0;avocado juice:2.5,10,5;lben:3.4,4.6,1.2;arugula:2.6,2.1,.7;shallot:2.5,14,.1;garlic:6.4,31,.5;sauerkraut:.9,1.4,.1;kimchi:1.1,.8,.5;balsamic vinegar:.5,17,0;zucchini:1.2,2.1,.3;kale:2.9,.3,1.5;bell pepper:1,4,.3;asparagus:2.4,2,.2;eggplant:.8,6,.2;cauliflower:1.9,3,.3;cabbage:1.3,3.3,.1;green beans:1.8,4,.2;edamame:12,4,5;tofu:17,1,9;black seed:18,25,35;chia seeds:17,8,31;flax seeds:18,2,42;pumpkin seeds:30,5,49;sunflower seeds:21,11,51;liver:20,4,4;collagen:90,0,0'.split(';').map(x=>{const[a,b]=x.split(':');return[a,b.split(',').map(Number)]}));
// Per 100 g: magnesium, potassium, calcium, iron, zinc (mg), vitamin A (µg), C (mg), D (µg), E (mg), B12 (µg), sodium (mg). Rounded, from typical values.
const MICROS=Object.fromEntries('cooked spinach:87,466,136,3.6,.8,524,9.8,0,2.1,0,70;pecan half:121,410,70,2.5,4.5,3,1.1,0,1.4,0,0;bread:40,140,150,3,1,0,0,0,.4,0,490;khobz:40,140,60,3,1,0,0,0,.4,0,450;pita:26,120,86,2.6,.8,0,0,0,.3,0,536;naan:27,125,84,3,.8,2,0,0,.7,.1,465;msemen:20,95,18,2.5,.6,60,0,.1,1.2,0,400;baghrir:35,110,25,2,.6,0,0,0,.2,0,350;harcha:35,110,50,2,.6,90,0,.1,.6,.1,400;tortilla:22,130,146,3.3,.5,0,0,0,.6,0,680;corn tortilla:72,186,81,1.2,1.3,0,0,0,.3,0,45;bagel:29,115,18,3.6,.9,0,0,0,.3,0,450;croissant:16,118,37,2,.75,206,.2,.2,.8,.16,384;bun:22,120,140,3.3,.7,0,0,0,.4,.1,480;muffin:14,120,60,1.6,.5,25,.4,.2,1.2,.1,380;cornbread:25,130,180,2,.6,50,0,.2,.7,.2,560;pancake:16,132,219,1.8,.6,54,.3,.4,.9,.2,440;waffle:19,159,255,2.3,.7,65,.4,.4,1,.25,510;french toast:17,134,100,1.7,.7,120,.3,.8,1,.4,480;cereal:60,250,150,20,8,400,20,6,1,4,500;granola:120,400,70,3.5,3,0,1,0,6,0,25;oatmeal:27,70,9,.9,1,0,0,0,.1,0,4;oats:138,360,52,4.3,3.6,0,0,0,.4,0,4;rice:12,35,10,1.2,.5,0,0,0,0,0,1;brown rice:39,86,3,.6,.7,0,0,0,.2,0,4;fried rice:15,90,18,1,.7,20,2,.1,.6,.2,390;biryani:20,160,25,1.2,1,15,3,.1,.7,.3,350;pasta:18,44,7,1.3,.5,0,0,0,.1,0,1;pasta sauce:16,330,20,.8,.2,25,6,0,1.4,0,420;mac and cheese:18,80,120,1,.8,70,0,.2,.3,.3,400;lasagna:19,180,110,1.2,1.4,50,3,.2,.6,.5,380;ramen:8,60,10,.8,.3,2,0,0,.3,.1,380;couscous:8,58,8,.4,.3,0,0,0,.1,0,5;couscous with meat and vegetables:20,220,28,1.2,1.4,120,8,0,.8,.5,220;quinoa:64,172,17,1.5,1.1,0,0,0,.6,0,7;buckwheat:51,88,7,.8,.6,0,0,0,.1,0,4;lentils:36,369,19,3.3,1.3,0,1.5,0,.1,0,2;chickpeas:48,291,49,2.9,1.5,1,1.3,0,.35,0,7;beans:60,370,40,2.2,1,0,1,0,.4,0,2;refried beans:40,320,37,1.6,.7,0,1,0,.2,0,370;hummus:71,228,38,2.4,1.8,1,0,0,1.7,0,400;falafel:82,585,54,3.4,1.5,1,1.6,0,2,0,294;baked beans:27,300,45,1.2,1.4,5,1,0,.2,0,380;potato:28,535,15,1.1,.4,1,9.6,0,0,0,10;mashed potato:19,300,24,.3,.3,40,6,.1,.3,.1,300;sweet potato:27,475,38,.7,.3,961,19.6,0,.7,0,36;french fries:35,579,18,.8,.5,0,4.7,0,1.7,0,210;hash brown:35,576,14,.55,.5,0,13,0,1,0,340;chips:70,1275,24,1.6,1.1,0,18,0,10,0,525;tortilla chips:89,200,140,1.6,1.4,0,0,0,4,0,420;popcorn:144,329,7,3.2,3.1,10,.2,0,.3,0,700;pretzel:30,200,25,4,1,0,0,0,.4,0,1240;cracker:25,130,80,5,.7,0,0,0,1.5,0,900;rice cake:131,290,11,1.5,3,2,0,0,1.2,0,260;egg:11,132,53,1.6,1.2,155,0,2.1,1.1,1,140;fried egg:13,152,62,1.9,1.4,219,0,2.2,1.3,1,207;scrambled eggs:11,132,66,1.3,1,160,0,1.8,1.2,.8,145;omelette:11,117,48,1.5,1.1,172,0,1.7,1.3,.8,155;egg white:11,163,7,.1,0,0,0,0,0,.1,163;chicken breast:29,256,15,1,1,9,0,.1,.3,.34,74;chicken thigh:24,240,12,1.1,2.4,20,0,.2,.3,.4,88;drumstick:23,240,12,1.1,2.9,19,0,.2,.2,.4,95;chicken wing:19,184,15,1.3,1.8,50,0,.2,.3,.3,82;fried chicken:24,230,20,1.4,1.6,25,0,.2,1,.3,550;chicken nugget:24,260,20,.9,.7,5,0,.1,1.6,.2,560;chicken curry:20,220,25,1.1,.9,20,4,.1,1,.2,350;rotisserie chicken:22,250,14,1,1.5,15,0,.1,.3,.35,350;turkey:30,250,14,1.1,2,5,0,.3,.1,1,70;beef:22,330,12,2.6,5.5,3,0,.1,.3,2.3,58;ground beef:20,305,20,2.5,6,4,0,.1,.3,2.7,75;meatball:20,280,40,2.2,3.8,10,2,.1,.5,1.6,500;lamb:23,310,17,1.9,4.5,0,0,.1,.1,2.6,72;burger:22,220,70,2.4,3,8,1,.1,.6,1.3,400;cheeseburger:23,215,125,2.3,3,45,1,.2,.6,1.3,560;hot dog:14,150,60,2,1.6,5,0,.4,.3,.8,700;big mac:20,180,115,2,2.2,30,.5,.1,.5,.9,460;whopper:19,190,50,2,2.2,20,2,.1,.8,.9,340;mcchicken:19,170,80,1.8,.7,5,.5,.1,1,.2,390;chicken sandwich:23,210,70,1.6,.9,10,1,.1,.8,.25,560;mcflurry:16,180,130,.4,.5,80,0,.2,.3,.4,100;sausage:17,280,15,1.3,2.4,10,.7,.8,.3,1.2,800;shawarma:22,220,40,1.6,1.6,15,3,.1,.7,.5,480;gyro:20,200,50,1.8,2.2,15,3,.1,.5,.9,420;kebab:22,290,25,2.2,3.8,8,2,.1,.4,1.8,400;fish:33,380,16,.5,.5,20,.5,2.5,.7,1.5,80;fried fish:26,320,25,1,.5,15,.5,1.5,1.5,1.1,480;salmon:30,384,15,.3,.4,69,3.7,13,3.5,2.8,60;tuna:27,237,11,1.5,.8,17,0,1.2,.3,2.6,250;tuna salad:19,178,17,1,.6,24,2.2,.9,1.5,1.2,400;smoked oyster:44,111,31,12.7,33,146,6,0,2,28.8,188;oyster:22,168,8,5.1,16.6,81,8,0,.9,16,106;sardine:39,397,382,2.9,1.3,32,0,4.8,2,8.9,400;mackerel:37,194,241,2,1,130,.9,7.3,1,6.9,480;shrimp:37,180,70,.3,1.5,20,0,0,1.5,1.3,300;sushi:15,100,12,.6,.5,25,2,1,.4,.6,330;tagine:20,260,25,1.5,1.8,80,6,.1,1,.7,300;tangia:21,300,20,2.2,4.5,3,1,.1,.6,2.2,350;pastilla:30,160,40,1.6,1,60,1,.4,3,.3,320;rfissa:25,180,30,2,1.2,20,1,.1,.7,.2,320;harira:15,180,20,1.2,.5,25,4,0,.3,.1,300;soup:8,110,12,.4,.2,50,2,0,.2,0,330;lentil soup:17,170,16,1.4,.5,60,2,0,.2,0,300;broth:2,40,4,.1,.1,0,0,0,0,.05,340;chili:20,220,25,1.6,1.4,20,4,0,.6,.5,400;stew:16,230,18,1.1,1.8,90,5,0,.4,.7,320;zaalouk:14,240,18,.4,.2,20,9,0,1.3,0,300;taktouka:12,210,12,.5,.2,45,40,0,1.8,0,300;samosa:20,190,25,1.6,.5,10,5,0,1.5,.1,420;briouat:30,180,35,1.8,1,20,1,.1,2.5,.2,350;spring roll:15,130,20,1.2,.4,30,3,0,1.4,.1,450;pizza:24,172,188,2.5,1.3,69,1.4,.1,.8,.4,600;sandwich:24,220,100,2,1.3,20,2,.1,.6,.4,560;grilled cheese:24,120,350,2,1.8,140,0,.3,.7,.6,850;quesadilla:24,170,300,2,1.9,90,2,.2,.6,.6,680;taco:24,190,90,1.5,2,30,2,.1,.6,.8,480;burrito:28,240,90,2,1.5,20,2,.1,.6,.5,480;burrito bowl:26,250,60,1.3,1.4,25,6,.1,.6,.4,380;salad:15,230,35,.8,.2,200,13,0,.4,0,20;caesar salad:14,200,80,1,.4,200,12,.1,1.5,.1,350;greek salad:13,200,80,.8,.5,120,14,.1,1.2,.25,350;pasta salad:15,90,18,1,.4,15,5,0,1.2,.05,350;coleslaw:9,130,30,.3,.15,20,20,0,1.2,.05,200;cheese:27,76,710,.15,3.6,330,0,.6,.7,1.1,650;cream cheese:9,132,97,.1,.5,308,0,.6,.9,.2,314;feta:19,62,493,.65,2.9,125,0,.4,.2,1.7,1140;cottage cheese:9,120,83,.1,.45,35,0,.1,.1,.5,320;laughing cow:20,150,500,.1,2,150,0,.3,.3,.8,1100;greek yogurt:11,141,110,.05,.55,2,0,0,0,.75,36;yogurt:12,155,121,.05,.6,27,.5,.1,.06,.37,46;flavored yogurt:13,180,140,.07,.7,10,.6,.1,0,.45,55;butter:2,24,24,0,.1,684,0,1.5,2.3,.17,640;olive oil:0,1,1,.56,0,0,0,0,14.4,0,0;ghee:0,5,4,0,0,840,0,1.5,2.8,0,0;mayo:1,20,8,.2,.15,16,0,.2,3.3,.1,635;ketchup:13,281,15,.35,.2,26,4,0,1.5,0,907;ranch:5,64,28,.3,.2,15,.6,.1,2.2,.1,900;gravy:3,60,8,.5,.3,1,0,0,.1,.1,480;jam:4,77,20,.5,.06,0,8.8,0,.1,0,32;honey:2,52,6,.4,.2,0,.5,0,0,0,4;sugar:0,2,1,.05,0,0,0,0,0,0,1;nutella:64,407,108,4.4,1.1,1,0,0,5,.3,41;peanut butter:168,560,49,1.7,2.5,0,0,0,9,0,420;almond butter:279,748,347,3.5,3.3,0,0,0,24.2,0,7;amlou:170,480,170,2.5,2,0,0,0,18,0,50;maple syrup:21,212,102,.1,1.5,0,0,0,0,0,12;walnut half:158,441,98,2.9,3.1,1,1.3,0,.7,0,2;walnut:158,441,98,2.9,3.1,1,1.3,0,.7,0,2;almond:270,733,269,3.7,3.1,0,0,0,25.6,0,1;cashew:292,660,37,6.7,5.8,0,.5,0,.9,0,12;pistachio:121,1025,105,3.9,2.2,26,5.6,0,2.9,0,1;peanut:176,634,58,2.3,2.8,0,0,0,7,0,6;nuts:220,630,100,3.3,3.5,1,1,0,8,0,100;seeds:350,650,90,6,6,1,1,0,15,0,10;raisins:32,749,50,1.9,.2,0,2.3,0,.1,0,11;dried apricot:32,1162,55,2.7,.4,180,1,0,4.3,0,10;date:43,656,39,1,.3,0,.4,0,0,0,2;medjool date:54,696,64,.9,.4,7,0,0,0,0,1;fig:17,232,35,.4,.15,7,2,0,.1,0,1;apple:5,107,6,.1,0,3,4.6,0,.2,0,1;banana:27,358,5,.3,.15,3,8.7,0,.1,0,1;orange:10,181,40,.1,.07,11,53,0,.2,0,0;clementine:10,177,30,.1,.06,34,49,0,.2,0,1;grapes:7,191,10,.4,.07,3,3.2,0,.2,0,2;strawberry:13,153,16,.4,.14,1,59,0,.3,0,1;blueberries:6,77,6,.3,.16,3,9.7,0,.6,0,1;raspberries:22,151,25,.7,.4,2,26,0,.9,0,1;berries:14,125,19,.5,.3,4,28,0,.7,0,1;cherry:11,222,13,.4,.07,3,7,0,.1,0,0;mango:10,168,11,.16,.1,54,36,0,.9,0,1;pineapple:12,109,13,.3,.1,3,48,0,0,0,1;watermelon:10,112,7,.24,.1,28,8,0,.05,0,1;melon:12,267,9,.2,.2,169,37,0,.05,0,16;pear:7,116,9,.2,.1,1,4.3,0,.1,0,1;peach:9,190,6,.25,.17,16,6.6,0,.7,0,0;plum:7,157,6,.17,.1,17,9.5,0,.3,0,0;kiwi:17,312,34,.3,.14,4,93,0,1.5,0,3;pomegranate:12,236,10,.3,.35,0,10,0,.6,0,3;avocado:29,485,12,.55,.64,7,10,0,2.1,0,7;fruit salad:11,170,14,.25,.1,15,30,0,.3,0,2;tomato:11,237,10,.27,.17,42,14,0,.54,0,5;cucumber:13,147,16,.28,.2,5,2.8,0,0,0,2;carrot:12,320,33,.3,.24,835,5.9,0,.7,0,69;broccoli:21,293,40,.67,.45,77,65,0,1.45,0,41;vegetables:18,230,30,.7,.35,200,20,0,.7,0,40;corn:26,218,3,.45,.6,13,5.5,0,.1,0,1;olive:7,25,70,2,.15,20,.5,0,2.7,0,1556;pickle:7,117,57,.26,.1,9,2.3,0,.1,0,800;onion:10,146,23,.2,.17,0,7.4,0,0,0,4;mushrooms:10,330,4,.6,.6,0,2,.2,0,.04,5;spinach:87,466,136,3.6,.76,524,9.8,0,2.1,0,79;cookie:20,120,30,2.5,.5,60,0,.1,1.5,.05,350;chocolate chip cookie:33,140,25,3,.6,40,0,.1,1.6,.05,330;oreo:45,230,20,10,1,0,0,0,1.8,0,470;brownie:35,160,30,2.3,.7,20,0,.1,1,.1,290;cake:14,110,60,1.7,.4,60,0,.3,1.2,.2,330;cheesecake:11,90,51,.6,.5,180,.4,.4,.6,.2,320;cupcake:12,100,50,1.4,.4,40,0,.2,1.2,.1,300;donut:18,110,50,2.5,.5,15,.1,.1,2,.1,350;pie:8,80,12,.8,.2,10,2,0,1,0,250;chebakia:70,220,120,3.5,1.6,20,0,.1,4,.05,60;baklava:45,170,45,2,1,90,.5,.1,2,.05,290;kaab el ghzal:100,280,100,2.3,1.3,20,0,0,9,0,40;ghriba:50,180,60,2,1,60,0,.2,5,.1,150;sellou:130,350,160,4,2,30,0,.1,9,0,30;knafeh:18,90,190,1.2,1,110,0,.2,.6,.4,250;ice cream:14,199,128,.1,.7,118,.6,.2,.3,.4,80;frozen yogurt:14,156,100,.5,.4,45,.7,.1,.1,.2,63;chocolate:63,372,189,2.4,2.3,59,0,0,.5,.75,79;dark chocolate:200,650,65,10,3,2,0,0,.6,.2,20;chocolate bar:60,300,110,1.5,1.5,30,.5,.1,1.5,.4,180;candy:2,5,3,.3,0,0,0,0,0,0,40;chocolate chips:115,365,32,3.1,1.6,0,0,0,.3,0,11;granola bar:95,330,60,2.8,2,0,.8,0,3,0,290;protein bar:100,400,300,3,2.5,50,2,.5,3,.8,330;whey:90,500,450,1.2,1.5,5,0,0,0,2,140;protein shake:15,150,120,.3,.5,50,1,.8,.8,.4,100;coffee:3,49,2,0,0,0,0,0,0,0,2;espresso:80,115,2,.1,.05,0,.2,0,0,0,14;latte:14,155,105,0,.4,42,0,.9,.1,.4,45;cappuccino:12,125,75,0,.3,30,0,.7,.1,.3,40;mocha:18,150,90,.3,.4,36,0,.8,.1,.35,50;iced coffee:7,90,40,.05,.15,18,0,.3,.1,.15,25;tea:3,37,0,0,0,0,0,0,0,0,3;mint tea:3,25,3,.1,0,1,.2,0,0,0,3;chai:8,80,50,.05,.2,20,0,.4,0,.2,25;hot chocolate:23,197,114,.4,.6,45,.2,1,.1,.45,44;milk:10,140,117,0,.4,46,0,1.2,.07,.45,43;skim milk:11,156,125,0,.42,61,0,1.2,0,.5,42;almond milk:6,30,170,.2,.06,55,0,1,3,0,70;oat milk:5,120,140,.2,.1,80,0,1.5,.3,.5,42;cream:10,130,100,.05,.4,120,.8,.2,.4,.2,40;juice:10,160,10,.1,.05,6,30,0,.1,0,2;smoothie:14,190,30,.3,.15,15,20,.1,.3,.05,15;soda:0,3,2,.05,0,0,0,0,0,0,4;diet soda:0,3,2,0,0,0,0,0,0,0,5;lemonade:2,15,3,.05,0,0,5,0,0,0,4;sports drink:0,15,1,0,0,0,0,0,0,0,40;energy drink:3,10,8,0,0,0,15,0,0,1.5,80;avocado juice:16,260,70,.25,.4,27,4,.6,.8,.25,25;lben:11,151,116,.05,.42,12,.6,.1,.05,.25,90;arugula:47,369,160,1.5,.47,119,15,0,.4,0,27;shallot:21,334,37,1.2,.4,0,8,0,0,0,12;garlic:25,401,181,1.7,1.2,0,31,0,.1,0,17;sauerkraut:13,170,30,1.5,.2,1,15,0,.1,0,733;kimchi:14,151,33,2.5,.2,5,3,0,.1,0,640;balsamic vinegar:12,112,27,.7,.1,0,0,0,0,0,23;zucchini:19,264,18,.4,.33,56,13,0,.1,0,8;kale:33,348,254,1.6,.4,241,93,0,.7,0,53;bell pepper:12,211,7,.4,.25,157,128,0,1.6,0,4;asparagus:14,224,23,.9,.6,50,7.7,0,1.5,0,2;eggplant:11,123,6,.25,.12,2,1.3,0,.4,0,2;cauliflower:15,299,22,.4,.3,0,48,0,.1,0,30;cabbage:12,170,40,.5,.2,5,37,0,.15,0,18;green beans:18,146,44,.65,.25,32,10,0,.5,0,6;edamame:64,436,63,2.3,1.4,15,6,0,.7,0,6;tofu:58,237,350,2.7,1.6,0,.2,0,0,0,14;black seed:250,700,600,15,5,0,0,0,0,0,50;chia seeds:335,407,631,7.7,4.6,0,1.6,0,.5,0,16;flax seeds:392,813,255,5.7,4.3,0,.6,0,.3,0,30;pumpkin seeds:592,809,46,8.8,7.8,1,2,0,2.2,0,7;sunflower seeds:325,645,78,5.3,5,3,1.4,0,35,0,9;liver:21,352,6,6.5,5.3,9442,1.9,1.2,.5,83,79;collagen:0,0,0,0,0,0,0,0,0,0,550;salt:0,0,0,0,0,0,0,0,0,0,40000'.split(';').map(x=>{const[a,b]=x.split(':');return[a,b.split(',').map(Number)]}));
// Saturated fat, g per 100 g. It is the 12th number after the vitamins and minerals.
const SAT=Object.fromEntries('cooked spinach:.05;pecan half:6.2;bread:.7;khobz:.4;pita:.1;naan:1.8;msemen:5;baghrir:.3;harcha:5.5;tortilla:2.5;corn tortilla:.4;bagel:.3;croissant:11.7;bun:1;muffin:3;cornbread:3;pancake:2.1;waffle:2.9;french toast:2.9;cereal:.8;granola:3;oatmeal:.2;oats:1.2;rice:.1;brown rice:.2;fried rice:.9;biryani:1.5;pasta:.2;pasta sauce:.2;mac and cheese:3;lasagna:3;ramen:1.4;couscous:0;couscous with meat and vegetables:1.4;quinoa:.2;buckwheat:.1;lentils:.05;chickpeas:.3;beans:.1;refried beans:.4;hummus:2;falafel:2.4;baked beans:.1;potato:0;mashed potato:1.8;sweet potato:0;french fries:2.3;hash brown:1.9;chips:3.5;tortilla chips:3;popcorn:1;pretzel:.6;cracker:2.5;rice cake:.6;egg:3.1;fried egg:4.3;scrambled eggs:3.3;omelette:3.3;egg white:0;chicken breast:1;chicken thigh:3;drumstick:2.1;chicken wing:4.6;fried chicken:4;chicken nugget:4;chicken curry:3;rotisserie chicken:2.8;turkey:.9;beef:5;ground beef:6.2;meatball:5.3;lamb:8;burger:5;cheeseburger:6.5;hot dog:6;big mac:5;whopper:4.5;mcchicken:2.3;chicken sandwich:1.8;mcflurry:3.7;sausage:9.3;shawarma:2.5;gyro:4.5;kebab:4.2;fish:.5;fried fish:2.6;salmon:2.4;tuna:.2;tuna salad:1.5;smoked oyster:2.9;oyster:.5;sardine:1.5;mackerel:3.5;shrimp:.1;sushi:.4;tagine:1.8;tangia:5.5;pastilla:3.5;rfissa:2;harira:.4;soup:.4;lentil soup:.2;broth:.1;chili:2;stew:1.8;zaalouk:.8;taktouka:.6;samosa:4;briouat:4;spring roll:2.5;pizza:4.5;sandwich:3;grilled cheese:8.5;quesadilla:7;taco:4.3;burrito:2.4;burrito bowl:1.7;salad:.1;caesar salad:2.4;greek salad:2.5;pasta salad:1;coleslaw:1.6;cheese:18;cream cheese:20;feta:13.3;cottage cheese:1.2;laughing cow:11;greek yogurt:1;yogurt:2.1;flavored yogurt:1.3;butter:51;olive oil:13.8;ghee:62;mayo:11.7;ketchup:0;ranch:7;gravy:1.5;jam:0;honey:0;sugar:0;nutella:10.6;peanut butter:10;almond butter:4.2;amlou:6;maple syrup:0;walnut half:6.1;walnut:6.1;almond:3.8;cashew:7.8;pistachio:5.6;peanut:6.8;nuts:6.5;seeds:4.5;raisins:.1;dried apricot:0;date:0;medjool date:0;fig:.1;apple:0;banana:.1;orange:0;clementine:0;grapes:.1;strawberry:0;blueberries:0;raspberries:0;berries:0;cherry:0;mango:.1;pineapple:0;watermelon:0;melon:.1;pear:0;peach:0;plum:0;kiwi:0;pomegranate:.1;avocado:2.1;fruit salad:0;tomato:0;cucumber:0;carrot:0;broccoli:.1;vegetables:.1;corn:.2;olive:2;pickle:.1;onion:0;mushrooms:0;spinach:.1;cookie:9;chocolate chip cookie:11;oreo:6;brownie:7;cake:5;cheesecake:10;cupcake:5;donut:10;pie:4;chebakia:5;baklava:11;kaab el ghzal:4;ghriba:7;sellou:6;knafeh:10;ice cream:6.8;frozen yogurt:2;chocolate:18.5;dark chocolate:24.5;chocolate bar:13;candy:0;chocolate chips:18;granola bar:3.5;protein bar:3.5;whey:2.5;protein shake:.5;latte:1.3;cappuccino:1.2;mocha:1.8;iced coffee:1.2;espresso:.1;mint tea:0;chai:1.1;hot chocolate:1.4;milk:1.9;skim milk:.4;almond milk:.1;oat milk:.2;cream:10.2;juice:0;smoothie:.3;soda:0;lemonade:0;sports drink:0;energy drink:0;avocado juice:1.5;lben:.7;arugula:.1;shallot:0;garlic:.1;sauerkraut:0;kimchi:.1;balsamic vinegar:0;zucchini:.1;kale:.2;bell pepper:0;asparagus:0;eggplant:0;cauliflower:.1;cabbage:0;green beans:0;edamame:.6;tofu:1.3;black seed:5;chia seeds:3.3;flax seeds:3.7;pumpkin seeds:8.7;sunflower seeds:4.5;liver:1.3;collagen:0'.split(';').map(x=>{const[a,b]=x.split(':');return[a,+b]}));
// Fiber, g per 100 g, the 13th number. Foods not listed have none.
const FIB=Object.fromEntries('cooked spinach:2.4;pecan half:9.6;bread:2.7;khobz:2.7;pita:2.2;naan:2.2;msemen:2;baghrir:1.8;harcha:3;tortilla:3.5;corn tortilla:6.3;bagel:2.3;croissant:2.6;bun:2.3;muffin:1.5;cornbread:2;pancake:1;waffle:1.7;french toast:1.3;cereal:7;granola:7;oatmeal:1.7;oats:10.6;rice:.4;brown rice:1.8;fried rice:1;biryani:1;pasta:1.8;pasta sauce:1.8;mac and cheese:1.3;lasagna:1.5;ramen:1;couscous:1.4;couscous with meat and vegetables:2;quinoa:2.8;buckwheat:2.7;lentils:7.9;chickpeas:7.6;beans:7.5;refried beans:5;hummus:6;falafel:5;baked beans:5;potato:2.2;mashed potato:1.5;sweet potato:3.3;french fries:3.8;hash brown:3.2;chips:4.4;tortilla chips:5;popcorn:12;pretzel:3;cracker:3;rice cake:4;meatball:.5;burger:1.2;cheeseburger:1.2;hot dog:.8;big mac:1.4;whopper:1;mcchicken:1.2;chicken sandwich:1.2;fried chicken:.3;chicken nugget:.9;chicken curry:1;shawarma:1.5;gyro:1.5;fried fish:.5;sushi:.9;tagine:1.5;pastilla:1.5;rfissa:2.5;harira:2;soup:1;lentil soup:3.5;chili:4;stew:1.2;zaalouk:3;taktouka:1.8;samosa:2.5;briouat:2;spring roll:2;pizza:2.3;sandwich:1.6;grilled cheese:1.5;quesadilla:2;taco:3;burrito:3.5;burrito bowl:3;salad:1.8;caesar salad:1.6;greek salad:1.5;pasta salad:1.6;coleslaw:1.5;cream cheese:0;nutella:4;peanut butter:6;almond butter:10;amlou:7;jam:1;ketchup:.3;walnut half:6.7;walnut:6.7;almond:12.5;cashew:3.3;pistachio:10.6;peanut:8.5;nuts:7.5;seeds:8;raisins:4;dried apricot:7.3;date:8;medjool date:6.7;fig:2.9;apple:2.4;banana:2.6;orange:2.4;clementine:1.7;grapes:.9;strawberry:2;blueberries:2.4;raspberries:6.5;berries:3.5;cherry:2.1;mango:1.6;pineapple:1.4;watermelon:.4;melon:.9;pear:3.1;peach:1.5;plum:1.4;kiwi:3;pomegranate:4;avocado:6.7;fruit salad:1.7;tomato:1.2;cucumber:.5;carrot:2.8;broccoli:3;vegetables:3;corn:2.4;olive:3;pickle:1;onion:1.7;mushrooms:1.5;spinach:2.2;cookie:2;chocolate chip cookie:2.2;oreo:3;brownie:2;cake:1;cheesecake:.5;cupcake:1;donut:1.5;pie:1.5;chebakia:3;baklava:3;kaab el ghzal:4;ghriba:3;sellou:7;knafeh:1;ice cream:.7;chocolate:3.4;dark chocolate:10.9;chocolate bar:2.5;chocolate chips:6;granola bar:5;protein bar:8;mocha:.3;hot chocolate:.8;almond milk:.2;oat milk:.8;juice:.2;smoothie:1.2;avocado juice:2;arugula:1.6;shallot:3.2;garlic:2.1;sauerkraut:2.5;kimchi:1.6;zucchini:1;kale:4;bell pepper:2;asparagus:2;eggplant:2.7;cauliflower:2;cabbage:2.2;green beans:3.2;edamame:5.2;tofu:1.2;black seed:8;chia seeds:34.4;flax seeds:27.3;pumpkin seeds:6;sunflower seeds:8.6'.split(';').map(x=>{const[a,b]=x.split(':');return[a,+b]}));
// Vitamin B6 (mg), selenium (µg), niacin (mg) and folate (µg DFE) per 100 g, the 14th to 17th numbers. Typical values.
const BSN=Object.fromEntries('cooked spinach:.24,1.5,.5,146;pecan half:.21,3.8,1.2,22;bread:.11,25,4.5,90;khobz:.1,25,3.5,40;pita:.03,27,4.6,107;naan:.06,25,4.5,90;msemen:.04,22,2.5,40;baghrir:.08,25,2,25;harcha:.08,25,2,25;tortilla:.05,20,3.5,90;corn tortilla:.22,6,1.5,5;bagel:.06,29,4.5,110;croissant:.06,23,2.2,88;bun:.07,28,4.4,110;muffin:.04,15,1.5,50;cornbread:.1,12,2,60;pancake:.05,14,1.6,38;waffle:.06,16,2.1,46;french toast:.07,20,1.6,43;cereal:1.7,12,17,330;granola:.3,25,1.5,60;oatmeal:.01,5,.2,6;oats:.12,29,1.1,32;rice:.09,7.5,1.5,30;brown rice:.12,6,2.6,9;fried rice:.1,9,1.5,25;biryani:.15,10,2.5,20;pasta:.05,26,1.7,60;pasta sauce:.17,.7,3,13;mac and cheese:.05,15,1.3,45;lasagna:.15,13,2,30;ramen:.03,9,1.2,30;couscous:.05,27,1,15;couscous with meat and vegetables:.12,15,1.7,18;quinoa:.12,2.8,.4,42;buckwheat:.08,2.2,.9,14;lentils:.18,2.8,1.1,181;chickpeas:.14,3.7,.5,172;beans:.1,1.5,.5,130;refried beans:.1,5,.4,60;hummus:.2,2.6,.6,83;falafel:.13,1,1,93;baked beans:.1,4,.4,25;potato:.31,.4,1.4,28;mashed potato:.24,1,1.1,9;sweet potato:.29,.2,1.5,6;french fries:.3,.5,2.8,20;hash brown:.25,.3,2,10;chips:.66,8,4,30;tortilla chips:.2,6,1.3,20;popcorn:.16,10,2.3,31;pretzel:.1,10,5,150;cracker:.06,12,5.5,110;rice cake:.15,24,7.8,21;egg:.12,31,.06,44;fried egg:.18,33,.08,51;scrambled eggs:.13,24,.08,36;omelette:.14,26,.06,39;egg white:.005,20,.1,4;chicken breast:.6,27.6,13.7,4;chicken thigh:.31,20,6,7;drumstick:.33,20,5.6,8;chicken wing:.42,24,6.5,3;fried chicken:.35,22,9,10;chicken nugget:.2,15,6,15;chicken curry:.3,14,5.5,8;rotisserie chicken:.4,25,8,5;turkey:.8,30,11.7,9;beef:.4,27,5,8;ground beef:.35,21,5,9;meatball:.25,18,4,12;lamb:.13,26,6.6,18;burger:.2,18,4.5,35;cheeseburger:.18,18,4.2,35;hot dog:.12,17,3,30;big mac:.15,17,3.4,35;whopper:.18,16,3.3,30;mcchicken:.2,15,5,40;chicken sandwich:.3,20,7,30;mcflurry:.05,3,.2,5;sausage:.2,18,4.5,3;shawarma:.25,16,4.5,20;gyro:.2,15,3.5,20;kebab:.3,22,5,12;fish:.3,45,3.5,12;fried fish:.15,28,3,20;salmon:.65,41,8,34;tuna:.35,75,12,3;tuna salad:.1,41,6.7,8;smoked oyster:.1,60,3.5,10;oyster:.06,39,2,10;sardine:.17,53,5.2,10;mackerel:.21,38,6.2,5;shrimp:.24,50,2.7,24;sushi:.1,12,1.3,8;tagine:.25,10,3,12;tangia:.25,22,4.8,10;pastilla:.2,15,4,25;rfissa:.18,15,3,60;harira:.07,3,.7,25;soup:.04,2,.6,8;lentil soup:.09,1.5,.7,45;broth:.01,.5,.8,2;chili:.14,6,1.6,25;stew:.2,8,2.2,12;zaalouk:.11,.5,.9,15;taktouka:.2,.4,.9,22;samosa:.15,8,1.5,25;briouat:.1,10,1.8,20;spring roll:.08,9,1.5,30;pizza:.08,22,3.8,90;sandwich:.15,18,3.5,45;grilled cheese:.07,22,2.3,60;quesadilla:.08,18,2.2,50;taco:.13,14,2,25;burrito:.14,13,2.2,50;burrito bowl:.18,9,2.5,30;salad:.09,.5,.5,50;caesar salad:.1,4,.7,60;greek salad:.1,3,.5,35;pasta salad:.06,12,1.2,35;coleslaw:.11,1,.2,30;cheese:.07,15,.1,20;cream cheese:.04,2.4,.1,11;feta:.42,15,1,32;cottage cheese:.05,10,.1,12;laughing cow:.04,10,.1,10;greek yogurt:.06,9.7,.2,7;yogurt:.03,2.2,.08,7;flavored yogurt:.04,4,.1,10;butter:.003,1,.04,3;olive oil:0,0,0,0;ghee:0,0,0,0;mayo:.01,2.3,0,5;ketchup:.16,.7,1.4,9;ranch:.04,2,.1,5;gravy:.02,1,.6,2;jam:.02,2,.04,11;honey:.02,.8,.1,2;sugar:0,0,0,0;nutella:.08,4,.5,14;peanut butter:.44,4,13,87;almond butter:.1,2.4,3.2,53;amlou:.1,3,2,35;maple syrup:0,.6,.1,0;walnut half:.54,4.9,1.1,98;walnut:.54,4.9,1.1,98;almond:.14,4.1,3.6,44;cashew:.42,20,1.1,25;pistachio:1.7,7,1.3,51;peanut:.35,7,12,145;nuts:.4,10,5,65;seeds:.6,40,6,140;raisins:.17,.6,.8,5;dried apricot:.14,2.2,2.6,10;date:.17,3,1.3,19;medjool date:.25,3,1.6,15;fig:.11,.2,.4,6;apple:.04,0,.09,3;banana:.37,1,.67,20;orange:.06,.5,.28,30;clementine:.08,.1,.6,24;grapes:.09,.1,.2,2;strawberry:.05,.4,.4,24;blueberries:.05,.1,.4,6;raspberries:.06,.2,.6,21;berries:.05,.2,.5,15;cherry:.05,0,.15,4;mango:.12,.6,.7,43;pineapple:.11,.1,.5,18;watermelon:.05,.4,.2,3;melon:.07,.4,.7,21;pear:.03,.1,.16,7;peach:.03,.1,.8,4;plum:.03,0,.4,5;kiwi:.06,.2,.34,25;pomegranate:.08,.5,.3,38;avocado:.26,.4,1.7,81;fruit salad:.1,.4,.5,15;tomato:.08,0,.6,15;cucumber:.04,.3,.1,7;carrot:.14,.1,1,19;broccoli:.2,1.6,.55,108;vegetables:.15,.8,.9,45;corn:.14,.2,1.7,23;olive:.01,.9,.04,0;pickle:.04,0,.1,8;onion:.12,.5,.1,19;mushrooms:.1,9.3,3.6,17;spinach:.2,1,.7,194;cookie:.06,8,2.5,40;chocolate chip cookie:.05,8,2.5,45;oreo:.03,5,2.5,45;brownie:.04,6,1.3,25;cake:.03,11,1.4,40;cheesecake:.05,6,.3,15;cupcake:.03,8,1.3,30;donut:.04,10,2,60;pie:.04,6,1.3,30;chebakia:.1,10,1.5,25;baklava:.1,8,1.3,20;kaab el ghzal:.08,6,1.6,20;ghriba:.06,9,1.3,20;sellou:.15,12,2.5,45;knafeh:.04,8,.7,12;ice cream:.05,2,.1,5;frozen yogurt:.08,2,.3,6;chocolate:.04,4.5,.4,12;dark chocolate:.04,6.8,1,12;chocolate bar:.04,3,1,15;candy:0,0,0,0;chocolate chips:.04,4,.4,10;granola bar:.1,16,1.6,25;protein bar:.3,15,3,40;whey:.2,30,.3,20;protein shake:.04,6,.1,5;latte:.04,3,.3,5;cappuccino:.03,2.5,.3,4;mocha:.04,2.5,.3,4;iced coffee:.01,1,.4,2;espresso:0,0,5.2,1;mint tea:0,0,0,2;chai:.02,1.5,.1,4;hot chocolate:.04,2.7,.13,5;milk:.04,3.7,.1,5;skim milk:.04,3.1,.1,5;almond milk:0,.1,.07,1;oat milk:.02,2,.2,4;cream:.03,3,.06,4;juice:.06,.1,.3,20;smoothie:.15,1,.4,15;soda:0,0,0,0;lemonade:.01,.1,.04,2;sports drink:0,0,0,0;energy drink:2,0,8,0;avocado juice:.12,1.5,.7,30;lben:.03,2,.06,5;arugula:.07,.3,.3,97;shallot:.35,1.2,.2,34;garlic:1.2,14,.7,3;sauerkraut:.13,.6,.14,24;kimchi:.2,.5,1.1,52;balsamic vinegar:0,0,0,0;zucchini:.16,.2,.45,24;kale:.15,.9,1.2,62;bell pepper:.29,.1,.98,46;asparagus:.08,6,1.1,149;eggplant:.09,.1,.6,14;cauliflower:.17,.6,.4,44;cabbage:.12,.3,.23,43;green beans:.06,.2,.6,33;edamame:.1,.8,.9,311;tofu:.09,17,.4,29;black seed:.8,5,5,60;chia seeds:.1,55,8.8,49;flax seeds:.47,25,3.1,87;pumpkin seeds:.1,9.4,4.4,57;sunflower seeds:1,60,7.5,232;liver:1,36,17,253;collagen:0,0,0,0'.split(';').map(x=>{const[a,b]=x.split(':');return[a,b.split(',').map(Number)]}));
const FOODS=`
salt,sea salt,table salt,kosher salt|0|1.2|230.4|.6
arugula,rocket|25|20|20
shallot|72|40
garlic,garlic clove|149|3|136
sauerkraut|19|70|142
kimchi|15|75|150
balsamic vinegar|88|16|255
zucchini,courgette|17|120|124
kale|35|60|67
bell pepper,red pepper,green pepper|28|120|149
asparagus|21|120|134
eggplant,aubergine|28|120|99
cauliflower|25|120|107
cabbage|25|90|89
green beans|33|100|125
edamame|121|80|155
tofu|144|100|250
black seed,black seeds,nigella,kalonji|480|2.5|120
chia seeds,chia|486|12|170
flax seeds,flaxseed,flax|534|10|168
pumpkin seeds|559|28|129
sunflower seeds|584|28|140
liver,beef liver|135|100
collagen,collagen peptides|360|10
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
smoked oyster,smoked oysters,canned oysters|224|85|200
oyster,oysters|81|15|248
sushi,sushi roll|150|30||||200
tagine,tajine|140|350|240
tangia|230|250
pastilla,bastilla|250|200
rfissa|180|400
harira|75|300|245
soup,vegetable soup,chicken soup|45|300|240
lentil soup|65|300|245
broth,chicken broth,beef broth,bone broth|10|240|240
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
cooked spinach,steamed spinach,sauteed spinach|23|180|180
pecan half,pecan halves,pecan,pecans|691|1.5|99
walnut,walnuts|654|4|100
almond,almonds|579|1.2|143
cashew,cashews|553|1.6|137
pistachio,pistachios|560|0.7|123
peanut,peanuts|585|1|146
nuts,mixed nuts,trail mix|580|30|140
seeds|550|15|140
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
vegetables,veggies|35|120|120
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
`.trim().split('\n').flatMap(l=>{const c=l.split('|');const pcf=MACROS[c[0].split(',')[0]]||[0,0,0];const mic=[...(MICROS[c[0].split(',')[0]]||Array(11).fill(0)),SAT[c[0].split(',')[0]]||0,FIB[c[0].split(',')[0]]||0,...(BSN[c[0].split(',')[0]]||[0,0,0,0])];return c[0].split(',').map(n=>({n,pcf,mic,k:+c[1],g:+c[2],cup:+c[3]||0,w:+c[4]||0,all:+(c[5]||c[6]||c[7])||0}))}).sort((a,b)=>b.n.length-a.n.length);
{
const NUM={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozen:12,couple:2,few:3,some:1,half:.5,quarter:.25,third:1/3,several:4};
const FR={'½':'.5','¼':'.25','¾':'.75','⅓':'.333','⅔':'.667'};
const DRINK=/coffee|tea|latte|mocha|cappuccino|milk|juice|soda|coke|cola|pepsi|sprite|fanta|lemonade|water|drink|gatorade|smoothie|shake|chai|chocolate$|lben|kefir|buttermilk/;
const sing=w=>w.replace(/(ies|ie)$/,'y').replace(/(ch|sh|ss|x|o)es$/,'$1').replace(/([^s])s$/,'$1');
const norm=t=>' '+t.split(' ').map(sing).join(' ')+' ';
for(const f of FOODS)f.m=norm(f.n);
FOODS.sort((a,b)=>b.m.length-a.m.length);
const U=[[/\bpinch(es)?\b/,.3],[/\b(kilograms?|kilos?|kgs?)\b/,1000],[/\b(grams?|gr|g)\b/,1],[/\b(milliliters?|ml)\b/,1],[/\b(liters?|litres?|l)\b/,1000],[/\b(ounces?|oz)\b/,28.35],[/\b(pounds?|lbs?)\b/,454],[/\b(tablespoons?|tbsps?|tbs|spoons?|spoonfuls?)\b/,'T'],[/\b(teaspoons?|tsps?)\b/,'t'],[/\bcups?\b/,'c'],[/\bbowls?\b/,'b'],[/\b(plates?|plateful)\b/,'p'],[/\bhandfuls?\b/,'h'],[/\b(glass|glasses|mugs?)\b/,'m'],[/\bbottles?\b/,'o'],[/\bcans?\b/,'n'],[/\b(whole|entire)\b/,'w'],[/\b(slices?|pieces?|servings?|portions?|scoops?|squares?|bars?|bags?|fillets?|packs?|packets?)\b/,'e']];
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
  const x=g*(q??1)*(u&&typeof u[1]==='number'?1:z)/100,c=f.k*x;
  return{t:label,c:c<3?0:Math.max(5,Math.round(c/5)*5),m:f.pcf.map(v=>Math.round(v*x*10)/10),raw:c,n:f.mic.map(v=>v*x),wt:x*100,vol:f.cup}}
window.estimate=text=>{
  let t=' '+String(text).toLowerCase()+' ';
  t=t.replace(/(\d)\s*([½¼¾⅓⅔])/g,(_,a,b)=>a+FR[b].slice(0)).replace(/[½¼¾⅓⅔]/g,x=>'0'+FR[x]).replace(/(\d),(\d{3})\b/g,'$1$2').replace(/(\d)(g|gr|kg|ml|oz|lb|lbs|cal|kcal|tbsp|tsp)\b/g,'$1 $2').replace(/[’'"!?()]/g,'').replace(/\b(\w+) and a half\b/g,'$1 half').replace(/half and half/g,'creamer').replace(/mac(aroni)? (and|n|&) cheese/g,'mac~and~cheese').replace(/\ba lot\b/g,'large').replace(/half (a )?dozen/g,'6').replace(/\bhalf (of )?(a|an|the)\b/g,'half').replace(/\.(?=\s)/g,',');
  const out=[];
  for(const p of t.split(/[,;\n]| and | plus | & |\+/)){const b=p.split(/ with | topped with /);b.forEach((x,i)=>{const r=one(x.replace(/~/g,' ').replace(/\bwithout .*/,''),i>0);if(r&&r.t)out.push(r)})}
  return out};
// Protein, net carbs, fat and the vitamins and minerals of a written food, scaled to its known calories. null when no food is recognized.
const seen={};
window.nutrients=(text,cal,lean)=>{
  const key=text+'|'+cal+'|'+!!lean;if(key in seen)return seen[key];
  let t=String(text).toLowerCase().replace(/,? or .*/,'').replace(/ in /g,' and ').replace(/[–—]\d+/g,'');
  t=t.split(',').map(p=>p.replace(/^(.*?)\((\d+ ?g)\)(.*)$/,(_,a,g,b)=>g+' '+(a+b).replace(/[\d½¼¾⅓⅔.]+|\bcups?\b/g,' '))).join(',');
  if(lean)t=t.replace(/\b(greek )?yogurt/g,'greek yogurt');
  const g=estimate(t).filter(x=>x.n),raw=g.reduce((a,x)=>a+x.raw,0);if(!g.length)return seen[key]=null;
  const k=cal>0&&raw>0?cal/raw:1,add=f=>g.reduce((a,x)=>x[f].map((v,i)=>v*k+(a[i]||0)),[]);
  return seen[key]={m:add('m'),n:add('n')}};
}
