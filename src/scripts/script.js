// ==================== DATA ====================
const INSUMOS_INICIAIS = [{"nome":"farinha de amendoas","custo":75.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"farinha de coco","custo":24.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"xilitol","custo":40.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"eritritol","custo":11.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"ameixa sem caroco","custo":12.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"aveia em flocos medio","custo":8.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"macarrao parafuso s gluten","custo":7.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"paprica defumada","custo":9.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"noz moscada bola","custo":10.0,"qtdEmbalagem":100,"unidade":"gramas"},{"nome":"louro folhas","custo":13.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"lemon pepper","custo":9.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"chimichurri defumado","custo":17.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"acafrao puro","custo":10.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"alho cebola e salsa","custo":17.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"bicarbonato","custo":3.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"canela em po pura","custo":12.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"fumaca em po","custo":9.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"acucar demerara","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"acucar mascavo","custo":10.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"amendoa crua sem casca","custo":22.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"amendoa torrada sem sal","custo":23.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"amendoa laminada","custo":24.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"amido de milho","custo":4.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"aveia flocos medio s gluten","custo":8.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"avela sem casca crua","custo":30.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"blueberry mirtilo","custo":48.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"cacau alcalino 100%","custo":10.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"cacau black","custo":15.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"castanha de caju crua","custo":16.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"castanha do para media","custo":39.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"coco chips borda","custo":16.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"coco fino sem acucar","custo":14.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"coco flocos grossos s acucar","custo":17.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"coco medio s acucar","custo":12.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"cranberry","custo":14.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"damasco jumbo","custo":25.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"damasco medio","custo":34.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"farelo de aveia s gluten","custo":8.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"mix sem gluten funcional","custo":6.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"farinha de aveia sem gluten","custo":8.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"farinha de linhaca dourada","custo":6.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"quinoa flocos","custo":12.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"flor de sal","custo":10.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"gergelim branco","custo":9.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"gergelim mix preto e branco","custo":11.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"gergelim preto","custo":11.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"goma xantana","custo":13.0,"qtdEmbalagem":100,"unidade":"gramas"},{"nome":"leite de coco em po","custo":19.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"manteiga ghee","custo":45.0,"qtdEmbalagem":400,"unidade":"ml"},{"nome":"nozes inteira","custo":20.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"oleo de coco copra","custo":45.0,"qtdEmbalagem":500,"unidade":"ml"},{"nome":"pasta de amendoim","custo":24.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"pistache cru s casca","custo":52.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"pssylium","custo":20.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"semente de abobora verde","custo":16.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"semente de girassol","custo":8.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"soja carne moida","custo":7.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"tamara jumbo","custo":13.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"vinagre de maca","custo":14.0,"qtdEmbalagem":400,"unidade":"ml"},{"nome":"xerem de castanha de caju","custo":12.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"chocolife sem poliol preto","custo":268.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"chocolife sem poliol branco","custo":268.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"chocolife 70%","custo":243.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"chocolate gobeche 70% preto","custo":223.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"chocolate gobeche branco","custo":262.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"granulado gobeche 70%","custo":100.0,"qtdEmbalagem":400,"unidade":"gramas"},{"nome":"Granulado Gobeche 50%","custo":25.5,"qtdEmbalagem":90,"unidade":"gramas"},{"nome":"Granulado Rosa","custo":29.5,"qtdEmbalagem":90,"unidade":"gramas"},{"nome":"granulado gobeche branco","custo":102.0,"qtdEmbalagem":400,"unidade":"gramas"},{"nome":"Cobertura Baby Tamara","custo":119.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Creme Branco","custo":2.32,"qtdEmbalagem":50,"unidade":"gramas"},{"nome":"embalagem marmitas 500 ml","custo":29.5,"qtdEmbalagem":24,"unidade":"unidade"},{"nome":"Saquinho Cromos","custo":8.0,"qtdEmbalagem":100,"unidade":"unidade"},{"nome":"saco m","custo":37.0,"qtdEmbalagem":100,"unidade":"unidade"},{"nome":"chocolate melken 70%","custo":165.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"copo da felicidade 210gr","custo":16.0,"qtdEmbalagem":10,"unidade":"unidade"},{"nome":"creme de leite 0 lactose","custo":4.99,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"saco G","custo":57.0,"qtdEmbalagem":100,"unidade":"unidade"},{"nome":"po de coco pronto","custo":5.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"leite zero lactose","custo":8.0,"qtdEmbalagem":1000,"unidade":"ml"},{"nome":"arroz","custo":28.0,"qtdEmbalagem":5000,"unidade":"gramas"},{"nome":"feijao","custo":9.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"arroz integral","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"sal","custo":6.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"grao de bico","custo":15.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"carne de panela","custo":40.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"bife vermelho","custo":40.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"frango","custo":24.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Lombo Suino","custo":24.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"milho pacote","custo":4.99,"qtdEmbalagem":170,"unidade":"gramas"},{"nome":"ervilha pacote","custo":30.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"ervilha pacote 300","custo":12.0,"qtdEmbalagem":300,"unidade":"gramas"},{"nome":"brocolis","custo":6.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"cenoura","custo":3.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"batata","custo":9.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"alho","custo":25.0,"qtdEmbalagem":100,"unidade":"gramas"},{"nome":"cebola","custo":4.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"cabotia","custo":4.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"jilo","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"beringela","custo":9.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"vagem","custo":19.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"queijo 0 lacfree","custo":85.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"requeijao 0 lacfree","custo":13.0,"qtdEmbalagem":180,"unidade":"gramas"},{"nome":"embalagem torta de frango","custo":18.6,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"mycrio manteiga de cacau","custo":24.0,"qtdEmbalagem":90,"unidade":"gramas"},{"nome":"disco isopor mini pizza","custo":6.0,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"cacau em po mavalerio","custo":49.9,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"forma pudim","custo":14.0,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"ovos","custo":19.99,"qtdEmbalagem":20,"unidade":"unidades"},{"nome":"adocante sem poliol","custo":160.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"adesivo lowcarb","custo":6.0,"qtdEmbalagem":40,"unidade":"unidades"},{"nome":"adesivo marmita","custo":11.0,"qtdEmbalagem":30,"unidade":"unidades"},{"nome":"iorgurte natural","custo":5.0,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"gelatina diet","custo":5.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"maracuja","custo":13.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"scoop de whey","custo":12.0,"qtdEmbalagem":29,"unidade":"gramas"},{"nome":"embalagem torta","custo":10.0,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"saco para colher","custo":8.0,"qtdEmbalagem":50,"unidade":"unidades"},{"nome":"essencia panetone","custo":5.25,"qtdEmbalagem":30,"unidade":"ml"},{"nome":"bandeja isopor","custo":3.0,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"fermento em po","custo":6.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"forma pao","custo":16.0,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"oleo soja","custo":8.0,"qtdEmbalagem":1000,"unidade":"ml"},{"nome":"carne moida","custo":33.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"molho tomate","custo":4.5,"qtdEmbalagem":300,"unidade":"gramas"},{"nome":"leite de coco","custo":17.99,"qtdEmbalagem":500,"unidade":"ml"},{"nome":"essencia de baunilha","custo":5.0,"qtdEmbalagem":50,"unidade":"ml"},{"nome":"massa baunilha lowcarb","custo":90.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"massa chocolate lowcarb","custo":15.19,"qtdEmbalagem":350,"unidade":"gramas"},{"nome":"farinha de arroz funcional","custo":10.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"polvilho doce funcional","custo":5.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"fecula de batata funcional","custo":8.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"acucar mascavo funcional","custo":6.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"fermento biologico","custo":5.0,"qtdEmbalagem":10,"unidade":"gramas"},{"nome":"farinha trigo","custo":5.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"ovos 30","custo":21.0,"qtdEmbalagem":30,"unidade":"unidades"},{"nome":"leite","custo":5.0,"qtdEmbalagem":1000,"unidade":"litro"},{"nome":"acucar","custo":18.0,"qtdEmbalagem":5000,"unidade":"gramas"},{"nome":"leite condensado","custo":6.0,"qtdEmbalagem":350,"unidade":"gramas"},{"nome":"creme de leite","custo":5.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"leite em po","custo":19.0,"qtdEmbalagem":400,"unidade":"gramas"},{"nome":"embalagem grande","custo":18.0,"qtdEmbalagem":1,"unidade":"unidades"},{"nome":"chantilly","custo":28.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"margarina","custo":10.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"abobrinha","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"novo adocante","custo":79.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"gelatina sem sabor","custo":4.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"massa panqueca","custo":5.5,"qtdEmbalagem":5,"unidade":"unidades"},{"nome":"massa mini pizza","custo":4.0,"qtdEmbalagem":1,"unidade":"unidades"},{"nome":"file de tilapia","custo":50.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"mandioca","custo":7.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"mandioquinha","custo":7.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"uva passa branca","custo":13.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"embalagem capcuk","custo":6.0,"qtdEmbalagem":45,"unidade":"unidades"},{"nome":"leite de amendoas","custo":18.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"banana fruta","custo":6.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"arroz japones","custo":20.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"granulado colorido baby friendly","custo":27.5,"qtdEmbalagem":90,"unidade":"gramas"},{"nome":"embalagem brigadeiro","custo":6.0,"qtdEmbalagem":100,"unidade":"unidades"},{"nome":"embalagem para transporte bri","custo":12.0,"qtdEmbalagem":1,"unidade":"unidades"},{"nome":"inhame","custo":22.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"maca fruta","custo":9.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"doce de leite baby","custo":90.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"batata doce","custo":6.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"buttercream baby","custo":58.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"pasta de tamara","custo":35.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"creme de leite inhame","custo":30.0,"qtdEmbalagem":350,"unidade":"gramas"},{"nome":"ervilha lata","custo":6.0,"qtdEmbalagem":220,"unidade":"gramas"},{"nome":"manga fruta","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"chocolate baby gobeche","custo":220.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"massa cacau baby bolo","custo":81.0,"qtdEmbalagem":800,"unidade":"gramas"},{"nome":"brigadeiro recheio baby","custo":77.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"beijinho recheio baby","custo":77.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"cobertura chocolate baby","custo":57.0,"qtdEmbalagem":480,"unidade":"gramas"},{"nome":"geleia de morango baby","custo":44.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"alho poro","custo":8.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"cogumelo","custo":18.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"creme de leite fresco 0 lac","custo":30.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"fuba","custo":8.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"goiaba fruta","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"marmita 750ml","custo":38.85,"qtdEmbalagem":24,"unidade":"unidades"},{"nome":"cafe soluvel","custo":9.5,"qtdEmbalagem":30,"unidade":"gramas"},{"nome":"amendoim torrado sem sal","custo":18.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"embalagem pote bolo","custo":16.0,"qtdEmbalagem":20,"unidade":"unidades"},{"nome":"pipoca","custo":8.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"leite em po 0 lactose","custo":29.99,"qtdEmbalagem":380,"unidade":"gramas"},{"nome":"caixa branca","custo":2.5,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"embalagem potinho 100ml","custo":5.6,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"colher","custo":4.6,"qtdEmbalagem":50,"unidade":"unidades"},{"nome":"palito coracao","custo":6.25,"qtdEmbalagem":20,"unidade":"unidades"},{"nome":"balao coracao 5 polegada","custo":2.95,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"saco avulso para caixa","custo":1.85,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"caixa decorada","custo":11.0,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"brigadeiro de recheio","custo":2.43,"qtdEmbalagem":50,"unidade":"gramas"},{"nome":"brigadeiro branco","custo":22.0,"qtdEmbalagem":600,"unidade":"gramas"},{"nome":"uva verde","custo":13.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"morango","custo":8.99,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"massa brownie mix","custo":67.15,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"papel seda vermelho","custo":3.0,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"Recheio Ninho Low Carb","custo":24.17,"qtdEmbalagem":300,"unidade":"gramas"},{"nome":"sacola branca grande","custo":33.25,"qtdEmbalagem":100,"unidade":"unidades"},{"nome":"sobrecoxa","custo":16.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"cacau dona jura","custo":69.25,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"recheio ferrero","custo":16.0,"qtdEmbalagem":300,"unidade":"gramas"},{"nome":"embalagem sobremesa 680","custo":7.75,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"farinha grao de bico","custo":13.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"oleo de girassol","custo":20.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"farinha castanha de caju","custo":30.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"abacaxi fruta","custo":4.0,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"Azeite Gomes","custo":26.9,"qtdEmbalagem":500,"unidade":"ml"},{"nome":"Mostarda e Mel","custo":14.5,"qtdEmbalagem":400,"unidade":"gramas"},{"nome":"Cebola Roxa","custo":6.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Maionese Light","custo":12.3,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Grao de Bico Congelado","custo":21.9,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Brocolis Congelado","custo":15.9,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Leite em po 0 Saquinho","custo":18.5,"qtdEmbalagem":300,"unidade":"gramas"},{"nome":"Couve Flor Congelada","custo":12.9,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Ervilha Congelada","custo":17.9,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Ovo Codorna","custo":20.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Tomate Cereja","custo":6.9,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Agriao","custo":5.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"Alface Roxa","custo":5.0,"qtdEmbalagem":350,"unidade":"gramas"},{"nome":"Saladeira","custo":106.0,"qtdEmbalagem":50,"unidade":"unidades"},{"nome":"Potinho Molho","custo":34.8,"qtdEmbalagem":100,"unidade":"unidades"},{"nome":"Copo Bolha","custo":74.89,"qtdEmbalagem":100,"unidade":"unidades"},{"nome":"Limao Churri","custo":11.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"Semente Linhaca dourada","custo":6.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"Lentilha","custo":10.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Colorau","custo":10.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Mix Semente Salada","custo":11.2,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"Limao","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Molho Caesar","custo":12.85,"qtdEmbalagem":400,"unidade":"gramas"},{"nome":"Molho Mostarda e Mel","custo":12.82,"qtdEmbalagem":450,"unidade":"gramas"},{"nome":"Molho Limao e Erva","custo":9.14,"qtdEmbalagem":750,"unidade":"gramas"},{"nome":"Frango Desfiado","custo":24.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Mix Folhas","custo":1.2,"qtdEmbalagem":60,"unidade":"gramas"},{"nome":"tubo para granulado","custo":25.0,"qtdEmbalagem":30,"unidade":"unidades"},{"nome":"queijo direto 0 lactose","custo":24.26,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"creme de leite fresco fabri","custo":14.72,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"requeijao 0 lac fabri","custo":7.7,"qtdEmbalagem":180,"unidade":"gramas"},{"nome":"forma cupcake","custo":5.75,"qtdEmbalagem":8,"unidade":"unidades"},{"nome":"caixa para entrega","custo":6.75,"qtdEmbalagem":1,"unidade":"unidade"},{"nome":"Forma Panetone 250g","custo":11.25,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Forma Panetone 100g","custo":9.6,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Uva Passa","custo":10.0,"qtdEmbalagem":250,"unidade":"gramas"},{"nome":"Tubolatas Noel","custo":38.27,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Embalagens Cartao Postal","custo":10.0,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Sacola 10x17","custo":22.06,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Oregano","custo":19.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Embalagem G34G","custo":33.85,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Embalagem G34P","custo":14.75,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Agua","custo":5.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Mel","custo":18.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"Ganache","custo":45.0,"qtdEmbalagem":600,"unidade":"gramas"},{"nome":"Caramelo","custo":24.0,"qtdEmbalagem":400,"unidade":"gramas"},{"nome":"Praline de Amendoas","custo":39.72,"qtdEmbalagem":300,"unidade":"gramas"},{"nome":"Embalagem Copo Bolha 250ml","custo":30.11,"qtdEmbalagem":25,"unidade":"unidades"},{"nome":"Caixa de Acrilico 14x14","custo":19.99,"qtdEmbalagem":1,"unidade":"unidades"},{"nome":"Pessego","custo":8.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Calda de Pessego","custo":22.3,"qtdEmbalagem":760,"unidade":"gramas"},{"nome":"Forma de Pudim 1 Litro","custo":38.25,"qtdEmbalagem":5,"unidade":"unidades"},{"nome":"Forma de Pudim 120ml","custo":10.35,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Taca 1 Litro","custo":78.99,"qtdEmbalagem":4,"unidade":"unidades"},{"nome":"Pote Redondo 150ml","custo":8.35,"qtdEmbalagem":24,"unidade":"unidades"},{"nome":"Forma Pudim 80ml","custo":18.85,"qtdEmbalagem":20,"unidade":"unidades"},{"nome":"Embalagem Bombom Morango","custo":3.65,"qtdEmbalagem":10,"unidade":"unidades"},{"nome":"Couve-Flor","custo":8.0,"qtdEmbalagem":1,"unidade":"unidades"},{"nome":"Pimenta Caiena","custo":6.0,"qtdEmbalagem":100,"unidade":"gramas"},{"nome":"Gengibre","custo":10.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Embalagem Marmita 350","custo":22.25,"qtdEmbalagem":24,"unidade":"unidades"},{"nome":"Disco dourado de Bolo","custo":172.55,"qtdEmbalagem":100,"unidade":"unidades"},{"nome":"Patinho","custo":47.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Embalagem Pao de Mel","custo":21.35,"qtdEmbalagem":50,"unidade":"Unidades"},{"nome":"Quiabo","custo":19.9,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Embalagem de Bolo G","custo":3.5,"qtdEmbalagem":1,"unidade":"Unidades"},{"nome":"Milho","custo":8.0,"qtdEmbalagem":5,"unidade":"Unidades"},{"nome":"Embalagem Galv 630","custo":11.15,"qtdEmbalagem":10,"unidade":"Unidades"},{"nome":"Creme de Amendoas","custo":8.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"Creme de Aveia","custo":7.0,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"Leite condensado 0 Lac","custo":10.0,"qtdEmbalagem":395,"unidade":"gramas"},{"nome":"Cobertura com Acucar","custo":94.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Granulado com Acucar","custo":23.5,"qtdEmbalagem":90,"unidade":"gramas"},{"nome":"Manteiga 0 Lac","custo":11.5,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"Granulado 0 Lac","custo":30.0,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Bacon","custo":42.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Creme de Pistache Luv","custo":53.71,"qtdEmbalagem":160,"unidade":"gramas"},{"nome":"Creme de Pistache 750","custo":164.8,"qtdEmbalagem":750,"unidade":"gramas"},{"nome":"Cauda de caramelo","custo":72.55,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Adocante YES free","custo":81.45,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Chuchu","custo":2.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Calda YES free","custo":69.0,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Coxao mole","custo":42.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Acem moido","custo":37.99,"qtdEmbalagem":1000,"unidade":"gramas"},{"nome":"Pote Junino 350ml","custo":17.95,"qtdEmbalagem":24,"unidade":"unidades"},{"nome":"Milho Canjica","custo":6.99,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Milho Pipoca","custo":4.99,"qtdEmbalagem":500,"unidade":"gramas"},{"nome":"Leite de Coco 200ml","custo":5.99,"qtdEmbalagem":200,"unidade":"gramas"},{"nome":"palha","custo":2.95,"qtdEmbalagem":50,"unidade":"gramas"}];

// ==================== STATE ====================
function load(key, def) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

let insumos = load('erp_insumos', INSUMOS_INICIAIS);
let receitas = load('erp_receitas', []);
let estoque = load('erp_estoque', {});
let pedidos = load('erp_pedidos', []);

let insumosPage = 1;
const ITEMS_PER_PAGE = 20;

// ==================== UTILS ====================
function brl(v) { return 'R$ ' + Number(v).toFixed(2).replace('.', ','); }
function custoUnitario(ins) { return ins.custo / ins.qtdEmbalagem; }

function calcPreco(receita) {
  const custoProd = receita.ingredientes.reduce((s, ig) => {
    const ins = insumos.find(i => i.nome === ig.nomeInsumo);
    if (!ins) return s;
    return s + custoUnitario(ins) * ig.quantidade;
  }, 0);
  const custoFixo = parseFloat(receita.custoFixo) || 0;
  const margem = parseFloat(receita.margem) / 100;
  const rendimento = parseInt(receita.rendimento) || 1;
  const custoUnit = (custoProd / rendimento) + custoFixo;
  const precoFinal = custoUnit / (1 - margem);
  const lucro = precoFinal - custoUnit;
  return { custoProd, custoFixo, custoUnit, precoFinal, lucro, rendimento };
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ==================== NAV ====================
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => {
    if (n.getAttribute('onclick') && n.getAttribute('onclick').includes(id)) n.classList.add('active');
  });
  if (id === 'dashboard') renderDashboard();
  if (id === 'insumos') { insumosPage = 1; renderInsumos(); }
  if (id === 'receitas') renderReceitas();
  if (id === 'catalogo') renderCatalogo();
  if (id === 'estoque') renderEstoque();
  if (id === 'pedidos') renderPedidos();
  if (id === 'relatorio') renderRelatorio();
}

// ==================== MODALS ====================
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.querySelectorAll('.modal-backdrop').forEach(bd => {
  bd.addEventListener('click', e => { if (e.target === bd) bd.classList.remove('open'); });
});

// ==================== INSUMOS ====================
function openInsumoModal(idx) {
  document.getElementById('insumo-edit-idx').value = idx !== undefined ? idx : '';
  if (idx !== undefined) {
    const ins = insumos[idx];
    document.getElementById('insumo-modal-title').textContent = 'Editar insumo';
    document.getElementById('insumo-nome').value = ins.nome;
    document.getElementById('insumo-custo').value = ins.custo;
    document.getElementById('insumo-qtd').value = ins.qtdEmbalagem;
    document.getElementById('insumo-unidade').value = ins.unidade;
  } else {
    document.getElementById('insumo-modal-title').textContent = 'Novo insumo';
    document.getElementById('insumo-nome').value = '';
    document.getElementById('insumo-custo').value = '';
    document.getElementById('insumo-qtd').value = '';
    document.getElementById('insumo-unidade').value = 'gramas';
  }
  openModal('modal-insumo');
}

function saveInsumo() {
  const nome = document.getElementById('insumo-nome').value.trim();
  const custo = parseFloat(document.getElementById('insumo-custo').value);
  const qtd = parseFloat(document.getElementById('insumo-qtd').value);
  const unidade = document.getElementById('insumo-unidade').value;
  if (!nome || isNaN(custo) || isNaN(qtd)) { toast('Preencha todos os campos'); return; }
  const idx = document.getElementById('insumo-edit-idx').value;
  if (idx !== '') {
    insumos[parseInt(idx)] = { nome, custo, qtdEmbalagem: qtd, unidade };
    toast('Insumo atualizado! Preços das receitas recalculados.');
  } else {
    insumos.push({ nome, custo, qtdEmbalagem: qtd, unidade });
    toast('Insumo adicionado!');
  }
  save('erp_insumos', insumos);
  closeModal('modal-insumo');
  renderInsumos();
}

function deleteInsumo(idx) {
  if (!confirm('Remover este insumo?')) return;
  insumos.splice(idx, 1);
  save('erp_insumos', insumos);
  renderInsumos();
  toast('Insumo removido');
}

function renderInsumos() {
  const q = document.getElementById('search-insumos').value.toLowerCase();
  const filtered = insumos.filter(i => i.nome.toLowerCase().includes(q));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
  if (insumosPage > totalPages) insumosPage = totalPages;
  const start = (insumosPage - 1) * ITEMS_PER_PAGE;
  const page = filtered.slice(start, start + ITEMS_PER_PAGE);

  document.getElementById('insumos-count').textContent = `${total} insumos`;
  const tb = document.getElementById('insumos-tbody');
  tb.innerHTML = page.map((ins, pi) => {
    const realIdx = insumos.indexOf(ins);
    const cu = custoUnitario(ins);
    return `<tr>
      <td><strong>${ins.nome}</strong></td>
      <td class="mono">${brl(ins.custo)}</td>
      <td class="mono">${ins.qtdEmbalagem}</td>
      <td><span class="badge badge-gray">${ins.unidade}</span></td>
      <td class="mono" style="color:var(--accent)">${brl(cu)}/${ins.unidade === 'gramas' || ins.unidade === 'ml' ? ins.unidade === 'ml' ? 'ml' : 'g' : 'un'}</td>
      <td><div class="td-actions">
        <button class="btn btn-sm" onclick="openInsumoModal(${realIdx})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="deleteInsumo(${realIdx})">Remover</button>
      </div></td>
    </tr>`;
  }).join('');

  // Pagination
  const pag = document.getElementById('insumos-pagination');
  if (total <= ITEMS_PER_PAGE) { pag.innerHTML = `<span>${total} itens</span><span></span>`; return; }
  let btns = '';
  for (let p = 1; p <= totalPages; p++) {
    if (totalPages > 8 && p > 2 && p < totalPages - 1 && Math.abs(p - insumosPage) > 1) {
      if (p === 3 || p === totalPages - 2) btns += `<button class="pag-btn" disabled>…</button>`;
      continue;
    }
    btns += `<button class="pag-btn ${p === insumosPage ? 'active' : ''}" onclick="insumosPage=${p};renderInsumos()">${p}</button>`;
  }
  pag.innerHTML = `<span>Mostrando ${start+1}–${Math.min(start+ITEMS_PER_PAGE, total)} de ${total}</span><div class="pag-btns">${btns}</div>`;
}

// ==================== RECEITAS ====================
let receitaIngredientes = [];

function openReceitaModal(idx) {
  receitaIngredientes = [];
  document.getElementById('receita-edit-idx').value = idx !== undefined ? idx : '';
  if (idx !== undefined) {
    const r = receitas[idx];
    document.getElementById('receita-modal-title').textContent = 'Editar receita';
    document.getElementById('receita-nome').value = r.nome;
    document.getElementById('receita-rendimento').value = r.rendimento;
    document.getElementById('receita-custo-fixo').value = r.custoFixo;
    document.getElementById('receita-margem').value = r.margem;
    receitaIngredientes = r.ingredientes.map(i => ({...i}));
  } else {
    document.getElementById('receita-modal-title').textContent = 'Nova receita';
    document.getElementById('receita-nome').value = '';
    document.getElementById('receita-rendimento').value = 1;
    document.getElementById('receita-custo-fixo').value = 5.70;
    document.getElementById('receita-margem').value = 35;
    receitaIngredientes = [{ nomeInsumo: '', quantidade: 0 }];
  }
  renderIngredientesLines();
  calcPricing();
  openModal('modal-receita');
}

function renderIngredientesLines() {
  const container = document.getElementById('ingredientes-lines');
  container.innerHTML = receitaIngredientes.map((ig, i) => `
    <div class="recipe-line">
      <div class="ac-wrap">
        <input type="text" class="ac-input" id="ac-ing-${i}" placeholder="Digite o nome do insumo..." value="${ig.nomeInsumo || ''}" autocomplete="off"
          oninput="acIngFilter(${i}, this.value)"
          onfocus="acIngFilter(${i}, this.value)"
          onblur="setTimeout(()=>acIngClose(${i}),150)"
          onkeydown="acIngKey(event,${i})">
        <div class="ac-dropdown" id="ac-ing-drop-${i}"></div>
      </div>
      <input type="number" placeholder="quantidade" value="${ig.quantidade || ''}" min="0" step="0.1" class="ac-input"
        oninput="receitaIngredientes[${i}].quantidade=parseFloat(this.value)||0;calcPricing()">
      <span class="recipe-cost-display" id="rl-cost-${i}"></span>
      <button onclick="receitaIngredientes.splice(${i},1);renderIngredientesLines();calcPricing()" style="background:none;border:none;cursor:pointer;color:var(--danger);font-size:18px;padding:2px 6px;">×</button>
    </div>
  `).join('');
  calcPricing();
}

function acIngFilter(idx, q) {
  const drop = document.getElementById(`ac-ing-drop-${idx}`);
  const filtered = q.length === 0
    ? insumos.slice(0, 50)
    : insumos.filter(i => i.nome.toLowerCase().includes(q.toLowerCase())).slice(0, 50);
  if (filtered.length === 0) { drop.classList.remove('open'); return; }
  drop.innerHTML = filtered.map(ins =>
    `<div class="ac-option" onmousedown="acIngSelect(${idx},'${ins.nome.replace(/'/g,"\\'")}')">
      ${ins.nome} <span style="color:var(--text3);font-size:11px;margin-left:4px">${brl(ins.custo)}/${ins.qtdEmbalagem}${ins.unidade}</span>
    </div>`
  ).join('');
  drop.classList.add('open');
}

function acIngSelect(idx, nome) {
  receitaIngredientes[idx].nomeInsumo = nome;
  document.getElementById(`ac-ing-${idx}`).value = nome;
  document.getElementById(`ac-ing-drop-${idx}`).classList.remove('open');
  calcPricing();
}

function acIngClose(idx) {
  const drop = document.getElementById(`ac-ing-drop-${idx}`);
  if (drop) drop.classList.remove('open');
}

function acIngKey(e, idx) {
  const drop = document.getElementById(`ac-ing-drop-${idx}`);
  const opts = drop ? drop.querySelectorAll('.ac-option') : [];
  const cur = drop ? drop.querySelector('.highlighted') : null;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    const next = cur ? (cur.nextElementSibling || opts[0]) : opts[0];
    if (cur) cur.classList.remove('highlighted');
    if (next) next.classList.add('highlighted');
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    const prev = cur ? (cur.previousElementSibling || opts[opts.length-1]) : opts[opts.length-1];
    if (cur) cur.classList.remove('highlighted');
    if (prev) prev.classList.add('highlighted');
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (cur) cur.dispatchEvent(new MouseEvent('mousedown'));
  } else if (e.key === 'Escape') {
    acIngClose(idx);
  }
}

function addIngredienteLine() {
  receitaIngredientes.push({ nomeInsumo: '', quantidade: 0 });
  renderIngredientesLines();
}

function calcPricing() {
  receitaIngredientes.forEach((ig, i) => {
    const el = document.getElementById(`rl-cost-${i}`);
    if (!el) return;
    const ins = insumos.find(x => x.nome === ig.nomeInsumo);
    if (ins && ig.quantidade > 0) {
      el.textContent = brl(custoUnitario(ins) * ig.quantidade);
    } else {
      el.textContent = '—';
    }
  });
  const rendimento = parseInt(document.getElementById('receita-rendimento').value) || 1;
  const custoFixo = parseFloat(document.getElementById('receita-custo-fixo').value) || 0;
  const margem = parseFloat(document.getElementById('receita-margem').value) || 35;
  const custoProd = receitaIngredientes.reduce((s, ig) => {
    const ins = insumos.find(x => x.nome === ig.nomeInsumo);
    return ins ? s + custoUnitario(ins) * ig.quantidade : s;
  }, 0);
  const custoUnit = (custoProd / rendimento) + custoFixo;
  const precoFinal = custoUnit / (1 - margem / 100);
  const lucro = precoFinal - custoUnit;
  document.getElementById('ps-custo-prod').textContent = brl(custoProd);
  document.getElementById('ps-custo-fixo').textContent = brl(custoFixo);
  document.getElementById('ps-custo-unit').textContent = brl(custoUnit);
  document.getElementById('ps-preco-final').textContent = brl(precoFinal);
  document.getElementById('ps-lucro').textContent = brl(lucro) + ' (' + (margem).toFixed(1) + '%)';
}

function saveReceita() {
  const nome = document.getElementById('receita-nome').value.trim();
  if (!nome) { toast('Informe o nome do produto'); return; }
  const rendimento = parseInt(document.getElementById('receita-rendimento').value) || 1;
  const custoFixo = parseFloat(document.getElementById('receita-custo-fixo').value) || 5.70;
  const margem = parseFloat(document.getElementById('receita-margem').value) || 35;
  const ingredientes = receitaIngredientes.filter(i => i.nomeInsumo && i.quantidade > 0);
  const receita = { nome, rendimento, custoFixo, margem, ingredientes };
  const idx = document.getElementById('receita-edit-idx').value;
  if (idx !== '') {
    receitas[parseInt(idx)] = receita;
    toast('Receita atualizada!');
  } else {
    receitas.push(receita);
    toast('Receita salva no catálogo!');
  }
  save('erp_receitas', receitas);
  closeModal('modal-receita');
  renderReceitas();
}

function deleteReceita(idx) {
  if (!confirm('Remover esta receita?')) return;
  receitas.splice(idx, 1);
  save('erp_receitas', receitas);
  renderReceitas();
  toast('Receita removida');
}

function renderReceitas() {
  const q = document.getElementById('search-receitas').value.toLowerCase();
  const filtered = receitas.filter(r => r.nome.toLowerCase().includes(q));
  document.getElementById('receitas-count').textContent = `${filtered.length} receitas`;
  const tb = document.getElementById('receitas-tbody');
  if (filtered.length === 0) {
    tb.innerHTML = `<tr><td colspan="8"><div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><p>Nenhuma receita cadastrada. Clique em "Nova receita" para começar.</p></div></td></tr>`;
    return;
  }
  tb.innerHTML = filtered.map((r, i) => {
    const realIdx = receitas.indexOf(r);
    const p = calcPreco(r);
    const margemPct = (p.lucro / p.precoFinal * 100).toFixed(1);
    return `<tr>
      <td><strong>${r.nome}</strong></td>
      <td class="mono">${r.rendimento} un.</td>
      <td class="mono">${brl(p.custoProd)}</td>
      <td class="mono">${brl(p.custoFixo)}</td>
      <td><span class="badge badge-blue">${r.margem}%</span></td>
      <td class="mono" style="color:var(--accent);font-weight:600">${brl(p.precoFinal)}</td>
      <td class="mono" style="color:var(--accent-text)">${brl(p.lucro)}</td>
      <td><div class="td-actions">
        <button class="btn btn-sm" onclick="openReceitaModal(${realIdx})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="deleteReceita(${realIdx})">Remover</button>
      </div></td>
    </tr>`;
  }).join('');
}

// ==================== CATALOGO ====================
function renderCatalogo() {
  const q = document.getElementById('search-catalogo').value.toLowerCase();
  const filtered = receitas.filter(r => r.nome.toLowerCase().includes(q));
  const grid = document.getElementById('catalogo-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg><p>Nenhum produto no catálogo ainda. Crie receitas na aba Receitas.</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map((r, i) => {
    const realIdx = receitas.indexOf(r);
    const p = calcPreco(r);
    const margemPct = (p.lucro / p.precoFinal * 100).toFixed(0);
    return `<div class="catalog-card">
      <div class="catalog-card-name">${r.nome}</div>
      <div class="catalog-card-price">${brl(p.precoFinal)}</div>
      <div class="catalog-card-meta">Rende ${r.rendimento} un. &nbsp;·&nbsp; Lucro: ${brl(p.lucro)}</div>
      <div class="catalog-card-meta" style="margin-top:2px">Margem: <strong>${margemPct}%</strong></div>
      <div class="catalog-card-actions">
        <button class="btn btn-sm" onclick="openReceitaModal(${realIdx})">Editar</button>
      </div>
    </div>`;
  }).join('');
}

// ==================== ESTOQUE ====================
function openEstoqueModal() {
  const sel = document.getElementById('estoque-insumo-sel');
  sel.innerHTML = insumos.map(i => `<option value="${i.nome}">${i.nome}</option>`).join('');
  const first = insumos[0];
  if (first) {
    const est = estoque[first.nome] || { qtd: 0, minimo: 0 };
    document.getElementById('estoque-qtd-atual').value = est.qtd;
    document.getElementById('estoque-minimo').value = est.minimo;
  }
  sel.onchange = function() {
    const est = estoque[this.value] || { qtd: 0, minimo: 0 };
    document.getElementById('estoque-qtd-atual').value = est.qtd;
    document.getElementById('estoque-minimo').value = est.minimo;
  };
  openModal('modal-estoque');
}

function saveEstoque() {
  const nome = document.getElementById('estoque-insumo-sel').value;
  const qtd = parseFloat(document.getElementById('estoque-qtd-atual').value) || 0;
  const minimo = parseFloat(document.getElementById('estoque-minimo').value) || 0;
  estoque[nome] = { qtd, minimo };
  save('erp_estoque', estoque);
  closeModal('modal-estoque');
  renderEstoque();
  toast('Estoque atualizado!');
}

function renderEstoque() {
  const q = document.getElementById('search-estoque').value.toLowerCase();
  const comEstoque = insumos.filter(i => {
    const est = estoque[i.nome];
    return (est && (est.qtd > 0 || est.minimo > 0)) || i.nome.toLowerCase().includes(q);
  }).filter(i => i.nome.toLowerCase().includes(q));
  const tb = document.getElementById('estoque-tbody');
  if (comEstoque.length === 0) {
    tb.innerHTML = `<tr><td colspan="5"><div class="empty-state"><p>Nenhum item com estoque registrado. Clique em "Atualizar estoque" para começar.</p></div></td></tr>`;
    return;
  }
  tb.innerHTML = comEstoque.map(ins => {
    const est = estoque[ins.nome] || { qtd: 0, minimo: 0 };
    const pct = est.minimo > 0 ? Math.min(100, (est.qtd / (est.minimo * 3)) * 100) : (est.qtd > 0 ? 60 : 0);
    const cor = est.qtd === 0 ? '#c0392b' : est.minimo > 0 && est.qtd <= est.minimo ? '#b5601a' : '#2d6a4f';
    const nivel = est.qtd === 0 ? 'sem estoque' : est.minimo > 0 && est.qtd <= est.minimo ? 'baixo' : 'ok';
    const badgeClass = nivel === 'ok' ? 'badge-green' : nivel === 'baixo' ? 'badge-orange' : 'badge-red';
    return `<tr>
      <td><strong>${ins.nome}</strong></td>
      <td class="mono">${est.qtd} ${ins.unidade}</td>
      <td><span class="badge badge-gray">${ins.unidade}</span></td>
      <td><div class="estoque-bar-wrap"><div class="estoque-bar"><div class="estoque-fill" style="width:${pct}%;background:${cor}"></div></div><span class="badge ${badgeClass}" style="white-space:nowrap">${nivel}</span></div></td>
      <td><button class="btn btn-sm" onclick="editEstoqueItem('${ins.nome}')">Atualizar</button></td>
    </tr>`;
  }).join('');
}

function editEstoqueItem(nome) {
  const sel = document.getElementById('estoque-insumo-sel');
  sel.innerHTML = insumos.map(i => `<option value="${i.nome}" ${i.nome === nome ? 'selected' : ''}>${i.nome}</option>`).join('');
  const est = estoque[nome] || { qtd: 0, minimo: 0 };
  document.getElementById('estoque-qtd-atual').value = est.qtd;
  document.getElementById('estoque-minimo').value = est.minimo;
  sel.onchange = function() {
    const e2 = estoque[this.value] || { qtd: 0, minimo: 0 };
    document.getElementById('estoque-qtd-atual').value = e2.qtd;
    document.getElementById('estoque-minimo').value = e2.minimo;
  };
  openModal('modal-estoque');
}

// ==================== PEDIDOS ====================
let pedidoItens = [];

function openPedidoModal(idx) {
  pedidoItens = [];
  document.getElementById('pedido-edit-idx').value = idx !== undefined ? idx : '';
  const hoje = new Date().toISOString().split('T')[0];
  if (idx !== undefined) {
    const p = pedidos[idx];
    document.getElementById('pedido-modal-title').textContent = 'Editar pedido';
    document.getElementById('pedido-cliente').value = p.cliente;
    document.getElementById('pedido-data').value = p.data;
    document.getElementById('pedido-obs').value = p.obs || '';
    document.getElementById('pedido-status').value = p.status;
    pedidoItens = p.itens.map(i => ({...i}));
    document.getElementById('pedido-frete-ativo').checked = !!p.freteAtivo;
    document.getElementById('pedido-frete-valor').value = p.freteValor || 0;
    document.getElementById('pedido-desc-tipo').value = p.descTipo || 'none';
    document.getElementById('pedido-desc-valor').value = p.descValor || 0;
  } else {
    document.getElementById('pedido-modal-title').textContent = 'Novo pedido';
    document.getElementById('pedido-cliente').value = '';
    document.getElementById('pedido-data').value = hoje;
    document.getElementById('pedido-obs').value = '';
    document.getElementById('pedido-status').value = 'preparando';
    pedidoItens = [{ nomeProduto: '', quantidade: 1, precoUnit: 0 }];
    document.getElementById('pedido-frete-ativo').checked = false;
    document.getElementById('pedido-frete-valor').value = 0;
    document.getElementById('pedido-desc-tipo').value = 'none';
    document.getElementById('pedido-desc-valor').value = 0;
  }
  renderPedidoLines();
  calcPedidoTotal();
  openModal('modal-pedido');
}

function renderPedidoLines() {
  const container = document.getElementById('pedido-lines');
  container.innerHTML = pedidoItens.map((it, i) => `
    <div style="display:grid;grid-template-columns:1fr 90px 100px auto;gap:8px;align-items:center;margin-bottom:8px;">
      <div class="ac-wrap">
        <input type="text" class="ac-input" id="ac-ped-${i}" placeholder="Digite o produto..." value="${it.nomeProduto || ''}" autocomplete="off"
          oninput="acPedFilter(${i}, this.value)"
          onfocus="acPedFilter(${i}, this.value)"
          onblur="setTimeout(()=>acPedClose(${i}),150)"
          onkeydown="acPedKey(event,${i})">
        <div class="ac-dropdown" id="ac-ped-drop-${i}"></div>
      </div>
      <input type="number" value="${it.quantidade}" min="1" class="ac-input"
        oninput="pedidoItens[${i}].quantidade=parseInt(this.value)||1;calcPedidoTotal()">
      <input type="number" value="${it.precoUnit || ''}" placeholder="R$" step="0.01" class="ac-input"
        oninput="pedidoItens[${i}].precoUnit=parseFloat(this.value)||0;calcPedidoTotal()">
      <button onclick="pedidoItens.splice(${i},1);renderPedidoLines();calcPedidoTotal()" style="background:none;border:none;cursor:pointer;color:var(--danger);font-size:18px;padding:2px 6px;">×</button>
    </div>
  `).join('');
  calcPedidoTotal();
}

function acPedFilter(idx, q) {
  const drop = document.getElementById(`ac-ped-drop-${idx}`);
  const filtered = q.length === 0
    ? receitas.slice(0, 40)
    : receitas.filter(r => r.nome.toLowerCase().includes(q.toLowerCase())).slice(0, 40);
  if (filtered.length === 0) { drop.classList.remove('open'); return; }
  drop.innerHTML = filtered.map(r => {
    const p = calcPreco(r);
    return `<div class="ac-option" onmousedown="acPedSelect(${idx},'${r.nome.replace(/'/g,"\\'")}',${p.precoFinal.toFixed(2)})">
      ${r.nome} <span style="color:var(--accent);font-size:11px;margin-left:4px;font-weight:500">${brl(p.precoFinal)}</span>
    </div>`;
  }).join('');
  drop.classList.add('open');
}

function acPedSelect(idx, nome, preco) {
  pedidoItens[idx].nomeProduto = nome;
  pedidoItens[idx].precoUnit = preco;
  document.getElementById(`ac-ped-${idx}`).value = nome;
  document.getElementById(`ac-ped-drop-${idx}`).classList.remove('open');
  renderPedidoLines();
  calcPedidoTotal();
}

function acPedClose(idx) {
  const drop = document.getElementById(`ac-ped-drop-${idx}`);
  if (drop) drop.classList.remove('open');
}

function acPedKey(e, idx) {
  const drop = document.getElementById(`ac-ped-drop-${idx}`);
  const opts = drop ? drop.querySelectorAll('.ac-option') : [];
  const cur = drop ? drop.querySelector('.highlighted') : null;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    const next = cur ? (cur.nextElementSibling || opts[0]) : opts[0];
    if (cur) cur.classList.remove('highlighted');
    if (next) next.classList.add('highlighted');
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    const prev = cur ? (cur.previousElementSibling || opts[opts.length-1]) : opts[opts.length-1];
    if (cur) cur.classList.remove('highlighted');
    if (prev) prev.classList.add('highlighted');
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (cur) cur.dispatchEvent(new MouseEvent('mousedown'));
  } else if (e.key === 'Escape') {
    acPedClose(idx);
  }
}

function addPedidoLine() {
  pedidoItens.push({ nomeProduto: '', quantidade: 1, precoUnit: 0 });
  renderPedidoLines();
}

function calcPedidoTotal() {
  const subtotal = pedidoItens.reduce((s, it) => s + (it.precoUnit * it.quantidade), 0);
  const freteAtivo = document.getElementById('pedido-frete-ativo').checked;
  const freteValor = freteAtivo ? (parseFloat(document.getElementById('pedido-frete-valor').value) || 0) : 0;
  const descTipo = document.getElementById('pedido-desc-tipo').value;
  const descValor = parseFloat(document.getElementById('pedido-desc-valor').value) || 0;
  let desconto = 0;
  if (descTipo === 'pct') desconto = subtotal * (descValor / 100);
  else if (descTipo === 'val') desconto = descValor;
  const total = Math.max(0, subtotal - desconto + freteValor);
  const lucroBase = pedidoItens.reduce((s, it) => {
    const r = receitas.find(x => x.nome === it.nomeProduto);
    if (!r) return s;
    const p = calcPreco(r);
    return s + p.lucro * it.quantidade;
  }, 0);
  const lucro = lucroBase - desconto + freteValor;
  const subtotalEl = document.getElementById('pedido-subtotal');
  if (subtotalEl) subtotalEl.textContent = brl(subtotal);
  document.getElementById('pedido-total').textContent = brl(total);
  document.getElementById('pedido-lucro').textContent = brl(lucro);
}

function savePedido() {
  const cliente = document.getElementById('pedido-cliente').value.trim();
  if (!cliente) { toast('Informe o nome do cliente'); return; }
  const data = document.getElementById('pedido-data').value;
  const obs = document.getElementById('pedido-obs').value;
  const status = document.getElementById('pedido-status').value;
  const itens = pedidoItens.filter(it => it.nomeProduto && it.quantidade > 0);
  if (itens.length === 0) { toast('Adicione ao menos um produto'); return; }
  const freteAtivo = document.getElementById('pedido-frete-ativo').checked;
  const freteValor = freteAtivo ? (parseFloat(document.getElementById('pedido-frete-valor').value) || 0) : 0;
  const descTipo = document.getElementById('pedido-desc-tipo').value;
  const descValor = parseFloat(document.getElementById('pedido-desc-valor').value) || 0;
  let desconto = 0;
  if (descTipo === 'pct') desconto = itens.reduce((s,it) => s + it.precoUnit*it.quantidade, 0) * (descValor/100);
  else if (descTipo === 'val') desconto = descValor;
  const subtotal = itens.reduce((s, it) => s + it.precoUnit * it.quantidade, 0);
  const total = Math.max(0, subtotal - desconto + freteValor);
  const lucroBase = itens.reduce((s, it) => {
    const r = receitas.find(x => x.nome === it.nomeProduto);
    if (!r) return s;
    const p = calcPreco(r);
    return s + p.lucro * it.quantidade;
  }, 0);
  const lucro = lucroBase - desconto + freteValor;
  const pedido = { cliente, data, obs, status, itens, total, lucro, freteAtivo, freteValor, descTipo, descValor };
  const idx = document.getElementById('pedido-edit-idx').value;
  if (idx !== '') {
    pedidos[parseInt(idx)] = pedido;
    toast('Pedido atualizado!');
  } else {
    pedidos.unshift(pedido);
    toast('Pedido registrado!');
  }
  save('erp_pedidos', pedidos);
  closeModal('modal-pedido');
  renderPedidos();
}

function updateStatus(idx, status) {
  pedidos[idx].status = status;
  save('erp_pedidos', pedidos);
  renderPedidos();
  toast('Status atualizado para: ' + status);
}

function deletePedido(idx) {
  if (!confirm('Remover este pedido?')) return;
  pedidos.splice(idx, 1);
  save('erp_pedidos', pedidos);
  renderPedidos();
  toast('Pedido removido');
}

function renderPedidos() {
  const q = document.getElementById('search-pedidos').value.toLowerCase();
  const statusFilter = document.getElementById('filter-status').value;
  const filtered = pedidos.filter(p => {
    return p.cliente.toLowerCase().includes(q) &&
      (!statusFilter || p.status === statusFilter);
  });

  // stats
  const total = pedidos.reduce((s, p) => s + (p.total || 0), 0);
  const lucroTotal = pedidos.reduce((s, p) => s + (p.lucro || 0), 0);
  const ativos = pedidos.filter(p => p.status === 'preparando' || p.status === 'pronto').length;
  document.getElementById('pedidos-stats').innerHTML = `
    <div class="stat-card"><div class="stat-label">Total pedidos</div><div class="stat-value">${pedidos.length}</div></div>
    <div class="stat-card"><div class="stat-label">Em aberto</div><div class="stat-value orange">${ativos}</div></div>
    <div class="stat-card"><div class="stat-label">Receita total</div><div class="stat-value green">${brl(total)}</div></div>
    <div class="stat-card"><div class="stat-label">Lucro total</div><div class="stat-value green">${brl(lucroTotal)}</div></div>
  `;

  document.getElementById('pedidos-count').textContent = `${filtered.length} pedidos`;
  const tb = document.getElementById('pedidos-tbody');
  if (filtered.length === 0) {
    tb.innerHTML = `<tr><td colspan="8"><div class="empty-state"><p>Nenhum pedido encontrado.</p></div></td></tr>`;
    return;
  }
  tb.innerHTML = filtered.map((p, fi) => {
    const realIdx = pedidos.indexOf(p);
    const statusOptions = ['preparando','pronto','entregue','cancelado'];
    const statusLabels = { preparando: '⏳ Preparando', pronto: '✅ Pronto', entregue: '📦 Entregue', cancelado: '❌ Cancelado' };
    const itensDesc = p.itens.map(it => `${it.nomeProduto} (${it.quantidade}x)`).join(', ');
    return `<tr>
      <td class="mono" style="color:var(--text3)">#${String(realIdx+1).padStart(3,'0')}</td>
      <td><strong>${p.cliente}</strong>${p.obs ? `<br><span style="font-size:11px;color:var(--text3)">${p.obs}</span>` : ''}</td>
      <td style="color:var(--text2);font-size:12.5px">${p.data ? p.data.split('-').reverse().join('/') : '—'}</td>
      <td style="font-size:12px;color:var(--text2);max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${itensDesc}">${itensDesc}</td>
      <td class="mono" style="font-weight:600">${brl(p.total)}</td>
      <td class="mono" style="color:var(--accent)">${brl(p.lucro)}</td>
      <td>
        <select class="status-pill ${p.status}" onchange="updateStatus(${realIdx},this.value)" style="border:none;font-family:inherit;font-size:11.5px;font-weight:500;cursor:pointer;padding:4px 10px;border-radius:20px;outline:none;">
          ${statusOptions.map(s => `<option value="${s}" ${s===p.status?'selected':''}>${statusLabels[s]}</option>`).join('')}
        </select>
      </td>
      <td><div class="td-actions">
        <button class="btn btn-sm" onclick="openPedidoModal(${realIdx})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="deletePedido(${realIdx})">×</button>
      </div></td>
    </tr>`;
  }).join('');
}

// ==================== RELATORIO ====================
function renderRelatorio() {
  const pedidosValidos = pedidos.filter(p => p.status !== 'cancelado');
  const totalReceita = pedidosValidos.reduce((s, p) => s + (p.total || 0), 0);
  const totalLucro = pedidosValidos.reduce((s, p) => s + (p.lucro || 0), 0);
  const margemMedia = totalReceita > 0 ? (totalLucro / totalReceita * 100).toFixed(1) : 0;
  const entregues = pedidos.filter(p => p.status === 'entregue').length;
  const ticketMedio = pedidosValidos.length > 0 ? (totalReceita / pedidosValidos.length) : 0;

  document.getElementById('relatorio-stats').innerHTML = `
    <div class="stat-card"><div class="stat-label">Receita total</div><div class="stat-value green">${brl(totalReceita)}</div></div>
    <div class="stat-card"><div class="stat-label">Lucro total</div><div class="stat-value green">${brl(totalLucro)}</div></div>
    <div class="stat-card"><div class="stat-label">Margem média</div><div class="stat-value">${margemMedia}%</div></div>
    <div class="stat-card"><div class="stat-label">Ticket médio geral</div><div class="stat-value">${brl(ticketMedio)}</div></div>
    <div class="stat-card"><div class="stat-label">Pedidos entregues</div><div class="stat-value">${entregues}</div></div>
  `;

  // Produto map
  const prodMap = {};
  pedidosValidos.forEach(p => {
    p.itens.forEach(it => {
      if (!prodMap[it.nomeProduto]) prodMap[it.nomeProduto] = { qtd: 0, receita: 0, lucro: 0 };
      prodMap[it.nomeProduto].qtd += it.quantidade;
      prodMap[it.nomeProduto].receita += it.precoUnit * it.quantidade;
      const r = receitas.find(x => x.nome === it.nomeProduto);
      if (r) {
        const pp = calcPreco(r);
        prodMap[it.nomeProduto].lucro += pp.lucro * it.quantidade;
      }
    });
  });

  const sorted = Object.entries(prodMap).sort((a, b) => b[1].receita - a[1].receita);
  const maxLucro = sorted.length > 0 ? Math.max(...sorted.map(e => e[1].lucro)) : 1;

  // Tabela lucro por produto
  const tb = document.getElementById('relatorio-tbody');
  if (sorted.length === 0) {
    tb.innerHTML = `<tr><td colspan="6"><div class="empty-state"><p>Nenhum pedido registrado ainda.</p></div></td></tr>`;
  } else {
    tb.innerHTML = sorted.map(([nome, d]) => {
      const margem = d.receita > 0 ? (d.lucro / d.receita * 100).toFixed(1) : '0.0';
      const barW = maxLucro > 0 ? Math.round((d.lucro / maxLucro) * 110) : 0;
      return `<tr>
        <td><strong>${nome}</strong></td>
        <td class="mono">${d.qtd}</td>
        <td class="mono">${brl(d.receita)}</td>
        <td class="mono" style="color:var(--accent)">${brl(d.lucro)}</td>
        <td><span class="badge badge-green">${margem}%</span></td>
        <td><div class="profit-bar" style="width:${barW}px"></div></td>
      </tr>`;
    }).join('');
  }

  // ---- CURVA ABC ----
  const receitaTotal = sorted.reduce((s, [,d]) => s + d.receita, 0);
  let acum = 0;
  const abc = sorted.map(([nome, d]) => {
    acum += d.receita;
    const pct = receitaTotal > 0 ? acum / receitaTotal : 0;
    const classe = pct <= 0.70 ? 'A' : pct <= 0.90 ? 'B' : 'C';
    return { nome, receita: d.receita, pct: d.receita / (receitaTotal || 1), classe };
  });

  const abcColors = { A: { bg:'var(--accent-light)', text:'var(--accent-text)', border:'#a8d5bc' }, B: { bg:'var(--warning-light)', text:'var(--warning)', border:'#f5d0b0' }, C: { bg:'var(--surface2)', text:'var(--text2)', border:'var(--border2)' } };
  const abcDesc = { A: 'Campeões de receita — prioridade máxima', B: 'Produtos importantes — manter foco', C: 'Baixa contribuição — avaliar estratégia' };

  const abcEl = document.getElementById('abc-content');
  if (abc.length === 0) {
    abcEl.innerHTML = `<div class="empty-state"><p>Nenhum dado disponível.</p></div>`;
  } else {
    const grupos = { A: [], B: [], C: [] };
    abc.forEach(item => grupos[item.classe].push(item));
    abcEl.innerHTML = ['A','B','C'].map(cls => {
      const g = grupos[cls];
      if (g.length === 0) return '';
      const col = abcColors[cls];
      const receitaGrupo = g.reduce((s, i) => s + i.receita, 0);
      const pctGrupo = receitaTotal > 0 ? (receitaGrupo / receitaTotal * 100).toFixed(0) : 0;
      return `<div style="margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
          <span style="background:${col.bg};color:${col.text};border:1px solid ${col.border};padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600">Classe ${cls}</span>
          <span style="font-size:12px;color:var(--text2)">${pctGrupo}% da receita · ${g.length} produto${g.length>1?'s':''}</span>
        </div>
        <div style="font-size:11.5px;color:var(--text3);margin-bottom:6px">${abcDesc[cls]}</div>
        ${g.map(item => `
          <div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--border)">
            <div style="flex:1;font-size:13px;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${item.nome}</div>
            <div style="font-size:12px;font-family:'DM Mono',monospace;color:var(--text2)">${brl(item.receita)}</div>
            <div style="font-size:11px;color:var(--text3);min-width:36px;text-align:right">${(item.pct*100).toFixed(0)}%</div>
          </div>`).join('')}
      </div>`;
    }).join('');
  }

  // ---- TICKET MÉDIO POR CLIENTE ----
  const clienteMap = {};
  pedidosValidos.forEach(p => {
    if (!clienteMap[p.cliente]) clienteMap[p.cliente] = { pedidos: 0, total: 0 };
    clienteMap[p.cliente].pedidos++;
    clienteMap[p.cliente].total += p.total || 0;
  });
  const clientes = Object.entries(clienteMap).sort((a, b) => b[1].total - a[1].total);
  const ticketEl = document.getElementById('ticket-content');
  if (clientes.length === 0) {
    ticketEl.innerHTML = `<div class="empty-state"><p>Nenhum dado disponível.</p></div>`;
  } else {
    const maxTotal = clientes[0][1].total || 1;
    ticketEl.innerHTML = `<table style="width:100%;font-size:13px">
      <thead><tr>
        <th style="padding:6px 8px;text-align:left;font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.4px;font-weight:600;border-bottom:1px solid var(--border)">Cliente</th>
        <th style="padding:6px 8px;text-align:right;font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.4px;font-weight:600;border-bottom:1px solid var(--border)">Pedidos</th>
        <th style="padding:6px 8px;text-align:right;font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.4px;font-weight:600;border-bottom:1px solid var(--border)">Total gasto</th>
        <th style="padding:6px 8px;text-align:right;font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.4px;font-weight:600;border-bottom:1px solid var(--border)">Ticket médio</th>
      </tr></thead>
      <tbody>
      ${clientes.map(([nome, d]) => {
        const ticket = d.total / d.pedidos;
        const barW = Math.round((d.total / maxTotal) * 60);
        return `<tr>
          <td style="padding:7px 8px;border-bottom:1px solid var(--border)"><strong>${nome}</strong></td>
          <td style="padding:7px 8px;text-align:right;border-bottom:1px solid var(--border);color:var(--text2)">${d.pedidos}</td>
          <td style="padding:7px 8px;text-align:right;border-bottom:1px solid var(--border);font-family:'DM Mono',monospace;color:var(--accent)">${brl(d.total)}
            <span style="display:inline-block;height:6px;width:${barW}px;background:var(--accent-light);border-radius:3px;margin-left:6px;vertical-align:middle"></span>
          </td>
          <td style="padding:7px 8px;text-align:right;border-bottom:1px solid var(--border);font-family:'DM Mono',monospace;font-weight:500">${brl(ticket)}</td>
        </tr>`;
      }).join('')}
      </tbody>
    </table>`;
  }
}

// ==================== DASHBOARD ====================
function renderDashboard() {
  const totalReceita = pedidos.filter(p => p.status !== 'cancelado').reduce((s, p) => s + (p.total || 0), 0);
  const totalLucro = pedidos.filter(p => p.status !== 'cancelado').reduce((s, p) => s + (p.lucro || 0), 0);
  const ativos = pedidos.filter(p => p.status === 'preparando' || p.status === 'pronto').length;
  const alertas = Object.entries(estoque).filter(([nome, est]) => est.minimo > 0 && est.qtd <= est.minimo).length;

  document.getElementById('dashboard-stats').innerHTML = `
    <div class="stat-card"><div class="stat-label">Insumos cadastrados</div><div class="stat-value">${insumos.length}</div></div>
    <div class="stat-card"><div class="stat-label">Receitas no catálogo</div><div class="stat-value">${receitas.length}</div></div>
    <div class="stat-card"><div class="stat-label">Pedidos em aberto</div><div class="stat-value orange">${ativos}</div></div>
    <div class="stat-card"><div class="stat-label">Receita acumulada</div><div class="stat-value green">${brl(totalReceita)}</div></div>
    <div class="stat-card"><div class="stat-label">Lucro acumulado</div><div class="stat-value green">${brl(totalLucro)}</div></div>
    ${alertas > 0 ? `<div class="stat-card" style="border-color:#f5d0b0"><div class="stat-label" style="color:var(--warning)">⚠ Alertas de estoque</div><div class="stat-value orange">${alertas}</div></div>` : ''}
  `;

  const recent = pedidos.slice(0, 5);
  const div = document.getElementById('dashboard-orders');
  if (recent.length === 0) {
    div.innerHTML = `<div class="empty-state"><p>Nenhum pedido registrado ainda.</p></div>`;
    return;
  }
  div.innerHTML = `<table><thead><tr><th>#</th><th>Cliente</th><th>Data</th><th>Total</th><th>Status</th></tr></thead><tbody>` +
    recent.map((p, i) => `<tr>
      <td class="mono" style="color:var(--text3)">#${String(i+1).padStart(3,'0')}</td>
      <td><strong>${p.cliente}</strong></td>
      <td style="color:var(--text2);font-size:12.5px">${p.data ? p.data.split('-').reverse().join('/') : '—'}</td>
      <td class="mono">${brl(p.total)}</td>
      <td><span class="status-pill ${p.status}">${{preparando:'⏳ Preparando',pronto:'✅ Pronto',entregue:'📦 Entregue',cancelado:'❌ Cancelado'}[p.status]}</span></td>
    </tr>`).join('') + `</tbody></table>`;
}

// ==================== INIT ====================
renderDashboard();