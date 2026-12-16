import { Items } from "./Items.js";
import { Missions } from "./Missions.js";
export const itemsData = [
    // ARMAS
    new Items(
        1,
        "Espadas Cruzadas",
        "armas",
        250,
        "Dos espadas ligeras y afiladas, ideales para el combate cuerpo a cuerpo.",
        "./img/01_espadas_cruzadas.png"
    ),

    new Items(
        2,
        "Hacha",
        "armas",
        180,
        "Un hacha pesada capaz de provocar grandes daños al enemigo.",
        "./img/02_hacha.png"
    ),

    new Items(
        3,
        "Arco",
        "armas",
        150,
        "Un arco de gran precisión, perfecto para atacar desde la distancia.",
        "./img/03_arco.png"
    ),

    new Items(
        4,
        "Bastón Mágico",
        "armas",
        300,
        "Un bastón encantado que permite canalizar poderosos hechizos.",
        "./img/04_baston_magico.png"
    ),

    new Items(
        5,
        "Espada",
        "armas",
        200,
        "Una espada de acero resistente, perfecta para cualquier aventurero.",
        "./img/05_espada.png"
    ),

    // ARMADURAS
    new Items(
        6,
        "Escudo de Hierro",
        "armaduras",
        120,
        "Un escudo resistente que protege de los ataques enemigos.",
        "./img/06_escudo.png"
    ),

    new Items(
        7,
        "Casco de Guerrero",
        "armaduras",
        100,
        "Un casco de acero que protege la cabeza durante los combates.",
        "./img/07_casco.png"
    ),

    new Items(
        8,
        "Armadura de Caballero",
        "armaduras",
        350,
        "Una armadura completa de metal que ofrece una gran protección.",
        "./img/08_armadura.png"
    ),

    new Items(
        9,
        "Botas de Combate",
        "armaduras",
        90,
        "Unas botas resistentes que protegen los pies y permiten caminar por terrenos difíciles.",
        "./img/09_botas.png"
    ),

    new Items(
        10,
        "Capa de Aventurero",
        "armaduras",
        80,
        "Una capa ligera que protege del frío y ayuda a pasar desapercibido.",
        "./img/10_capa.png"
    ),

    // POCIONES
    new Items(
        11,
        "Poción de Vida",
        "pociones",
        50,
        "Una poción roja que restaura la salud y recupera puntos de vida.",
        "./img/11_pocion_vida.png"
    ),

    new Items(
        12,
        "Poción de Maná",
        "pociones",
        60,
        "Una poción azul que restaura la energía mágica y permite lanzar más hechizos.",
        "./img/12_pocion_mana.png"
    ),

    new Items(
        13,
        "Poción Verde",
        "pociones",
        75,
        "Una poción misteriosa de color verde que otorga energía y vitalidad al aventurero.",
        "./img/13_pocion_verde.png"
    )
];
export const missionsData = [
    // NIVEL 1 - FÁCIL
    new Missions(
        "Cazar lobos",
        "Un grupo de lobos está atacando a los comerciantes de la aldea. Elimina algunos para proteger el camino.",
        30,
        60,
        'Fácil',
        90
    ),

    new Missions(
        "Recolectar hierbas",
        "El boticario necesita hierbas medicinales para preparar nuevas pociones. Reúne las plantas necesarias en el bosque.",
        40,
        70,
        'Fácil',
        95
    ),

    // NIVEL 2 - MEDIO
    new Missions(
        "Limpiar la cueva",
        "Una cueva cercana está infestada de criaturas peligrosas. Entra y acaba con ellas antes de que se expandan.",
        80,
        140,
        'Medio',
        70
    ),

    new Missions(
        "Escoltar al mercader",
        "Un mercader necesita atravesar un bosque lleno de bandidos. Protégelo durante todo el viaje.",
        90,
        150,
        'Medio',
        75
    ),

    // NIVEL 3 - DIFÍCIL
    new Missions(
        "Derrotar al ogro",
        "Un enorme ogro está aterrorizando a los habitantes de una aldea. Encuéntralo y derrota a la bestia.",
        180,
        280,
        'Difícil',
        45
    ),

    new Missions(
        "Explorar las ruinas antiguas",
        "Adéntrate en unas ruinas olvidadas, supera sus peligros y recupera un antiguo tesoro.",
        220,
        350,
        'Difícil',
        35
    )
];
