// Banco de palabras para Guess Up — dividido en easy / medium / hard por categoría
const CATEGORIES = {
  animales: {
    name: 'Animales',
    emoji: '🦁',
    color: '#f59e0b',
    easy:   ['Elefante','Jirafa','Canguro','Pingüino','Delfín','Tiburón','Águila','Mono','León','Tigre','Caballo','Vaca','Cerdo','Gallina','Pato','Conejo','Tortuga'],
    medium: ['Serpiente','Cocodrilo','Gorila','Oso panda','Koala','Murciélago','Búho','Flamenco','Pulpo','Ardilla','Lobo','Zorro','Camello','Avestruz','Pavo real','Caracol','Abeja'],
    hard:   ['Mariposa','Araña','Hormiga','Cangrejo','Ballena','Foca','Hipopótamo','Rinoceronte','Cebra','Hiena','Castor','Mapache','Camaleón','Loro','Medusa','Erizo']
  },
  peliculas: {
    name: 'Películas y Series',
    emoji: '🎬',
    color: '#8b5cf6',
    easy:   ['Titanic','Star Wars','Harry Potter','Frozen','El Rey León','Toy Story','Shrek','Spider-Man','Batman','Buscando a Nemo','Los Simpson','Bob Esponja','La Sirenita','Aladdín','Mulán','Kung Fu Panda'],
    medium: ['El Padrino','El Señor de los Anillos','Jurassic Park','Matrix','Piratas del Caribe','Superman','Los Vengadores','Up','Los Increíbles','Coco','Avatar','Regreso al Futuro','Indiana Jones','La Casa de Papel','Juego de Tronos','Friends','Madagascar'],
    hard:   ['Rocky','Terminator','James Bond','Rambo','Tiburón','E.T.','Forrest Gump','Gladiator','Stranger Things','Breaking Bad','Doctor Who','Sherlock','Narcos','Cars','El Chavo del 8']
  },
  famosos: {
    name: 'Famosos',
    emoji: '⭐',
    color: '#ec4899',
    easy:   ['Lionel Messi','Cristiano Ronaldo','Shakira','Michael Jackson','Elvis Presley','Madonna','Beyoncé','Taylor Swift','Albert Einstein','Mickey Mouse','Mario Bros','Pikachu','Homer Simpson','Maradona','Pelé','Papá Noel'],
    medium: ['Bad Bunny','Rosalía','Pablo Picasso','Leonardo da Vinci','Frida Kahlo','Charlie Chaplin','Marilyn Monroe','Brad Pitt','Angelina Jolie','Leonardo DiCaprio','Will Smith','Jackie Chan','Bruce Lee','Mr. Bean','Rafa Nadal','Fernando Alonso'],
    hard:   ['Napoleón','Cleopatra','Cristóbal Colón','Don Quijote','Drácula','Los Reyes Magos','Superlópez','Pau Gasol','Usain Bolt','Michael Jordan','Freddie Mercury','Elvis Crespo','Julio Iglesias','Enrique Iglesias','Penélope Cruz']
  },
  comida: {
    name: 'Comida y Bebida',
    emoji: '🍕',
    color: '#ef4444',
    easy:   ['Pizza','Hamburguesa','Paella','Sushi','Tacos','Espaguetis','Churros','Helado','Donut','Palomitas','Patatas fritas','Chocolate','Fresa','Sandía','Plátano','Café','Galletas'],
    medium: ['Tortilla de patatas','Lasaña','Croquetas','Gazpacho','Tarta de queso','Hot dog','Ensalada','Sopa','Ceviche','Empanada','Burrito','Kebab','Ramen','Croissant','Pan con tomate','Aguacate','Yogur'],
    hard:   ['Jamón','Queso','Piña','Limón','Coco','Mango','Zumo de naranja','Batido','Horchata','Limonada','Té','Macarrones','Salchichón','Miel','Magdalena']
  },
  deportes: {
    name: 'Deportes',
    emoji: '⚽',
    color: '#22c55e',
    easy:   ['Fútbol','Baloncesto','Tenis','Natación','Ciclismo','Atletismo','Boxeo','Golf','Voleibol','Surf','Esquí','Patinaje','Yoga','Maratón','Fórmula 1','Ajedrez','Skate'],
    medium: ['Karate','Judo','Esgrima','Pádel','Ping-pong','Balonmano','Rugby','Béisbol','Hockey','Snowboard','Escalada','Senderismo','Pilates','Remo','Waterpolo','Motociclismo','Equitación'],
    hard:   ['Gimnasia rítmica','Salto de altura','Salto con pértiga','Triatlón','Piragüismo','Vela','Buceo','Tiro con arco','Halterofilia','Lucha libre','Dardos','Billar','Bolos','Petanca','Parkour','Bádminton']
  },
  profesiones: {
    name: 'Profesiones',
    emoji: '👨‍🚒',
    color: '#3b82f6',
    easy:   ['Médico','Enfermero','Bombero','Policía','Profesor','Cocinero','Camarero','Piloto','Astronauta','Veterinario','Dentista','Actor','Cantante','Payaso','Pescador','Agricultor','Detective'],
    medium: ['Peluquero','Carpintero','Fontanero','Electricista','Mecánico','Azafata','Científico','Cirujano','Abogado','Juez','Arquitecto','Pintor','Fotógrafo','Periodista','Bailarín','Músico','Taxista'],
    hard:   ['Escultor','DJ','Mago','Domador','Jardinero','Panadero','Carnicero','Frutero','Cartero','Bibliotecario','Socorrista','Árbitro','Entrenador','Programador','Youtuber','Espía']
  },
  lugares: {
    name: 'Lugares del Mundo',
    emoji: '🌍',
    color: '#06b6d4',
    easy:   ['París','Torre Eiffel','Nueva York','Londres','Roma','Coliseo','Egipto','Pirámides','Japón','Brasil','Machu Picchu','Madrid','Barcelona','Sagrada Familia','Hawái','Las Vegas','Australia'],
    medium: ['Estatua de la Libertad','Big Ben','China','Muralla China','Monte Fuji','India','Taj Mahal','Cristo Redentor','Desierto del Sahara','Polo Norte','Amazonas','Hollywood','Sevilla','Granada','La Alhambra','México','Cancún'],
    hard:   ['Islas Canarias','Ibiza','Cuba','Caribe','Venecia','Torre de Pisa','Grecia','Atenas','Moscú','Rusia','África','Antártida','Everest','Gran Cañón','Niágara','Estonia']
  },
  objetos: {
    name: 'Objetos Cotidianos',
    emoji: '🪑',
    color: '#a3e635',
    easy:   ['Paraguas','Cepillo de dientes','Escoba','Lavadora','Nevera','Microondas','Sartén','Tijeras','Martillo','Espejo','Manta','Gafas','Mochila','Maleta','Cartera','Llaves','Móvil'],
    medium: ['Secador de pelo','Plancha','Aspiradora','Tostadora','Batidora','Destornillador','Taladro','Linterna','Almohada','Despertador','Reloj de pared','Gafas de sol','Auriculares','Televisión','Mando a distancia','Ordenador','Cámara de fotos'],
    hard:   ['Velas','Ratón','Teclado','Impresora','Bombilla','Enchufe','Ventilador','Silla','Sofá','Escalera','Cortina','Florero','Cuadro','Peine','Termómetro','Tirita']
  },
  mimica: {
    name: 'Mímica y Acciones',
    emoji: '🎭',
    color: '#f97316',
    easy:   ['Bailar flamenco','Nadar a crol','Montar en bici','Conducir un coche','Tocar la guitarra','Dormir y roncar','Estornudar','Bostezar','Llorar de risa','Pasear al perro','Soplar las velas','Cepillarse los dientes','Hacer el moonwalk','Boxear','Pescar','Hacer yoga'],
    medium: ['Planchar la ropa','Cocinar una tortilla','Levantar pesas','Tocar el piano','Tocar la batería','Cantar ópera','Esquiar','Patinar sobre hielo','Saltar a la comba','Jugar al tenis','Lanzar a canasta','Marcar un gol','Sacar una foto','Maquillarse','Afeitarse','Tener hipo','Regar las plantas'],
    hard:   ['Hacer malabares','Caminar por la cuerda floja','Escalar una montaña','Comer espaguetis','Beber sopa caliente','Abrir un regalo','Barrer el suelo','Limpiar cristales','Hacer la cama','Poner gasolina','Aparcar el coche','Esperar el autobús','Subir escaleras','Caminar como un robot','Andar a la pata coja','Remar']
  }
};
