// Textos de los guiones de docs/04-arte/guiones/ y contenido de cada actividad.
// Borradores: esperan al revisor doctrinal.
const LECCIONES = [
 {
  "id": "M01-L01",
  "t": "Soy cristiano: la señal de la cruz",
  "lugar": "Una casa de Antioquía, siglo I",
  "testigo": "San Bernabé",
  "tb": "Hch 11, 22-26: la Iglesia de Jerusalén lo envió a Antioquía y enseñó allí un año con San Pablo. Por cotejar en Straubinger.",
  "nuevas": "signarse, santiguarse",
  "base": "Hch 11, 19-26 y Hch 2, 42-45, por cotejar. El cuidado del enfermo es ambientación.",
  "repaso": {
   "intro": [
    "¡Hola! Te estaba esperando.",
    "Soy Don Bosco, y este es Grigio.",
    "Esta casa guarda una historia. Toca la lámpara."
   ],
   "preg": []
  },
  "testini": "Soy Bernabé. La Iglesia de Jerusalén me envió aquí.",
  "testfin": "Pablo y yo enseñamos aquí un año entero.",
  "toques": [
   [
    "Puerta",
    "En Antioquía vivían muchos discípulos de Jesús.",
    "La puerta se abre y entra luz",
    "Madera que cruje"
   ],
   [
    "Vecinos",
    "Venían de lugares distintos y eran como hermanos.",
    "Entran y se saludan",
    "Voces alegres, sin palabras"
   ],
   [
    "Pan",
    "Compartían el pan con quien no tenía.",
    "El pan pasa de mano en mano",
    "Corteza que se parte"
   ],
   [
    "Enfermo",
    "Cuidaban a los enfermos.",
    "Una mujer le acerca agua y él se incorpora",
    "Agua que se sirve"
   ],
   [
    "Familia",
    "Rezaban juntos y escuchaban a los Apóstoles.",
    "Todos se recogen y la escena se aquieta",
    "Canto suave, sin letra"
   ],
   [
    "Vecino en la calle",
    "La gente se preguntaba quiénes eran.",
    "Se asoma por la ventana, curioso",
    "Pasos en la calle"
   ],
   [
    "Letras en la pared",
    "Y los llamó con un nombre nuevo: cristianos.",
    "La palabra se escribe letra a letra",
    "Carboncillo sobre la pared"
   ]
  ],
  "acts": [
   {
    "id": "A01",
    "tipo": "explorar",
    "obj": "O1",
    "m": "d",
    "instr": [
     "En esta palabra se esconde un nombre.",
     "Toca sus letras."
    ],
    "logro": "¡Cristo! Cristiano quiere decir «de Cristo».",
    "pista": "Empieza por la C.",
    "ejemplo": "Mira: en «panadero» se esconde «pan».",
    "resp": "Aquí está: Cristo. De Él viene nuestro nombre.",
    "comp": [
     "¿De quién viene el nombre de cristiano?",
     [
      [
       "De Cristo",
       "Sí. Es un regalo que Dios da en el Bautismo."
      ],
      [
       "De una ciudad",
       "En una ciudad los llamaron así. ¿A quién seguían?"
      ],
      [
       "De un río",
       "Piensa en el nombre que encontraste."
      ]
     ]
    ],
    "mec": {
     "k": "letras",
     "palabra": "CRISTIANO",
     "ok": [
      0,
      1,
      2,
      3,
      4,
      8
     ]
    }
   },
   {
    "id": "A02",
    "tipo": "trazar",
    "obj": "O2",
    "m": "p",
    "instr": [
     "Nuestra señal es la santa Cruz.",
     "Mano abierta y dedos juntos. ¡Vamos a trazarla!"
    ],
    "voz": [
     "Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor, Dios nuestro.",
     "En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén."
    ],
    "logro": "Muy bien. Primero nos signamos y después nos santiguamos.",
    "pista": "Empieza en la frente y sigue la flecha.",
    "ejemplo": "Mírame: frente, pecho, hombro izquierdo y hombro derecho.",
    "resp": "Se hace así. Otro día la trazamos de nuevo.",
    "extra": "Si empieza por el hombro derecho: «Casi. Primero va el hombro izquierdo.»",
    "comp": null,
    "mec": {
     "k": "trazar"
    }
   },
   {
    "id": "A03",
    "tipo": "unir",
    "obj": "O3",
    "m": "p",
    "instr": [
     "¿A quién nombramos en cada toque?",
     "Une cada lugar con su nombre."
    ],
    "logro": "Nombramos al Padre, al Hijo y al Espíritu Santo.",
    "pista": "Escucha otra vez las palabras mientras miras la mano.",
    "ejemplo": "Cuando toco la frente, digo «del Padre».",
    "resp": "Frente, el Padre. Pecho, el Hijo. Hombros, el Espíritu Santo.",
    "comp": null,
    "mec": {
     "k": "colocar",
     "forma": "filas",
     "n": "pares",
     "ej": 0,
     "casillas": [
      {
       "i": "frente",
       "t": "Frente"
      },
      {
       "i": "pecho",
       "t": "Pecho"
      },
      {
       "i": "hombros",
       "t": "Hombros"
      }
     ],
     "piezas": [
      {
       "i": "luz",
       "t": "El Padre",
       "g": 0
      },
      {
       "i": "luz",
       "t": "El Hijo",
       "g": 1
      },
      {
       "i": "luz",
       "t": "El Espíritu Santo",
       "g": 2
      }
     ]
    }
   }
  ],
  "memoria": [
   [
    "¿De quién viene el nombre de cristiano?",
    "De Cristo nuestro Señor."
   ],
   [
    "¿Cuál es la señal del cristiano?",
    "La santa Cruz."
   ]
  ],
  "vida": {
   "sit": [
    "Tomás tiene miedo antes de entrar a clase.",
    "¿Qué puede hacer?"
   ],
   "ops": [
    [
     "Hacer la señal de la cruz y pedir ayuda a Dios",
     "Dios está con él. También puede contárselo a alguien.",
     1
    ],
    [
     "Tocar una cruz para tener suerte",
     "La cruz no da suerte. Nos recuerda a Jesús.",
     0
    ],
    [
     "Quedarse callado y solo",
     "No tiene que estar solo. Puede pedir ayuda.",
     0
    ]
   ]
  },
  "orac": {
   "g": [
    "Ahora, sin prisa, haz la señal de la cruz.",
    "Usa tu mano, no la pantalla."
   ],
   "v": [
    "En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén."
   ],
   "img": "Una cruz sencilla, quieta"
  },
  "cierre": "Soy de Cristo, y la cruz es mi señal.",
  "est": [
   "La santa Cruz",
   "En la cruz, Jesús nos salvó."
  ],
  "fam": "Esta noche, haz la señal de la cruz con tu familia.",
  "solo": "También puedes hacerla tú, al acostarte.",
  "adulto": "Haga la señal de la cruz despacio, con el niño a su lado y no de frente, para que no confunda los hombros. Pregúntele dónde hay una cruz en casa y por qué está ahí. Si la usa como amuleto, recuérdele que es la señal de Jesús, que murió por nosotros."
 },
 {
  "id": "M01-L02",
  "t": "El Credo, resumen de nuestra fe",
  "lugar": "Entrada de una catacumba de Roma, siglo III",
  "testigo": "San Calixto",
  "tb": "Diácono encargado del cementerio por el papa San Ceferino hacia 199, y después Papa. Comprobado en un resumen de EWTN; por cotejar en fuente antigua.",
  "nuevas": "Credo, artículo",
  "base": "Mt 28, 19-20 y Mc 16, 15-20, por cotejar. No se dice que cada Apóstol escribiera un artículo.",
  "repaso": {
   "intro": [
    "Hoy viajamos a Roma. Llevemos la lámpara.",
    "Antes, recordemos el camino."
   ],
   "preg": [
    [
     "¿De quién viene tu nombre de cristiano?",
     "De Cristo",
     [
      "De un río"
     ]
    ],
    [
     "¿Cuál es nuestra señal?",
     "La santa Cruz",
     [
      "Una estrella"
     ]
    ]
   ]
  },
  "testini": "Soy Calixto. El Papa me encargó cuidar este lugar.",
  "testfin": "Muchos mártires dieron su vida por esta fe.",
  "toques": [
   [
    "Jesús",
    "Jesús envió a los Apóstoles a enseñar a todos.",
    "La luz se acerca y la escena se calma",
    "Canto suave"
   ],
   [
    "Barco",
    "Algunos cruzaron el mar.",
    "El barco se balancea y avanza",
    "Olas"
   ],
   [
    "Ciudad",
    "Otros llegaron a grandes ciudades.",
    "Se abren ventanas y salen vecinos",
    "Plaza con gente"
   ],
   [
    "Pueblo",
    "También fueron a pueblos pequeños.",
    "Una familia los recibe",
    "Gallinas y campo"
   ],
   [
    "Camino",
    "Andaban mucho, y a veces los trataban mal.",
    "Los caminantes siguen, uno ayuda a otro",
    "Viento y pasos"
   ],
   [
    "Apóstoles",
    "En todas partes enseñaban la misma fe.",
    "Todos levantan la mano a la vez",
    "Una nota que se vuelve acorde"
   ],
   [
    "Pergamino",
    "La Iglesia guardó esa fe en el Credo.",
    "El pergamino se abre y muestra doce renglones",
    "Pergamino que se desenrolla"
   ]
  ],
  "acts": [
   {
    "id": "A01",
    "tipo": "armar",
    "obj": "O1",
    "m": "d",
    "instr": [
     "Este mapa está en pedazos.",
     "Júntalos y mira qué forman."
    ],
    "logro": "¡Un solo mapa! Así es el Credo.",
    "pista": "Busca el borde que encaja aquí.",
    "ejemplo": "Esta pieza tiene río, y va junto al río.",
    "resp": "Mira el mapa entero. El Credo reúne toda la fe.",
    "comp": [
     "¿Qué es el Credo?",
     [
      [
       "Un resumen de lo que creemos",
       "Sí. Dice lo que Dios nos enseñó."
      ],
      [
       "Una lista de deseos",
       "No pedimos cosas. Decimos lo que creemos."
      ],
      [
       "Un cuento",
       "Un cuento se inventa. Esto lo enseñó Dios."
      ]
     ]
    ],
    "mec": {
     "k": "colocar",
     "forma": "mapa",
     "ej": 0,
     "casillas": [
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      }
     ],
     "piezas": [
      {
       "i": "mapa0",
       "t": "",
       "g": 0
      },
      {
       "i": "mapa1",
       "t": "",
       "g": 1
      },
      {
       "i": "mapa2",
       "t": "",
       "g": 2
      },
      {
       "i": "mapa3",
       "t": "",
       "g": 3
      }
     ]
    }
   },
   {
    "id": "A02",
    "tipo": "armar",
    "obj": "O2",
    "m": "p",
    "instr": [
     "El camino tiene huecos.",
     "Pon una piedra en cada uno."
    ],
    "logro": "Doce piedras, como los doce artículos del Credo.",
    "pista": "Aquí falta una piedra.",
    "ejemplo": "Esta piedra va en este hueco. Sigue tú.",
    "resp": "Son doce. Contémoslas juntos.",
    "comp": [
     "¿Cuántos artículos tiene el Credo?",
     [
      [
       "12",
       "Sí, doce. Cada artículo es una parte del Credo."
      ],
      [
       "10",
       "Diez son los mandamientos. Piensa en las piedras."
      ],
      [
       "7",
       "Siete son los sacramentos. Piensa en las piedras."
      ]
     ]
    ],
    "mec": {
     "k": "piedras",
     "total": 12
    }
   },
   {
    "id": "A03",
    "tipo": "clasificar",
    "obj": "O3",
    "m": "p",
    "instr": [
     "¿De quién habla cada frase?",
     "Llévala a su lugar."
    ],
    "logro": "El Credo habla de Dios y de lo que hizo por nosotros.",
    "pista": "Busca una palabra que te dé una señal.",
    "ejemplo": "«Nació de Santa María» habla de Jesús.",
    "resp": "Mira dónde va cada una. Luego la recordamos.",
    "comp": null,
    "mec": {
     "k": "colocar",
     "forma": "grupos",
     "min": 5,
     "ej": 2,
     "casillas": [
      {
       "i": "luz",
       "t": "Dios Padre"
      },
      {
       "i": "cruz",
       "t": "Jesucristo"
      },
      {
       "i": "templo",
       "t": "El Espíritu Santo y la Iglesia"
      }
     ],
     "piezas": [
      {
       "i": "",
       "t": "Creo en Dios Padre todopoderoso",
       "g": 0
      },
      {
       "i": "",
       "t": "Creador del cielo y de la tierra",
       "g": 0
      },
      {
       "i": "",
       "t": "Nació de Santa María Virgen",
       "g": 1
      },
      {
       "i": "",
       "t": "Resucitó de entre los muertos",
       "g": 1
      },
      {
       "i": "",
       "t": "La santa Iglesia católica",
       "g": 2
      },
      {
       "i": "",
       "t": "El perdón de los pecados",
       "g": 2
      }
     ]
    }
   }
  ],
  "memoria": [
   [
    "¿Qué es el Credo?",
    "Un resumen de las verdades de la fe que enseñaron los Apóstoles."
   ],
   [
    "¿Cuántos artículos tiene?",
    "Doce."
   ]
  ],
  "vida": {
   "sit": [
    "Un amigo le pregunta a Valentina: «¿Tú en qué crees?»",
    "¿Qué puede contarle?"
   ],
   "ops": [
    [
     "«Creo en Dios Padre, que hizo todo»",
     "Lo dijo con sencillez y alegría.",
     1
    ],
    [
     "«Pregúntale a otro»",
     "Puede contarle una sola cosa. Eso basta.",
     0
    ],
    [
     "Burlarse porque no lo sabe",
     "Así no querrá escuchar. Se enseña con cariño.",
     0
    ]
   ]
  },
  "orac": {
   "g": [
    "Recemos el comienzo del Credo.",
    "Puedes decirlo en voz baja."
   ],
   "v": [
    "Creo en Dios Padre todopoderoso, Creador del cielo y de la tierra."
   ],
   "img": "El pergamino abierto y una lámpara encendida"
  },
  "cierre": "El Credo reúne lo que Dios nos enseñó.",
  "est": [
   "Los doce Apóstoles",
   "En todas partes enseñaron la misma fe."
  ],
  "fam": "El domingo, recen juntos el Credo.",
  "solo": "También puedes rezarlo tú, despacio.",
  "adulto": "El Credo es un resumen de lo que Dios reveló y la Iglesia enseña. Pregúntele qué parte recuerda y léanla juntos. Si pregunta quién lo escribió, dígale que resume lo que enseñaron los Apóstoles; que cada uno escribiera un artículo es una tradición piadosa, no un hecho seguro."
 },
 {
  "id": "M01-L03",
  "t": "Dios me creó por amor",
  "lugar": "Primera sala de la catacumba",
  "testigo": "Santa Cecilia",
  "tb": "La Pasión de Santa Cecilia dice que cantaba en su corazón al Señor. Es un relato tardío: se presenta como tradición.",
  "nuevas": "crear, Creador",
  "base": "Gén 1, 1-31, por cotejar. El niño devuelve el color a la pintura; quien crea es Dios.",
  "repaso": {
   "intro": [
    "Esta sala está muy oscura.",
    "Primero, recordemos el camino."
   ],
   "preg": [
    [
     "¿Cuántos artículos tiene el Credo?",
     "Doce",
     [
      "Siete"
     ]
    ],
    [
     "¿A quién nombras al tocar tu frente?",
     "Al Padre",
     [
      "A un rey"
     ]
    ],
    [
     "¿Qué es el Credo?",
     "Un resumen de lo que creemos",
     [
      "Un cuento"
     ]
    ]
   ]
  },
  "testini": "Soy Cecilia. Le canto a Dios en mi corazón.",
  "testfin": "Las criaturas también alaban a Dios. ¡Míralas!",
  "toques": [
   [
    "Oscuridad",
    "Dios dijo que hubiera luz, y hubo luz.",
    "La luz llena el muro desde el centro",
    "Una nota que crece"
   ],
   [
    "Cielo y mar",
    "Dios hizo el cielo, la tierra y el mar.",
    "Las aguas se apartan y asoma la tierra",
    "Olas y viento"
   ],
   [
    "Tierra",
    "Hizo brotar plantas, flores y árboles.",
    "Crecen tallos y se abren flores",
    "Hojas que se abren"
   ],
   [
    "Cielo alto",
    "Hizo el sol, la luna y las estrellas.",
    "El sol gira y las estrellas se encienden",
    "Campanillas"
   ],
   [
    "Agua y aire",
    "Llenó el mar de peces y el aire de aves.",
    "Un pez salta y unas aves vuelan",
    "Salpicadura y trinos"
   ],
   [
    "Campo",
    "Hizo los animales de la tierra.",
    "Se asoman un ciervo, un león y una oveja",
    "Balido y pasos"
   ],
   [
    "Hombre y mujer",
    "Y creó al hombre y a la mujer a su imagen.",
    "Aparecen entre las plantas, serenos, cubiertos por el follaje",
    "La melodía completa"
   ]
  ],
  "acts": [
   {
    "id": "A01",
    "tipo": "clasificar",
    "obj": "O1",
    "m": "d",
    "instr": [
     "La abuela hace pan. ¿Ella también crea?",
     "Haz la prueba: construye una casa sin materiales.",
     "Ahora mira cada cosa. ¿Tuvo materiales o no?"
    ],
    "logro": "Nosotros usamos materiales. Solo Dios crea de la nada.",
    "pista": "Pregúntate: ¿alguien usó materiales para hacerlo?",
    "ejemplo": "La silla se hizo con madera. Va aquí.",
    "resp": "Mira la diferencia. Crear de la nada es de Dios.",
    "comp": null,
    "mec": {
     "k": "colocar",
     "forma": "grupos",
     "previo": "construir",
     "ej": 1,
     "casillas": [
      {
       "i": "martillo",
       "t": "Hecho con materiales"
      },
      {
       "i": "luz",
       "t": "Creado por Dios de la nada"
      }
     ],
     "piezas": [
      {
       "i": "pan",
       "t": "Pan",
       "g": 0
      },
      {
       "i": "silla",
       "t": "Silla",
       "g": 0
      },
      {
       "i": "dibujo",
       "t": "Dibujo",
       "g": 0
      },
      {
       "i": "luz",
       "t": "Luz",
       "g": 1
      },
      {
       "i": "estrellas",
       "t": "Estrellas",
       "g": 1
      },
      {
       "i": "angel",
       "t": "Ángeles",
       "g": 1
      }
     ]
    }
   },
   {
    "id": "A02",
    "tipo": "ordenar",
    "obj": "O2",
    "m": "p",
    "instr": [
     "¿Para qué te creó Dios?",
     "Ordena las piedras del camino."
    ],
    "logro": "Conocerlo, amarlo, servirlo y ser feliz con Él.",
    "pista": "La primera ya está puesta: conocer a Dios.",
    "ejemplo": "Para querer a un amigo, primero lo conozco.",
    "resp": "Este es el camino completo. Repítelo conmigo.",
    "comp": [
     "Dios me creó para conocerlo, amarlo y…",
     [
      [
       "servirlo",
       "Sí, y para ser feliz con Él en el cielo."
      ],
      [
       "ganarle",
       "No jugamos contra Dios. Piensa en el camino."
      ],
      [
       "esconderme de Él",
       "Dios nos quiere cerca. Piensa en el camino."
      ]
     ]
    ],
    "mec": {
     "k": "colocar",
     "forma": "orden",
     "ej": 0,
     "casillas": [
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      }
     ],
     "piezas": [
      {
       "i": "libro",
       "t": "Conocer a Dios",
       "g": 0
      },
      {
       "i": "corazon",
       "t": "Amarlo",
       "g": 1
      },
      {
       "i": "manos",
       "t": "Servirlo",
       "g": 2
      },
      {
       "i": "cielo",
       "t": "Ser feliz con Él en el cielo",
       "g": 3
      }
     ]
    }
   },
   {
    "id": "A03",
    "tipo": "unir",
    "obj": "O3",
    "m": "p",
    "instr": [
     "Dios cuida de todo lo que creó.",
     "Une a cada uno con lo que necesita."
    ],
    "logro": "Dios cuida de todos, y también de ti.",
    "pista": "Mira dónde vive.",
    "ejemplo": "El pez necesita agua para vivir.",
    "resp": "Así cuida Dios de cada uno.",
    "comp": [
     "¿Qué te ha dado Dios a ti?",
     [
      [
       "La vida",
       "Sí. La vida es un regalo de Dios."
      ],
      [
       "Nada",
       "Mira tus manos y respira. ¿Quién te hizo?"
      ]
     ]
    ],
    "mec": {
     "k": "colocar",
     "forma": "filas",
     "min": 4,
     "ej": 1,
     "casillas": [
      {
       "i": "pajaro",
       "t": "Pájaro"
      },
      {
       "i": "pez",
       "t": "Pez"
      },
      {
       "i": "flor",
       "t": "Flor"
      },
      {
       "i": "oveja",
       "t": "Oveja"
      },
      {
       "i": "nino",
       "t": "Niño"
      }
     ],
     "piezas": [
      {
       "i": "semillas",
       "t": "Semillas",
       "g": 0
      },
      {
       "i": "agua",
       "t": "Agua",
       "g": 1
      },
      {
       "i": "sol",
       "t": "Sol",
       "g": 2
      },
      {
       "i": "hierba",
       "t": "Hierba",
       "g": 3
      },
      {
       "i": "familia",
       "t": "Alguien que lo cuide",
       "g": 4
      }
     ]
    }
   }
  ],
  "memoria": [
   [
    "¿Para qué creó Dios al hombre?",
    "Para servirle en esta vida y gozarle después en la eterna."
   ],
   [
    "¿Por qué decimos que Dios es Creador?",
    "Porque hizo todo de la nada."
   ]
  ],
  "vida": {
   "sit": [
    "Samuel encuentra un nido en el parque.",
    "¿Qué puede hacer?"
   ],
   "ops": [
    [
     "Mirarlo sin tocarlo y dar gracias a Dios",
     "Así cuida lo que Dios hizo.",
     1
    ],
    [
     "Llevárselo a casa",
     "Los pajaritos necesitan a su mamá. Mejor dejarlo.",
     0
    ],
    [
     "Tirarle una piedra",
     "Eso les hace daño. Dios nos pide cuidarlos.",
     0
    ]
   ]
  },
  "orac": {
   "g": [
    "Piensa en algo que Dios creó.",
    "Dale gracias con tus palabras."
   ],
   "v": [
    "Gracias, Dios mío, porque me creaste."
   ],
   "img": "El fresco completo, con luz de amanecer"
  },
  "cierre": "Dios me creó por amor y me cuida.",
  "est": [
   "La creación",
   "Dios hizo todo de la nada."
  ],
  "fam": "En la mesa, den gracias por tres cosas creadas.",
  "solo": "También puedes dar gracias tú, antes de comer.",
  "adulto": "Dios no creó porque estuviera solo o le faltara algo: creó por bondad. Pregúntele por qué cosa creada quiere dar gracias hoy. Si pregunta por qué existe el mal, puede decirle que Dios no lo quiere, que lo permite, y que sabe sacar bien de él."
 },
 {
  "id": "M01-L04",
  "t": "Un solo Dios en tres Personas",
  "lugar": "Sala del agua, en la catacumba",
  "testigo": "San Justino",
  "tb": "Apología I, 61, donde describe el Bautismo en nombre del Padre, de Jesucristo y del Espíritu Santo. Comprobado en traducción inglesa. Su búsqueda de la verdad está en el Diálogo con Trifón, por cotejar.",
  "nuevas": "Trinidad, Persona",
  "base": "Mt 3, 13-17 y Mt 28, 19, por cotejar. Lo que dice el Padre se narra sin comillas hasta cotejarlo.",
  "repaso": {
   "intro": [
    "¿Oyes el agua? Vamos a acercarnos.",
    "Primero, recordemos el camino."
   ],
   "preg": [
    [
     "¿Quién puede crear de la nada?",
     "Solo Dios",
     [
      "Un pintor"
     ]
    ],
    [
     "¿Para qué te creó Dios?",
     "Para conocerlo, amarlo y servirlo",
     [
      "Para estar solo"
     ]
    ],
    [
     "¿Cuál es la señal del cristiano?",
     "La santa Cruz",
     [
      "Una corona"
     ]
    ]
   ]
  },
  "testini": "Soy Justino. Busqué la verdad y la encontré en Cristo.",
  "testfin": "Yo escribí cómo bautizaban los primeros cristianos.",
  "toques": [
   [
    "Río",
    "Mucha gente iba al río Jordán.",
    "El agua empieza a correr",
    "Río"
   ],
   [
    "Juan",
    "Juan los bautizaba y les pedía cambiar de vida.",
    "Juan levanta la mano hacia la orilla",
    "Agua que cae"
   ],
   [
    "Jesús",
    "Un día llegó Jesús, que no tenía pecado.",
    "La luz se acerca y la escena se calma",
    "Canto suave"
   ],
   [
    "Agua",
    "Quiso que Juan lo bautizara.",
    "El agua brilla alrededor de Jesús",
    "Agua tranquila"
   ],
   [
    "Paloma",
    "El Espíritu Santo bajó en forma de paloma.",
    "La paloma desciende con luz",
    "Alas y silencio"
   ],
   [
    "Cielo abierto",
    "El Padre dijo que Jesús es su Hijo amado.",
    "Ondas de luz bajan del cielo, sin figura",
    "Una nota grave y cálida"
   ],
   [
    "Tres luces",
    "Padre, Hijo y Espíritu Santo: un solo Dios.",
    "Tres luces iguales forman una sola luz",
    "Tres notas y un acorde"
   ]
  ],
  "acts": [
   {
    "id": "A01",
    "tipo": "elegir",
    "obj": "O2",
    "m": "d",
    "instr": [
     "Lee o escucha cada frase.",
     "¿Es verdad o hay que corregirla?"
    ],
    "logro": "Son tres Personas y un solo Dios.",
    "pista": "Decimos «en el nombre», no «en los nombres».",
    "ejemplo": "«El Padre es Dios». Es verdad.",
    "resp": "Hay un solo Dios. Cada Persona es Dios entero.",
    "extra": "Tras acertar la frase de la parte: «Jesús no es una parte. Es Dios entero.»",
    "comp": null,
    "mec": {
     "k": "verdad",
     "min": 4,
     "clave": 4,
     "frases": [
      [
       "Hay un solo Dios",
       1
      ],
      [
       "Hay tres dioses",
       0
      ],
      [
       "El Hijo es Dios",
       1
      ],
      [
       "Jesús es una parte de Dios",
       0
      ],
      [
       "El Padre, el Hijo y el Espíritu Santo son un solo Dios",
       1
      ]
     ]
    }
   },
   {
    "id": "A02",
    "tipo": "completar",
    "obj": "O1",
    "m": "p",
    "instr": [
     "A esta oración le faltan tres nombres.",
     "Ponlos en su lugar."
    ],
    "logro": "Gloria al Padre, y al Hijo, y al Espíritu Santo.",
    "pista": "Escucha la oración hasta el hueco.",
    "ejemplo": "«En el nombre del Padre». Aquí también va el Padre.",
    "resp": "Padre, Hijo y Espíritu Santo. Digámoslo juntos.",
    "comp": null,
    "mec": {
     "k": "completar",
     "texto": [
      "Gloria al ",
      ", y al ",
      ", y al ",
      "."
     ],
     "palabras": [
      "Padre",
      "Hijo",
      "Espíritu Santo"
     ]
    }
   },
   {
    "id": "A03",
    "tipo": "explorar",
    "obj": "O3",
    "m": "p",
    "instr": [
     "Vuelve a mirar el Jordán.",
     "Busca la voz, a Jesús y el signo del Espíritu."
    ],
    "logro": "Allí se mostraron las tres Personas.",
    "pista": "Escucha de dónde viene la voz.",
    "ejemplo": "Aquí está Jesús, el Hijo de Dios.",
    "resp": "La voz es del Padre. La paloma es un signo.",
    "comp": [
     "¿El Espíritu Santo es una paloma?",
     [
      [
       "No, la paloma es un signo",
       "Así es. El Espíritu Santo es Dios."
      ],
      [
       "Sí",
       "Apareció como paloma, pero no es un animal."
      ]
     ]
    ],
    "mec": {
     "k": "buscar",
     "puntos": [
      [
       5,
       "Busca la voz del Padre.",
       "La voz es del Padre."
      ],
      [
       2,
       "Busca a Jesús.",
       "Aquí está Jesús, el Hijo de Dios."
      ],
      [
       4,
       "Busca el signo del Espíritu Santo.",
       "La paloma es un signo del Espíritu Santo."
      ]
     ]
    }
   }
  ],
  "memoria": [
   [
    "¿Quién es la Santísima Trinidad?",
    "Es el mismo Dios: Padre, Hijo y Espíritu Santo, tres Personas distintas y un solo Dios verdadero."
   ]
  ],
  "vida": {
   "sit": [
    "Le dicen a Juana: «Los cristianos tienen tres dioses».",
    "¿Qué puede responder?"
   ],
   "ops": [
    [
     "«Creemos en un solo Dios»",
     "Lo aclaró con respeto y sin pelear.",
     1
    ],
    [
     "«Sí, tenemos tres»",
     "No es así. Son tres Personas y un Dios.",
     0
    ],
    [
     "Insultar a quien lo dijo",
     "Puede responder sin herir a nadie.",
     0
    ]
   ]
  },
  "orac": {
   "g": [
    "Vamos a alabar a Dios.",
    "Inclina la cabeza, si quieres."
   ],
   "v": [
    "Gloria al Padre, y al Hijo, y al Espíritu Santo.",
    "Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén."
   ],
   "img": "El agua en calma, con luz"
  },
  "cierre": "Creo en un solo Dios: Padre, Hijo y Espíritu Santo.",
  "est": [
   "El Bautismo de Jesús",
   "El Padre, el Hijo y el Espíritu Santo."
  ],
  "fam": "Recen juntos el Gloria y nombren a cada Persona.",
  "solo": "También puedes rezar el Gloria tú.",
  "adulto": "La Trinidad es un misterio: lo sabemos porque Dios lo reveló, aunque no lo entendamos del todo. Evite comparaciones como el agua, el hielo y el vapor, porque sugieren un Dios que cambia de forma. Pregúntele cuándo nombramos a las tres Personas durante el día."
 },
 {
  "id": "M01-L05",
  "t": "Los ángeles y mi ángel de la guarda",
  "lugar": "Galería larga de la catacumba",
  "testigo": "Santa Inés",
  "tb": "Mártir de unos trece años, hacia 304. «Dios nunca me dejó sola» es adaptación, no cita.",
  "nuevas": "espíritu, ángel de la guarda",
  "base": "Tob 5-12, comprobado el orden de los hechos en la versión inglesa de Challoner, traducida de la Vulgata; por cotejar en Torres Amat y Straubinger. En la Vulgata, padre e hijo se llaman Tobías.",
  "repaso": {
   "intro": [
    "Esta galería es larga, pero no vamos solos.",
    "Primero, recordemos el camino."
   ],
   "preg": [
    [
     "¿Cuántos dioses hay?",
     "Uno solo",
     [
      "Tres"
     ]
    ],
    [
     "¿Quién hizo todo de la nada?",
     "Dios",
     [
      "Los Apóstoles"
     ]
    ],
    [
     "¿La paloma es el Espíritu Santo?",
     "No, es un signo",
     [
      "Sí"
     ]
    ]
   ]
  },
  "testini": "Soy Inés. Era casi una niña y amaba a Jesús.",
  "testfin": "Dios nunca me dejó sola. A ti tampoco.",
  "toques": [
   [
    "Joven desconocido",
    "Tobías buscaba un compañero para un viaje largo.",
    "Un joven con bastón lo saluda con amabilidad",
    "Bastón en la piedra"
   ],
   [
    "Padre",
    "Su padre, que era ciego, los bendijo.",
    "El anciano levanta la mano; el perro mueve la cola",
    "Un ladrido alegre"
   ],
   [
    "Río",
    "En el río, un pez enorme asustó a Tobías.",
    "El pez salta y salpica",
    "Gran salpicadura"
   ],
   [
    "Pez",
    "Su compañero le enseñó a atraparlo.",
    "Tobías lo saca a la orilla",
    "Red y agua"
   ],
   [
    "Casa de Sara",
    "Tobías se casó con Sara, y rezaron juntos.",
    "Los dos rezan junto a una lámpara",
    "Grillos y noche"
   ],
   [
    "Camino a casa",
    "Volvieron, y su padre recobró la vista.",
    "El anciano abre los ojos y abraza a su hijo",
    "Pasos que corren"
   ],
   [
    "Compañero",
    "Era San Rafael, un ángel enviado por Dios.",
    "Una luz serena lo envuelve; todos se inclinan",
    "Canto suave"
   ]
  ],
  "acts": [
   {
    "id": "A01",
    "tipo": "clasificar",
    "obj": "O1",
    "m": "d",
    "instr": [
     "Mira al ángel, al niño y al perro.",
     "Toca a quien corresponda en cada pregunta."
    ],
    "logro": "El ángel no tiene cuerpo, y puede amar a Dios.",
    "pista": "Las alas del dibujo son para imaginarlo.",
    "ejemplo": "El perro corre y come: tiene cuerpo.",
    "resp": "Los ángeles son espíritus. Dios los creó.",
    "comp": null,
    "mec": {
     "k": "varios",
     "quien": [
      [
       "angel",
       "Ángel"
      ],
      [
       "nino",
       "Niño"
      ],
      [
       "perro",
       "Perro"
      ]
     ],
     "rondas": [
      [
       "¿Quién tiene cuerpo?",
       [
        1,
        2
       ]
      ],
      [
       "¿Quién puede conocer y amar a Dios?",
       [
        0,
        1
       ]
      ],
      [
       "¿A quién creó Dios?",
       [
        0,
        1,
        2
       ]
      ]
     ]
    }
   },
   {
    "id": "A02",
    "tipo": "recorrer",
    "obj": "O2",
    "m": "p",
    "instr": [
     "Camina con Tobías.",
     "En cada parada, busca cómo lo ayudó el ángel."
    ],
    "logro": "El ángel lo acompañó durante todo el camino.",
    "pista": "Sigue la luz hasta la próxima parada.",
    "ejemplo": "En el río, el ángel le dijo qué hacer.",
    "resp": "Mira el camino entero. El ángel nunca lo dejó.",
    "comp": [
     "¿Qué hace mi ángel de la guarda?",
     [
      [
       "Me guarda y me ayuda",
       "Sí. Dios te lo dio para cuidarte."
      ],
      [
       "Cumple mis deseos",
       "No es un genio. Te ayuda a ir hacia Dios."
      ],
      [
       "Hace mis tareas",
       "Las tareas son tuyas. Él te acompaña."
      ]
     ]
    ],
    "extra": "Después se completa la oración: «Ángel de mi guarda, dulce ___».",
    "mec": {
     "k": "recorrer",
     "paradas": [
      [
       "encuentro",
       "El encuentro",
       "Lo acompaña."
      ],
      [
       "pez",
       "El río",
       "Le enseña a vencer el miedo."
      ],
      [
       "casa",
       "La casa de Sara",
       "Le aconseja rezar."
      ],
      [
       "abrazo",
       "El regreso",
       "Le dice cómo curar a su padre."
      ]
     ],
     "despues": {
      "texto": [
       "Ángel de mi guarda, dulce ",
       "."
      ],
      "palabras": [
       "compañía"
      ],
      "otras": [
       "canción",
       "camino"
      ]
     }
    }
   },
   {
    "id": "A03",
    "tipo": "ordenar",
    "obj": "O3",
    "m": "p",
    "instr": [
     "Todos los ángeles eran buenos. ¿Qué pasó después?",
     "Pon las escenas en orden."
    ],
    "logro": "Dios los hizo buenos. Algunos eligieron desobedecer.",
    "pista": "Al principio, todos eran buenos.",
    "ejemplo": "Primero Dios crea. Después, ellos eligen.",
    "resp": "Primero creados, después unos se rebelan y otros no.",
    "comp": [
     "¿Puede el demonio obligarme a pecar?",
     [
      [
       "No, y Dios me ayuda",
       "Así es. Puedes decir que no y rezar."
      ],
      [
       "Sí",
       "Puede tentarte, pero no obligarte. Dios es más fuerte."
      ]
     ]
    ],
    "mec": {
     "k": "colocar",
     "forma": "orden",
     "ej": 0,
     "casillas": [
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      }
     ],
     "piezas": [
      {
       "i": "luces",
       "t": "Dios crea buenos a todos",
       "g": 0
      },
      {
       "i": "luces1",
       "t": "Algunos se rebelan por soberbia",
       "g": 1
      },
      {
       "i": "luces2",
       "t": "Los demás permanecen fieles",
       "g": 2
      }
     ]
    }
   }
  ],
  "memoria": [
   [
    "¿Tiene cada uno un ángel que le guarde?",
    "Sí, y debemos tenerle devoción y encomendarnos a él cada día."
   ]
  ],
  "vida": {
   "sit": [
    "Tomás rompió un vaso y quiere decir una mentira.",
    "¿Qué puede hacer?"
   ],
   "ops": [
    [
     "Pedir ayuda a su ángel y decir la verdad",
     "Cuesta un poco, pero queda en paz.",
     1
    ],
    [
     "Echarle la culpa al perro",
     "La mentira crece. Todavía puede decir la verdad.",
     0
    ],
    [
     "Esperar que su ángel lo arregle",
     "El ángel ayuda, pero Tomás decide. ¿Qué hará?",
     0
    ]
   ]
  },
  "orac": {
   "g": [
    "Reza a tu ángel de la guarda.",
    "Está contigo ahora."
   ],
   "v": [
    "Ángel de mi guarda, dulce compañía,",
    "no me desampares ni de noche ni de día."
   ],
   "img": "La galería iluminada y tranquila"
  },
  "cierre": "Dios me dio un ángel que me guarda.",
  "est": [
   "San Rafael y Tobías",
   "El ángel lo acompañó en el camino."
  ],
  "fam": "Esta semana, recen a su ángel al acostarse.",
  "solo": "También puedes rezarle tú, cada noche.",
  "adulto": "Los ángeles son espíritus: las alas son una forma de pintarlos. Las personas no se vuelven ángeles al morir, y no conviene ponerle nombre al ángel de la guarda. Si el niño tiene miedo del demonio, dígale que es una criatura, que no puede obligarlo y que Dios es mucho más fuerte."
 },
 {
  "id": "M01-L06",
  "t": "El primer pecado y la gran promesa",
  "lugar": "Última sala de la catacumba",
  "testigo": "San Ireneo",
  "tb": "Contra las herejías III, 22, 4: la obediencia de María desató el nudo de la desobediencia de Eva. Comprobado en traducción inglesa. Haber escuchado a San Policarpo está por cotejar.",
  "nuevas": "gracia, pecado original",
  "base": "Gén 2-3 y Rom 5, 12-19, por cotejar. La promesa de Gén 3, 15 se narra en general, porque la Vulgata y el hebreo difieren en quién aplasta la cabeza de la serpiente.",
  "repaso": {
   "intro": [
    "Es la última sala. Aquí hay una promesa.",
    "Primero, recordemos el camino."
   ],
   "preg": [
    [
     "¿Qué hace tu ángel de la guarda?",
     "Me guarda y me ayuda",
     [
      "Cumple deseos"
     ]
    ],
    [
     "¿Quién creó al hombre y a la mujer?",
     "Dios",
     [
      "Un ángel"
     ]
    ],
    [
     "¿Cuántas Personas hay en Dios?",
     "Tres",
     [
      "Siete"
     ]
    ]
   ]
  },
  "testini": "Soy Ireneo. De joven escuché a San Policarpo.",
  "testfin": "Adán y Eva desobedecieron. María obedeció a Dios.",
  "toques": [
   [
    "Jardín",
    "Adán y Eva vivían en amistad con Dios.",
    "El jardín se llena de verde; están cubiertos por el follaje",
    "Pájaros y agua"
   ],
   [
    "Árbol",
    "Dios les pidió no comer de un solo árbol.",
    "El árbol se ilumina en el centro",
    "Hojas"
   ],
   [
    "Serpiente",
    "El demonio los engañó: les dijo que no morirían.",
    "La serpiente se desliza por el tronco, pequeña",
    "Un siseo suave"
   ],
   [
    "Fruto",
    "Desconfiaron de Dios y comieron.",
    "Eva y Adán toman del fruto; la luz se apaga",
    "La melodía se detiene"
   ],
   [
    "Arbustos",
    "Perdieron su amistad con Dios y se escondieron.",
    "Se ven sus ojos entre las hojas",
    "Hojas que tiemblan"
   ],
   [
    "Luz entre árboles",
    "Pero Dios los buscó.",
    "Una luz avanza por el jardín, sin figura",
    "La melodía vuelve, muy suave"
   ],
   [
    "Estrella",
    "Y prometió un Salvador que vencería al demonio.",
    "Una estrella se enciende sobre el camino",
    "La melodía completa"
   ]
  ],
  "acts": [
   {
    "id": "A01",
    "tipo": "elegir",
    "obj": "O2",
    "m": "d",
    "instr": [
     "La luz de la gracia se apagó.",
     "¿Qué sacramento la enciende en nosotros?"
    ],
    "logro": "El Bautismo quita el pecado original y nos da la gracia.",
    "pista": "Es un sacramento, y se recibe con agua.",
    "ejemplo": "Un premio se gana. La gracia es un regalo.",
    "resp": "Es el Bautismo. Allí Dios nos da su gracia.",
    "comp": [
     "¿Es culpa tuya el pecado de Adán?",
     [
      [
       "No, pero nací sin la gracia",
       "Así es. Y Dios la da en el Bautismo."
      ],
      [
       "Sí",
       "No lo hiciste tú. Naciste sin ese regalo."
      ]
     ]
    ],
    "mec": {
     "k": "lampara",
     "ops": [
      [
       "bautismo",
       "El Bautismo"
      ],
      [
       "agua",
       "Agua del río"
      ],
      [
       "premio",
       "Un premio"
      ]
     ]
    }
   },
   {
    "id": "A02",
    "tipo": "ordenar",
    "obj": "O1",
    "m": "p",
    "instr": [
     "La historia se desordenó.",
     "Pon las escenas en su lugar."
    ],
    "logro": "Dios los buscó, aunque habían desobedecido.",
    "pista": "Al principio, eran amigos de Dios.",
    "ejemplo": "Primero los engañan. Después comen.",
    "resp": "Esta es la historia. Termina con una promesa.",
    "comp": [
     "¿Por qué estuvo mal?",
     [
      [
       "Desconfiaron de Dios y desobedecieron",
       "Sí. Creyeron a la serpiente y no a Dios."
      ],
      [
       "Tenían hambre",
       "Tenían muchos árboles. ¿A quién dejaron de creer?"
      ]
     ]
    ],
    "mec": {
     "k": "colocar",
     "forma": "orden",
     "ej": 1,
     "casillas": [
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      },
      {
       "i": "",
       "t": ""
      }
     ],
     "piezas": [
      {
       "i": "jardin",
       "t": "Amistad con Dios",
       "g": 0
      },
      {
       "i": "serpiente",
       "t": "La serpiente los engaña",
       "g": 1
      },
      {
       "i": "fruto",
       "t": "Comen del fruto",
       "g": 2
      },
      {
       "i": "arbusto",
       "t": "Se esconden",
       "g": 3
      },
      {
       "i": "estrella",
       "t": "Dios promete un Salvador",
       "g": 4
      }
     ],
     "toca": [
      "¿En qué escena desconfiaron de Dios?",
      2
     ]
    }
   },
   {
    "id": "A03",
    "tipo": "recorrer",
    "obj": "O3",
    "m": "p",
    "instr": [
     "Sigue la estrella de la promesa.",
     "¿Hasta quién llega?"
    ],
    "extra": "En la parada de la Virgen María: «Dios la guardó sin pecado desde el principio.»",
    "logro": "La promesa se cumplió: el Salvador es Jesús.",
    "pista": "Busca dónde brilla la estrella ahora.",
    "ejemplo": "De la promesa pasamos a la Virgen María.",
    "resp": "El camino llega a Jesús. Él es el Salvador.",
    "comp": [
     "¿Quién es el Salvador prometido?",
     [
      [
       "Jesús",
       "Sí. Jesús nos salvó."
      ],
      [
       "Adán",
       "Adán necesitaba al Salvador. ¿Quién es?"
      ],
      [
       "Moisés",
       "Moisés también lo esperaba. ¿Quién es?"
      ]
     ]
    ],
    "mec": {
     "k": "recorrer",
     "paradas": [
      [
       "adaneva",
       "Adán y Eva",
       "Perdieron la gracia."
      ],
      [
       "estrella",
       "La promesa",
       "Dios prometió un Salvador."
      ],
      [
       "maria",
       "La Virgen María",
       "Dios la guardó sin pecado desde el principio."
      ],
      [
       "jesus",
       "Jesús",
       "Él es el Salvador."
      ]
     ]
    }
   }
  ],
  "memoria": [
   [
    "¿Qué es el pecado original?",
    "El que todos heredamos de nuestros primeros padres."
   ],
   [
    "¿Quién fue librada de él?",
    "La Virgen María, concebida en gracia."
   ]
  ],
  "vida": {
   "sit": [
    "Valentina rompió un cuadro y quiere esconderlo.",
    "¿Qué hace ahora?"
   ],
   "ops": [
    [
     "Decir la verdad y pedir perdón",
     "Le costó, y ahora está en paz.",
     1
    ],
    [
     "Esconderlo bajo la cama",
     "Seguirá preocupada. Todavía puede contarlo.",
     0
    ],
    [
     "Decir que fue su hermano",
     "Eso hiere a otro. Puede decir la verdad.",
     0
    ]
   ]
  },
  "orac": {
   "g": [
    "Dios nos busca siempre.",
    "Dile que lo quieres."
   ],
   "v": [
    "Dios mío, perdóname. Quiero ser tu amigo. Ayúdame con tu gracia."
   ],
   "img": "La estrella sobre el camino"
  },
  "cierre": "Dios no nos abandonó: nos prometió un Salvador.",
  "est": [
   "La promesa del Salvador",
   "El Salvador prometido es Jesús."
  ],
  "fam": "Pide perdón a alguien de casa y hagan las paces.",
  "solo": "También puedes pedir perdón a un amigo.",
  "adulto": "El pecado original no es algo que el niño haya hecho: es la gracia que le falta al nacer, y el Bautismo se la da. No cargue la culpa sobre Eva ni termine la conversación en el castigo. Si el niño no está bautizado y pregunta, responda con calma y hable con su parroquia."
 }
];
