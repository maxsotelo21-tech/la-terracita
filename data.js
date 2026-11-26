/* La Terracita — contenido del menú.
   Restaurante: MENUES_TERRACITA_AGO_2026_ESP/ENG.pdf · Cafetería: MENU_PARA_LLEVAR_NOV26.pdf
   (la cafetería no tenía versión en inglés; la traducción EN es nuestra).
   Para cambiar un precio, edita "p". Precios con dos tamaños: [chico, grande]. */
const L = (es, en) => ({ es, en: en ?? es });
const SZ = [L('Ch.', 'S.'), L('G.', 'L.')];

window.MENU = {
  i18n: {
    tagline: L('Cocina Exquisita', 'Cocina Exquisita'),
    scroll: L('Ver menú', 'See menu'),
    credits: L(
      'Fotos y videos ilustrativos de <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> y <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>. La presentación real puede variar.',
      'Illustrative photos and videos from <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> and <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>. Actual presentation may vary.'
    ),
  },
  menus: [
    /* ============================== RESTAURANTE ============================== */
    {
      id: 'restaurante',
      label: L('Restaurante', 'Restaurant'),
      featured: [
        { n: L('Hot cakes naturales', 'Natural hotcakes'), p: 100, video: 'media/v-hotcakes.mp4', poster: 'media/v-hotcakes.jpg',
          d: L('Coulis de frutos rojos y fresa fresca.', 'Red berry coulis and fresh strawberries.') },
        { n: L('Benedictinos', 'Eggs Benedict'), p: 180, img: 'img/benedictinos.jpg',
          d: L('Base de muffin inglés, espinaca baby, lomo de cerdo ahumado y dos huevos pochados bañados en salsa holandesa con trozos de tocino.', 'English muffin base, smoked pork loin, baby spinach, and two poached eggs topped with hollandaise sauce with bacon bits.') },
        { n: L('Licuado de fresa', 'Strawberry smoothie'), p: 68, video: 'media/v-strawberry.mp4', poster: 'media/v-strawberry.jpg',
          d: L('Chico $68 · Grande $80', 'Small $68 · Large $80') },
        { n: L('Tostada de aguacate', 'Avocado toast'), p: 135, img: 'img/tostada-aguacate.jpg',
          d: L('Pan hogaza de semillas, base de guacamole, tocino, huevo estrellado o revuelto, tomate cherry asado, coronado con láminas de aguacate, acompañado de ensalada fresca.', 'Seed bread, guacamole base, bacon, fried or scrambled egg, roasted cherry tomato, topped with avocado slices, served with fresh salad.') },
        { n: L('Jugos clásicos', 'Classic juices'), p: 85, video: 'media/v-juice.mp4', poster: 'media/v-juice.jpg',
          d: L('Naranja, toronja o zanahoria. Chico $85 · Grande $95', 'Orange, grapefruit or carrot. Small $85 · Large $95') },
        { n: L('Tacos de arrachera', 'Arrachera tacos'), p: 165, img: 'img/tacos-arrachera.jpg',
          d: L('Tortilla hecha a mano en costra de queso, 120g de arrachera, cebolla y cilantro. Acompañado de guacamole.', 'Handmade tortilla with a cheese crust, 120g of skirt steak, onion, cilantro, and topped with guacamole.') },
        { n: L('Hot cake de nutella', 'Nutella hotcakes'), p: 130, img: 'img/hotcake-nutella.jpg',
          d: L('Hot cakes bañados en nutella y frutos rojos.', 'Hotcakes drizzled with Nutella and red berries.') },
      ],
      sections: [
        {
          id: 'para-iniciar', title: L('Para iniciar', 'To start'), script: 1,
          items: [
            { n: L('Pan francés', 'French toast'), p: 140, img: 'img/pan-frances.jpg',
              d: L('Pan brioche, compota de manzana con nuez, fresas, miel de abeja y canela espolvoreada.', 'Brioche bread, apple compote with walnuts, strawberries, honey and sprinkled cinnamon.') },
            { n: L('Pan francés de coco', 'Coconut french toast'), p: 160, star: 1,
              d: L('Pan brioche rebozado en azúcar-canela, crema de coco y frutos rojos.', 'Brioche bread coated in sugar-cinnamon, coconut cream and red fruits.') },
            { n: L('Hot cake naturales', 'Natural hotcakes'), p: 100, img: 'img/hotcakes.jpg', video: 'media/v-hotcakes.mp4',
              d: L('Coulis de frutos rojos y fresa fresca.', 'Red berry coulis and fresh strawberries.') },
            { n: L('Hot cake de nutella', 'Nutella hotcakes'), p: 130, img: 'img/hotcake-nutella.jpg',
              d: L('Hot cakes bañados en nutella y frutos rojos.', 'Hotcakes drizzled with Nutella and red berries.') },
            { n: L('Pan dulce del día', 'Mexican pastries'), p: 28 },
            { n: L('Bísquet', 'Biscuit'), p: 40,
              d: L('A la plancha con mantequilla acompañado de mermelada. <i>(Pregunta por la mermelada de la casa).</i>', 'Grilled with butter accompanied by jam. <i>(Ask about the house jam).</i>') },
            { n: L('Pan tostado', 'Toasted bread'), p: 37,
              d: L('Integral o blanco acompañado de mantequilla. <i>(Pregunta por la mermelada de la casa).</i>', 'Whole wheat or white accompanied by butter. <i>(Ask about the house jam).</i>') },
            { n: L('Plato de fruta', 'Fruit plate'), p: 70, d: L('Papaya, melón, piña, plátano y sandía.', 'Papaya, melon, pineapple, banana and watermelon.') },
          ],
          extras: [{ title: L('Extra'), items: [{ n: L('Yogurt'), p: 17 }, { n: L('Granola de la casa', 'Homemade granola'), p: 40 }, { n: L('Queso cottage', 'Cottage cheese'), p: 30 }, { n: L('Miel de abeja', 'Honey'), p: 28 }] }],
        },
        {
          id: 'especialidades', title: L('Especialidades', 'Specialties'), script: 1,
          items: [
            { n: L('Benedictinos', 'Eggs Benedict'), p: 180, star: 1, img: 'img/benedictinos.jpg',
              d: L('Base de muffin inglés, espinaca baby, lomo de cerdo ahumado y dos huevos pochados bañados en salsa holandesa con trozos de tocino.', 'English muffin base, smoked pork loin, baby spinach, and two poached eggs topped with hollandaise sauce with bacon bits.') },
            { n: L('Pobretones'), p: 125,
              d: L('Huevos revueltos con trozos de tortilla frita, bañados en salsa roja, crema, queso cotija, cebolla, cilantro y acompañados de frijoles refritos con chorizo.', 'Scrambled eggs with pieces of fried tortilla, topped with red sauce, cream, cotija cheese, onion, cilantro, and served with refried beans with chorizo.') },
            { n: L('Costeños'), p: 195,
              d: L('Huevos revueltos con camarón gratinados en salsa roja tatemada sobre una base de trozos de tortilla frita y frijoles.', 'Scrambled eggs with shrimp gratinéed in roasted red sauce over a base of fried tortilla pieces and beans.') },
            { n: L('Huevos nativos', 'Native eggs'), p: 128,
              d: L('Huevos revueltos con frijol refritos, acompañado de chorizo, queso panela asado, plátano frito y verdolagas.', 'Scrambled eggs with refried beans, accompanied by chorizo, grilled panela cheese, fried plantain, and purslane.') },
            { n: L('Aporreadillo'), p: 190,
              d: L('Cecina local revuelta con huevo, guisada con salsa roja tatemada acompañada con frijoles refritos.', 'Local beef jerky scrambled with eggs, stewed in roasted red sauce, served with refried beans.') },
            { n: L('Tacos de arrachera', 'Arrachera tacos'), p: 165, img: 'img/tacos-arrachera.jpg',
              d: L('Tortilla hecha a mano en costra de queso, 120g de arrachera, cebolla y cilantro. Acompañado de guacamole.', 'Handmade tortilla with a cheese crust, 120g of skirt steak, onion, cilantro, and topped with guacamole.') },
            { n: L('Tostada de aguacate', 'Avocado toast'), p: 135, star: 1, img: 'img/tostada-aguacate.jpg',
              d: L('Pan hogaza de semillas, base de guacamole, tocino, huevo estrellado o revuelto, tomate cherry asado, coronado con láminas de aguacate, acompañado de ensalada fresca.', 'Seed bread, guacamole base, bacon, fried or scrambled egg, roasted cherry tomato, topped with avocado slices, served with fresh salad.') },
            { n: L('Ensalada tropical', 'Tropical salad'), p: 197,
              d: L('Mix de lechugas, 100g de pollo glaseado con miel-mostaza, fresa, sandía, arándano, coco tostado, jamón de pavo, panela y cebolla morada. Acompañado de aderezo coco-piña.', 'Lettuce mix, 100g honey-mustard glazed chicken, strawberry, watermelon, cranberry, toasted coconut, turkey ham, panela and red onion. Accompanied by coconut-pineapple dressing.') },
          ],
        },
        {
          id: 'chilaquiles', title: L('Chilaquiles'),
          items: [
            { n: L('Rojos', 'Red sauce'), p: 100, img: 'img/chilaquiles.jpg',
              d: L('Salsa hecha a base de jitomate y epazote, crema ácida, queso cotija, cilantro y cebolla morada.', 'Made with tomato and epazote. Topped with sour cream, cotija cheese, cilantro, and red onion.') },
            { n: L('Verdes', 'Green sauce'), p: 100,
              d: L('Salsa hecha a base de tomate verde frita, crema ácida, queso cotija, cilantro y cebolla morada.', 'Made with fried green tomatoes. Topped with sour cream, cotija cheese, cilantro, and red onion.') },
            { n: L('Morita', 'Morita sauce'), p: 100,
              d: L('Salsa hecha a base de jitomate asado y chile morita, crema ácida, queso cotija, cilantro y cebolla morada.', 'Made with roasted tomato and morita chili. Topped with sour cream, cotija cheese, cilantro, and red onion.') },
            { n: L('De la casa', 'House special'), p: 110,
              d: L('Salsa de frijol con chorizo, crema, queso cotija, cilantro y cebolla morada.', 'Bean and chorizo sauce, topped with sour cream, cotija cheese, cilantro, and red onion.') },
          ],
          extras: [{ title: L('Elige la proteína de tu preferencia', 'Choose your protein'),
            items: [{ n: L('Arrachera 120 g', 'Flank steak 120 g'), p: 80 }, { n: L('Cecina 120 g', 'Local beef jerky 120 g'), p: 100 }, { n: L('Pollo 100 g', 'Chicken 100 g'), p: 55 }, { n: L('Huevos 2 pz', '2 eggs'), p: 38 }] }],
        },
        {
          id: 'omelettes', title: L('Omelettes especiales', 'Special omelettes'),
          note: L('Todos nuestros omelettes llevan guarnición de papa hash brown, queso fresco asado y tomate cherry. Cambia tu queso por panela, requesón o cabra.', 'All our omelettes are garnished with hash brown potatoes, cherry tomatoes and local grilled cheese. Change your cheese for panela, cottage cheese or goat.'),
          items: [
            { n: L('Omelette vegetariano', 'Vegetarian Omelette'), p: 125, img: 'img/omelette.jpg',
              d: L('Relleno de sofrito de vegetales (zanahoria, calabaza y cebolla) queso panela asado, sobre salsa cremosa de champiñón.', 'Stuffed with sautéed vegetables (carrot, pumpkin and onion), roasted panela cheese, on a creamy mushroom sauce.') },
            { n: L('Omelette principal', 'Main Omelette'), p: 138, d: L('Relleno de estofado de cecina local, sobre salsa de chile morita (picor medio).', 'Filled with local beef stew, on a medium-spicy chili morita sauce.') },
            { n: L('Omelette hawaiano', 'Hawaiian Omelette'), p: 130, d: L('Relleno de queso manchego, jamón de pavo y piña asada, sobre una salsa de piña tatemada.', 'Filled with manchego cheese, turkey ham, and grilled pineapple, on a roasted pineapple sauce.') },
            { n: L('Omelette El Pueblo', 'El Pueblo Omelette'), p: 150, d: L('Relleno de tocino, jamón, chorizo y queso manchego, sobre salsa cremosa de chipotle.', 'Filled with bacon, ham, chorizo, and manchego cheese, on a creamy chipotle sauce.') },
            { n: L('Omelette El Jefe', 'El Jefe Omelette'), p: 150, d: L('Relleno de guiso de camarón y queso manchego, sobre salsa de frijol con chorizo.', 'Filled with shrimp stew and manchego cheese, on a bean and chorizo sauce.') },
          ],
        },
        {
          id: 'huevos', title: L('Huevos al gusto', 'Eggs'),
          items: [
            { n: L('Divorciados', 'Divorced eggs'), p: 125, d: L('2 huevos estrellados sobre tortilla frita con frijol refrito, bañados de salsa roja y verde, crema ácida, queso rallado, cebolla morada y cilantro criollo.', '2 sunny-side-up eggs on fried tortilla with refried beans, bathed in red and green sauce, sour cream, grated cheese, red onion, and fresh cilantro.') },
            { n: L('Rancheros', 'Rancheros eggs'), p: 150, d: L('2 huevos estrellados, sobre tortilla frita con jamón de pavo, frijoles refritos y queso Oaxaca, bañados en salsa roja, crema ácida, queso rallado, cebolla morada y cilantro criollo.', '2 sunny-side-up eggs on fried tortilla with turkey ham, refried beans, and Oaxaca cheese, bathed in red sauce, sour cream, grated cheese, red onion, and fresh cilantro.') },
            { n: L('Motuleños'), p: 140, d: L('Huevos estrellados, sobre tortilla frita con estofado de jitomate, jamón de pavo asado y frijoles refritos, coronado con plátano macho frito, chícharos, aros de cebolla cambray y cilantro criollo.', 'Sunny-side-up eggs on fried tortilla with tomato stew, roasted turkey ham, and refried beans, topped with fried plantain, peas, scallion rings, and fresh cilantro.') },
            { n: L('Campestre'), p: 125, d: L('Huevos revueltos con ejotes guisados en salsa de chile guajillo con epazote, verdolaga fresca, queso cotija, cebolla morada, acompañado de frijoles refritos.', 'Scrambled eggs with stewed green beans in guajillo chili sauce with epazote, fresh purslane, cotija cheese, red onion, accompanied by refried beans.') },
          ],
          extras: [{ title: L('Revueltos', 'Scrambled'), items: [
            { n: L('Naturales', 'Natural'), p: 100 }, { n: L('Jamón', 'Ham'), p: 125 }, { n: L('Chorizo'), p: 135 }, { n: L('Tocino', 'Bacon'), p: 145 },
            { n: L('A la mexicana', 'Mexican style'), p: 120 }, { n: L('Estrellados', 'Sunny side up'), p: 110 }] }],
        },
        {
          id: 'molletes', title: L('Molletes'),
          note: L('Base de frijoles refritos, queso manchego gratinado, acompañado de guacamole y ensaladilla de jitomate-cebolla-cilantro.', 'Base of refried beans, gratinéed manchego cheese, topped with guacamole and a tomato-onion-cilantro salad.'),
          items: [
            { n: L('Naturales', 'Natural'), p: 95 }, { n: L('Arrachera'), p: 145 }, { n: L('Chorizo'), p: 125 }, { n: L('Pollo', 'Chicken'), p: 128 }, { n: L('Tocino', 'Bacon'), p: 135 },
          ],
        },
        {
          id: 'enchiladas', title: L('Enchiladas'),
          items: [
            { n: L('Suizas'), p: 170, img: 'img/enchiladas.jpg', d: L('Salsa cremosa verde o roja, rellenas de pollo, gratinadas con queso manchego, crema ácida, cebolla morada y cilantro.', 'Creamy green or red sauce, filled with chicken and topped with manchego cheese, sour cream, red onion, and cilantro.') },
            { n: L('Norteñas'), p: 165, d: L('Salsa de chile morita con jitomate asado, rellenas de arrachera, pico de gallo, col morada encurtida, láminas de aguacate, crema ácida y gratinadas con queso manchego.', 'Morita chili sauce with roasted tomato, filled with skirt steak, pico de gallo, pickled red cabbage, avocado slices, sour cream, and topped with manchego cheese.') },
            { n: L('Rojas'), p: 145, d: L('Salsa de jitomate con chile guajillo, rellenas de pollo, crema ácida, queso cotija, lechuga, cebolla morada, rábano, aguacate y tomate cherry.', 'Guajillo chili sauce with tomato, filled with chicken, sour cream, cotija cheese, lettuce, red onion, radish, avocado and cherry tomato.') },
            { n: L('Enmoladas'), p: 150, d: L('Mole hecho en casa, rellenas de pollo, crema ácida, queso cotija, ajonjolí, cebolla morada y aguacate.', 'Homemade mole, filled with chicken, sour cream, cotija cheese, sesame seeds, red onion, and avocado.') },
            { n: L('Entomatadas'), p: 195, d: L('Rellenas de queso fresco, salsa de jitomate, crema ácida, cebolla morada, aguacate y cecina.', 'Filled with fresh cheese, tomato sauce, sour cream, red onion, avocado, and local beef jerky.') },
            { n: L('Pibil'), p: 170, d: L('Rellenas de chamorro de cerdo al pibil, xnipec, crema, cilantro y rábano. Bañadas en salsa de pibil.', 'Stuffed with pork chamorro al pibil, xnipec, cream, cilantro and radish. Bathed in pibil sauce.') },
          ],
        },
        {
          id: 'baguettes', title: L('Baguettes'), script: 1,
          note: L('Todos nuestros baguettes llevan mayonesa de chipotle, lechuga, jitomate y aguacate; y van acompañados de ensalada (lechuga sangría, jícama, pepino, cebolla morada y tomate cherry, mezclado en limón-sal-aceite de olivo).', 'All our baguettes have chipotle mayonnaise, lettuce, tomato and avocado; and are accompanied by salad (sangria lettuce, jicama, cucumber, red onion and cherry tomato, mixed in lemon-salt-olive oil).'),
          pre: [{ title: L('Baguette a elegir', 'Choice of baguette'), items: [{ n: L('Parmesano', 'Parmesan') }, { n: L('Ajo', 'Garlic') }, { n: L('Finas hierbas', 'Fine herbs') }, { n: L('Natural') }] }],
          items: [
            { n: L('Terracita'), p: 168, star: 1, img: 'img/baguette.jpg', d: L('Pechuga de pollo al chipotle, tocino y queso manchego.', 'Chipotle chicken breast, bacon, and manchego cheese.') },
            { n: L('Adelita'), p: 165, d: L('Jamón de pavo, tocino y queso manchego.', 'Turkey ham, bacon, and manchego cheese.') },
            { n: L('Vegetariano', 'Vegetarian'), p: 145, d: L('Berenjena, calabaza, champiñón, jitomate, zanahoria y queso panela.', 'Eggplant, squash, mushroom, tomato, carrot, and panela cheese.') },
            { n: L('Bomba'), p: 195, d: L('Chamorro de cerdo al pibil, queso manchego, xnipec y frijoles refritos.', 'Pork chamorro with pibil, Manchego cheese, xnipec and refried beans.') },
            { n: L('Asadero'), p: 200, d: L('Arrachera, queso manchego, guacamole, frijol refrito y cebolla asada.', 'Flank steak, manchego cheese, guacamole, refried beans, and grilled onion.') },
            { n: L('Club Sándwich'), p: 200, d: L('Pan de caja local, pechuga de pollo asada, clara de huevo, tocino, jamón de pavo, queso manchego, lechuga sangría-pepino-jitomate-aguacate, acompañado con papas a la francesa.', 'Local bread, grilled chicken breast, egg white, bacon, turkey ham, manchego cheese, lettuce, tomato, cucumber, avocado, served with french fries.') },
          ],
          after: L('De ensalada por papas a la francesa 100 g por $28.', 'Instead of salad, choose French fries 130 g for $28.'),
        },
        {
          id: 'jugos', title: L('Jugos', 'Juices'), sizes: SZ,
          items: [
            { n: L('Clásicos', 'Classics'), p: [85, 95], img: 'img/jugo-naranja.jpg', video: 'media/v-juice.mp4', d: L('Naranja / Toronja / Zanahoria.', 'Orange / Grapefruit / Carrot.') },
            { n: L('Tropicalísimo', 'Tropical'), p: [80, 85], img: 'img/tropicalisimo.jpg', d: L('Naranja, piña, fresa y guayaba.', 'Orange, pineapple, strawberry, and guava.') },
            { n: L('Antigripal'), p: [70, 75], d: L('Limón, naranja, toronja, guayaba y miel.', 'Lemon, orange, grapefruit, guava, and honey.') },
            { n: L('Verde', 'Green'), p: [80, 85], img: 'img/jugo-verde.jpg', d: L('Xoconostle, apio, piña, espinaca, perejil, naranja y toronja.', 'Xoconostle, celery, pineapple, spinach, parsley, orange, and grapefruit.') },
            { n: L('Terrasabroso'), p: [70, 75], d: L('Piña, manzana, avena, naranja y chía.', 'Pineapple, apple, oatmeal, orange, and chia.') },
            { n: L('Vampiro', 'Vampire'), p: [70, 75], d: L('Betabel, zanahoria, naranja, apio y limón.', 'Beetroot, carrot, orange, celery, and lemon.') },
            { n: L('Detox'), p: [80, 85], d: L('Chaya, naranja, nopal, manzana verde, pepino, apio y perejil.', 'Chaya, orange, prickly pear cactus, green apple, cucumber, celery, and parsley.') },
            { n: L('Tropicoco'), p: [80, 85], d: L('Naranja, zanahoria, manzana roja y crema de coco.', 'Orange, carrot, red apple and coconut cream.') },
          ],
        },
        {
          id: 'calientes', title: L('Bebidas calientes', 'Hot beverages'),
          items: [
            { n: L('Café de olla · refill', 'Traditional sweet coffee · refill'), p: 55 },
            { n: L('Café americano · refill', 'American coffee · refill'), p: 45 },
            { n: L('Té', 'Tea'), p: 43 },
            { n: L('Chocolate caliente Abuelita', 'Hot chocolate'), p: 65 },
            { n: L('Leche dorada', 'Golden milk'), p: 85, d: L('+ deslactosada $10 extra', '+ lactose-free milk $10 extra') },
          ],
        },
        {
          id: 'frias', title: L('Bebidas frías', 'Cold beverages'), sizes: SZ,
          items: [
            { n: L('Licuados', 'Smoothies'), p: [65, 75], d: L('Plátano / Chocomilk / Papaya', 'Banana / Chocolate / Papaya') },
            { n: L('Licuado de fresa', 'Strawberry smoothie'), p: [68, 80], img: 'media/v-strawberry.jpg', video: 'media/v-strawberry.mp4' },
            { n: L('Malteadas', 'Milkshakes'), p: [null, 85], img: 'img/malteada.jpg', d: L('Fresa / Vainilla / Chocolate', 'Strawberry / Vanilla / Chocolate') },
            { n: L('Agua de frutas', 'Fruit water'), p: [40, 48] },
            { n: L('Jarra de agua de fruta', 'Pitcher of flavored water'), p: [null, 125] },
            { n: L('Té helado', 'Iced tea'), p: [null, 50] },
            { n: L('Refrescos', 'Soda'), p: [null, 43] },
            { n: L('Botella de agua', 'Bottle of water'), p: [null, 22] },
            { n: L('Cerveza Corona / Victoria', 'Beer Corona / Victoria'), p: [null, 45] },
            { n: L('Cerveza Negra Modelo / Modelo Especial', 'Beer Negra Modelo / Modelo Especial'), p: [null, 50] },
          ],
        },
      ],
      notes: [L('Servicio para llevar tiene costo extra. Medias órdenes se cobran al 70%.', 'Takeout service has an extra cost. Half orders are charged at 70%.')],
    },

    /* ============================== CAFETERÍA ============================== */
    {
      id: 'cafeteria',
      label: L('Cafetería', 'Coffee shop'),
      featured: [
        { n: L('Latte'), p: 60, video: 'media/v-latte.mp4', poster: 'media/v-latte.jpg', d: L('Café recién preparado para acompañar la mañana.', 'Freshly brewed coffee to go with your morning.') },
        { n: L('Chamaco'), p: 85, img: 'img/chamaco.jpg', d: L('Mango con yogurt natural.', 'Mango with natural yogurt.') },
        { n: L('Smoothie de fresa', 'Strawberry smoothie'), p: 65, video: 'media/v-strawberry.mp4', poster: 'media/v-strawberry.jpg', d: L('Preparado al momento con fruta fresca.', 'Made to order with fresh fruit.') },
        { n: L('Crepas', 'Crêpes'), p: 110, img: 'img/crepa-nutella.jpg', d: L('Personaliza tu crepa con 2 ingredientes: Nutella, queso crema, cajeta, fresa, plátano o salsa de frutos rojos.', 'Customize your crêpe with 2 ingredients: Nutella, cream cheese, cajeta, strawberry, banana or berry sauce.') },
        { n: L('Chirundo'), p: 85, img: 'img/chirundo.jpg', d: L('Frutos rojos con yogurt.', 'Red berries with yogurt.') },
      ],
      sections: [
        {
          id: 'c-especialidades', title: L('Especialidades', 'Specialties'), script: 1, kicker: L('¡Tienes que probarlos!', 'You have to try them!'),
          items: [
            { n: L('Chamaco'), p: 85, star: 1, img: 'img/chamaco.jpg', d: L('Mango con yogurt natural.', 'Mango with natural yogurt.') },
            { n: L('Chirundo'), p: 85, star: 1, img: 'img/chirundo.jpg', d: L('Frutos rojos con yogurt.', 'Red berries with yogurt.') },
          ],
        },
        {
          id: 'c-calientes', title: L('Bebidas calientes', 'Hot drinks'), note: L('Café recién preparado para acompañar la mañana.', 'Freshly brewed coffee to go with your morning.'),
          items: [
            { n: L('Café americano', 'American coffee'), p: 45 }, { n: L('Espresso'), p: 30 }, { n: L('Cappuccino'), p: 60 },
            { n: L('Latte'), p: 60, img: 'img/latte.jpg', video: 'media/v-latte.mp4' }, { n: L('Latte con sabor', 'Flavored latte'), p: 70 },
            { n: L('Matcha latte'), p: 70 }, { n: L('Té', 'Tea'), p: 30 },
          ],
        },
        {
          id: 'c-frias', title: L('Bebidas frías', 'Cold drinks'),
          items: [
            { n: L('Iced coffee'), p: 50 }, { n: L('Latte frío', 'Iced latte'), p: 65 },
            { n: L('Frappé de sabor', 'Flavored frappé'), p: 80, d: L('A elegir: mango, fresa, chocolate, oreo, nutella, coco, frutos rojos.', 'Choose: mango, strawberry, chocolate, oreo, nutella, coconut, red berries.') },
            { n: L('Frappé de café', 'Coffee frappé'), p: 85 }, { n: L('Frappé de café y coco', 'Coffee & coconut frappé'), p: 85 }, { n: L('Refrescos', 'Soda'), p: 40 },
          ],
        },
        {
          id: 'c-jugos', title: L('Jugos', 'Juices'),
          items: [
            { n: L('Naranja', 'Orange'), p: 65, img: 'img/jugo-naranja.jpg', video: 'media/v-juice.mp4' }, { n: L('Toronja', 'Grapefruit'), p: 65 },
            { n: L('Detox'), p: 75, d: L('Chaya, naranja, nopal, manzana verde, pepino, apio y perejil.', 'Chaya, orange, cactus, green apple, cucumber, celery and parsley.') },
            { n: L('Tropicalísimo'), p: 75, img: 'img/tropicalisimo.jpg', d: L('Naranja, piña, fresa y guayaba.', 'Orange, pineapple, strawberry and guava.') },
            { n: L('Antigripal'), p: 75, d: L('Limón, naranja, toronja, guayaba y miel.', 'Lemon, orange, grapefruit, guava and honey.') },
          ],
        },
        {
          id: 'c-smoothies', title: L('Smoothies naturales', 'Fresh smoothies'), note: L('Preparados al momento con fruta fresca.', 'Made to order with fresh fruit.'),
          items: [{ n: L('Plátano', 'Banana'), p: 65 }, { n: L('Fresa', 'Strawberry'), p: 65, img: 'media/v-strawberry.jpg', video: 'media/v-strawberry.mp4' }, { n: L('Papaya'), p: 65 }],
        },
        {
          id: 'c-sodas', title: L('Sodas italianas', 'Italian sodas'),
          items: [{ n: L('Maracuyá', 'Passion fruit'), p: 70 }, { n: L('Kiwi'), p: 70 }, { n: L('Fresa', 'Strawberry'), p: 70 }],
          extras: [{ title: L('Extras'), items: [{ n: L('Leche de coco', 'Coconut milk'), p: 15 }, { n: L('Leche de almendra', 'Almond milk'), p: 15 }] }],
        },
        {
          id: 'c-crepas', title: L('Crepas', 'Crêpes'), script: 1,
          items: [{ n: L('Crepa con 2 ingredientes', 'Crêpe with 2 ingredients'), p: 110, star: 1, img: 'img/crepa-nutella.jpg', d: L('Personaliza tu crepa.', 'Customize your crêpe.') }],
          extras: [
            { items: [{ n: L('Nutella') }, { n: L('Queso crema', 'Cream cheese') }, { n: L('Cajeta') }, { n: L('Fresa', 'Strawberry') }, { n: L('Plátano', 'Banana') }, { n: L('Salsa de frutos rojos', 'Berry sauce') }] },
            { items: [{ n: L('Ingrediente extra', 'Extra ingredient'), p: 20 }] },
          ],
        },
        {
          id: 'c-siempre', title: L('Los de siempre', 'The classics'),
          items: [{ n: L('Molletes'), p: 125, d: L('Base de frijoles refritos, gratinados con queso manchego, cebolla encurtida y aguacate. Acompañado con aderezo de chipotle.', 'Refried bean base, gratinéed with manchego cheese, pickled onion and avocado. Served with chipotle dressing.') }],
        },
        {
          id: 'c-masa-madre', title: L('Los de masa madre', 'Sourdough'),
          note: L('Fermento natural elaborado con harina y agua, cultivado de forma artesanal. Aporta un sabor más profundo, textura esponjosa y una fermentación lenta que mejora la digestión y la calidad del pan.', 'A natural starter made with flour and water, cultivated by hand. It gives a deeper flavor, a fluffy texture and a slow fermentation that improves digestion and bread quality.'),
          items: [
            { n: L('Sandwich de jamón', 'Ham sandwich'), p: 170, d: L('Pan de caja artesanal, jamón de pavo, pastrami, mayonesa, queso manchego, mix de lechugas y aguacate. Acompañado con chips de papa.', 'Artisan bread, turkey ham, pastrami, mayonnaise, manchego cheese, mixed greens and avocado. Served with potato chips.') },
            { n: L('Sandwich de pollo', 'Chicken sandwich'), p: 170, d: L('Pan de caja artesanal, pollo guisado, tocino, mayonesa, queso manchego, mix de lechugas y aguacate. Acompañado con chips de papa.', 'Artisan bread, stewed chicken, bacon, mayonnaise, manchego cheese, mixed greens and avocado. Served with potato chips.') },
          ],
        },
        {
          id: 'c-baguettes', title: L('Baguettes'),
          pre: [{ title: L('Baguette a elegir', 'Choice of baguette'), items: [{ n: L('Ajo', 'Garlic') }, { n: L('Parmesano', 'Parmesan') }, { n: L('Natural') }] }],
          items: [
            { n: L('Clásico', 'Classic'), p: 170, img: 'img/baguette.jpg', d: L('Jamón de pavo, queso manchego, tocino y mix de lechuga. Acompañado con chips de papa.', 'Turkey ham, manchego cheese, bacon and mixed greens. Served with potato chips.') },
            { n: L('Granja', 'Farm'), p: 175, d: L('Chorizo, guacamole, cebolla encurtida, queso manchego y mix de lechuga. Acompañado con chips de papa.', 'Chorizo, guacamole, pickled onion, manchego cheese and mixed greens. Served with potato chips.') },
            { n: L('Campesino', 'Country'), p: 190, d: L('Pastrami, salchicha ahumada, tocino, escabeche de zanahoria-chile manzano y mix de lechuga. Acompañado con chips de papa.', 'Pastrami, smoked sausage, bacon, pickled carrot and manzano chili, and mixed greens. Served with potato chips.') },
          ],
        },
      ],
      notes: [],
    },
  ],
};
