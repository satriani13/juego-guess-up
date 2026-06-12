// Banco de palabras original para Guess Up (réplica)
const CATEGORIES = {
  animales: {
    name: 'Animales',
    emoji: '🦁',
    color: '#f59e0b',
    words: [
      'Elefante', 'Jirafa', 'Canguro', 'Pingüino', 'Delfín', 'Tiburón', 'Águila',
      'Serpiente', 'Cocodrilo', 'Mono', 'Gorila', 'León', 'Tigre', 'Oso panda',
      'Koala', 'Murciélago', 'Búho', 'Flamenco', 'Pulpo', 'Medusa', 'Caballo',
      'Vaca', 'Cerdo', 'Gallina', 'Pato', 'Conejo', 'Erizo', 'Ardilla', 'Lobo',
      'Zorro', 'Camello', 'Avestruz', 'Pavo real', 'Tortuga', 'Caracol', 'Abeja',
      'Mariposa', 'Araña', 'Hormiga', 'Cangrejo', 'Ballena', 'Foca', 'Hipopótamo',
      'Rinoceronte', 'Cebra', 'Hiena', 'Castor', 'Mapache', 'Camaleón', 'Loro'
    ]
  },
  peliculas: {
    name: 'Películas y Series',
    emoji: '🎬',
    color: '#8b5cf6',
    words: [
      'Titanic', 'El Padrino', 'Star Wars', 'Harry Potter', 'El Señor de los Anillos',
      'Jurassic Park', 'Matrix', 'Frozen', 'El Rey León', 'Toy Story', 'Shrek',
      'Piratas del Caribe', 'Spider-Man', 'Batman', 'Superman', 'Los Vengadores',
      'Buscando a Nemo', 'Up', 'Los Increíbles', 'Coco', 'Avatar', 'Rocky',
      'Terminator', 'Regreso al Futuro', 'Indiana Jones', 'James Bond', 'Rambo',
      'Tiburón', 'E.T.', 'Forrest Gump', 'Gladiator', 'La Casa de Papel',
      'Juego de Tronos', 'Los Simpson', 'Friends', 'Stranger Things', 'Breaking Bad',
      'El Chavo del 8', 'Bob Esponja', 'Doctor Who', 'Sherlock', 'Narcos',
      'La Sirenita', 'Aladdín', 'Mulán', 'Kung Fu Panda', 'Madagascar', 'Cars'
    ]
  },
  famosos: {
    name: 'Famosos',
    emoji: '⭐',
    color: '#ec4899',
    words: [
      'Lionel Messi', 'Cristiano Ronaldo', 'Shakira', 'Bad Bunny', 'Rosalía',
      'Michael Jackson', 'Elvis Presley', 'Madonna', 'Beyoncé', 'Taylor Swift',
      'Albert Einstein', 'Pablo Picasso', 'Leonardo da Vinci', 'Frida Kahlo',
      'Charlie Chaplin', 'Marilyn Monroe', 'Brad Pitt', 'Angelina Jolie',
      'Leonardo DiCaprio', 'Will Smith', 'Jackie Chan', 'Bruce Lee', 'Mr. Bean',
      'Napoleón', 'Cleopatra', 'Cristóbal Colón', 'Don Quijote', 'Drácula',
      'Papá Noel', 'Los Reyes Magos', 'Superlópez', 'Mickey Mouse', 'Mario Bros',
      'Pikachu', 'Homer Simpson', 'Rafa Nadal', 'Fernando Alonso', 'Pau Gasol',
      'Usain Bolt', 'Michael Jordan', 'Maradona', 'Pelé', 'Freddie Mercury',
      'Elvis Crespo', 'Julio Iglesias', 'Enrique Iglesias', 'Penélope Cruz'
    ]
  },
  comida: {
    name: 'Comida y Bebida',
    emoji: '🍕',
    color: '#ef4444',
    words: [
      'Pizza', 'Hamburguesa', 'Paella', 'Tortilla de patatas', 'Sushi', 'Tacos',
      'Espaguetis', 'Lasaña', 'Croquetas', 'Gazpacho', 'Churros', 'Helado',
      'Tarta de queso', 'Donut', 'Palomitas', 'Patatas fritas', 'Hot dog',
      'Ensalada', 'Sopa', 'Ceviche', 'Empanada', 'Burrito', 'Kebab', 'Ramen',
      'Croissant', 'Pan con tomate', 'Jamón', 'Queso', 'Chocolate', 'Fresa',
      'Sandía', 'Piña', 'Plátano', 'Aguacate', 'Limón', 'Coco', 'Mango',
      'Café', 'Zumo de naranja', 'Batido', 'Horchata', 'Limonada', 'Té',
      'Macarrones', 'Salchichón', 'Yogur', 'Miel', 'Galletas', 'Magdalena'
    ]
  },
  deportes: {
    name: 'Deportes',
    emoji: '⚽',
    color: '#22c55e',
    words: [
      'Fútbol', 'Baloncesto', 'Tenis', 'Natación', 'Ciclismo', 'Atletismo',
      'Boxeo', 'Karate', 'Judo', 'Esgrima', 'Golf', 'Pádel', 'Ping-pong',
      'Voleibol', 'Balonmano', 'Rugby', 'Béisbol', 'Hockey', 'Surf', 'Esquí',
      'Snowboard', 'Patinaje', 'Escalada', 'Senderismo', 'Yoga', 'Pilates',
      'Gimnasia rítmica', 'Salto de altura', 'Salto con pértiga', 'Maratón',
      'Triatlón', 'Remo', 'Piragüismo', 'Vela', 'Buceo', 'Waterpolo',
      'Tiro con arco', 'Halterofilia', 'Lucha libre', 'Motociclismo',
      'Fórmula 1', 'Equitación', 'Ajedrez', 'Dardos', 'Billar', 'Bolos',
      'Petanca', 'Parkour', 'Skate', 'Bádminton'
    ]
  },
  profesiones: {
    name: 'Profesiones',
    emoji: '👨‍🚒',
    color: '#3b82f6',
    words: [
      'Médico', 'Enfermero', 'Bombero', 'Policía', 'Profesor', 'Cocinero',
      'Camarero', 'Peluquero', 'Carpintero', 'Fontanero', 'Electricista',
      'Mecánico', 'Piloto', 'Azafata', 'Astronauta', 'Científico', 'Veterinario',
      'Dentista', 'Cirujano', 'Abogado', 'Juez', 'Arquitecto', 'Pintor',
      'Escultor', 'Fotógrafo', 'Periodista', 'Actor', 'Cantante', 'Bailarín',
      'Músico', 'DJ', 'Payaso', 'Mago', 'Domador', 'Pescador', 'Agricultor',
      'Jardinero', 'Panadero', 'Carnicero', 'Frutero', 'Taxista', 'Cartero',
      'Bibliotecario', 'Socorrista', 'Árbitro', 'Entrenador', 'Programador',
      'Youtuber', 'Detective', 'Espía'
    ]
  },
  lugares: {
    name: 'Lugares del Mundo',
    emoji: '🌍',
    color: '#06b6d4',
    words: [
      'París', 'Torre Eiffel', 'Nueva York', 'Estatua de la Libertad', 'Londres',
      'Big Ben', 'Roma', 'Coliseo', 'Egipto', 'Pirámides', 'China',
      'Muralla China', 'Japón', 'Monte Fuji', 'India', 'Taj Mahal', 'Brasil',
      'Cristo Redentor', 'Machu Picchu', 'Desierto del Sahara', 'Polo Norte',
      'Amazonas', 'Australia', 'Hawái', 'Las Vegas', 'Hollywood', 'Madrid',
      'Barcelona', 'Sagrada Familia', 'Sevilla', 'Granada', 'La Alhambra',
      'Islas Canarias', 'Ibiza', 'México', 'Cancún', 'Cuba', 'Caribe',
      'Venecia', 'Torre de Pisa', 'Grecia', 'Atenas', 'Moscú', 'Rusia',
      'África', 'Antártida', 'Everest', 'Gran Cañón', 'Niágara', 'Estonia'
    ]
  },
  objetos: {
    name: 'Objetos Cotidianos',
    emoji: '🪑',
    color: '#a3e635',
    words: [
      'Paraguas', 'Cepillo de dientes', 'Secador de pelo', 'Plancha', 'Escoba',
      'Aspiradora', 'Lavadora', 'Nevera', 'Microondas', 'Tostadora', 'Batidora',
      'Sartén', 'Tijeras', 'Martillo', 'Destornillador', 'Taladro', 'Linterna',
      'Velas', 'Espejo', 'Almohada', 'Manta', 'Despertador', 'Reloj de pared',
      'Gafas', 'Gafas de sol', 'Mochila', 'Maleta', 'Cartera', 'Llaves',
      'Móvil', 'Auriculares', 'Televisión', 'Mando a distancia', 'Ordenador',
      'Ratón', 'Teclado', 'Impresora', 'Cámara de fotos', 'Bombilla',
      'Enchufe', 'Ventilador', 'Silla', 'Sofá', 'Escalera', 'Cortina',
      'Florero', 'Cuadro', 'Peine', 'Termómetro', 'Tirita'
    ]
  },
  mimica: {
    name: 'Mímica y Acciones',
    emoji: '🎭',
    color: '#f97316',
    words: [
      'Bailar flamenco', 'Nadar a crol', 'Montar en bici', 'Conducir un coche',
      'Planchar la ropa', 'Cocinar una tortilla', 'Pescar', 'Hacer yoga',
      'Levantar pesas', 'Boxear', 'Tocar la guitarra', 'Tocar el piano',
      'Tocar la batería', 'Cantar ópera', 'Hacer malabares', 'Caminar por la cuerda floja',
      'Esquiar', 'Patinar sobre hielo', 'Escalar una montaña', 'Saltar a la comba',
      'Jugar al tenis', 'Lanzar a canasta', 'Marcar un gol', 'Sacar una foto',
      'Maquillarse', 'Afeitarse', 'Cepillarse los dientes', 'Dormir y roncar',
      'Estornudar', 'Bostezar', 'Llorar de risa', 'Tener hipo', 'Comer espaguetis',
      'Beber sopa caliente', 'Abrir un regalo', 'Soplar las velas', 'Pasear al perro',
      'Regar las plantas', 'Barrer el suelo', 'Limpiar cristales', 'Hacer la cama',
      'Poner gasolina', 'Aparcar el coche', 'Esperar el autobús', 'Subir escaleras',
      'Caminar como un robot', 'Andar a la pata coja', 'Hacer el moonwalk', 'Remar'
    ]
  }
};
