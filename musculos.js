/* Mi Salud — mapa de músculos: cuerpo de frente y de espalda con cada músculo por separado.
   Cada ejercicio marca en rojo fuerte los que trabajan principalmente y en rojo claro los que ayudan.
   Coordenadas: cada cuerpo en 100 × 212, centrado en x = 50. Se dibuja la mitad izquierda y se espeja.   */
(function(){
'use strict';

/* ---------- silueta (media) ---------- */
const SIL='M50,4 C44.2,4 41,8.5 41,15 C41,21 42.6,25 45,27.2 L45.2,30.5 C40.5,33 33,34 27.5,35.6 C22,37 19.6,42 19.6,48 C19.2,56 19.2,66 19.6,74 C19.4,80 17.2,88 16.6,96 C16.2,103 16.2,109 16.6,113.5 C14.3,117.5 14,124 16.8,128.4 C19.6,129.6 21.2,124.5 21.3,118.5 L22.2,114 C24,104.5 26,95 26.6,86.5 C27.4,79 29.2,71 31,63 L32.2,57 C32.5,66 33.6,78 33.8,88 C32.6,94 30.4,100 30.2,108 C29.1,120 29.7,134 31.7,148 C32.8,154 33,160 33,166 C32.2,174 33.7,186 35.8,196 C35,200 33,204 34,207.3 C37.8,209.2 42.2,208.4 43.3,206 L42.4,198 C44.2,188 45.3,176 44.3,166 C44.2,160 45.2,156 46.2,150 C47.4,140 48.6,128 49.1,118 L50,114 Z';

/* ---------- músculos: id → [vista, trazado de la mitad izquierda, profundo] ---------- */
const P={
 /* frente */
 trap_sup:[['f','M45.4,29.6 C41.5,32.2 35,34 29,35.4 L36.5,36.9 C40.6,35.6 43.6,34.1 46.2,32.4 Z'],
           ['b','M45.6,28.2 C41.4,32 34.6,33.9 28.4,35.5 L38.2,37.6 C42.8,36.2 46.8,34.7 50,34 L50,27.4 C48.2,27.8 46.7,28 45.6,28.2 Z']],
 delt_ant:[['f','M28.2,35.8 C26.6,40 26.2,46 26.4,52 L23.6,59.6 C27.2,57.6 30.4,53.6 32.2,48.2 C33.2,43.6 34.4,39.6 35.8,37.2 Z']],
 delt_lat:[['f','M28.2,35.8 C22.6,37.2 20.2,42 20.2,48 C20.2,53 21.4,57 23.6,59.6 L26.4,52 C26.2,46 26.6,40 28.2,35.8 Z'],
           ['b','M28.2,35.8 C22.6,37.2 20.2,42 20.2,48 C20.2,52 21,55.4 22.4,58 C22.4,50 24,42 28.2,35.8 Z']],
 pec_sup:[['f','M49.6,38.8 C45.6,37.8 40.6,37.2 36.4,37.4 C34.4,39.4 33.2,41.8 32.6,44.2 C38.4,43.6 44.2,44.2 49.6,46.4 Z']],
 pec_med:[['f','M49.6,46.4 C44.2,44.2 38.4,43.6 32.6,44.2 C32.3,47.6 32.6,51 33.6,53.2 C37.2,55 43,55.6 49.6,55 Z']],
 pec_inf:[['f','M49.6,55 C43,55.6 37.2,55 33.6,53.2 C35,57.2 38,60.2 42,61.2 C45,61.7 47.6,61.2 49.6,60.2 Z']],
 serrato:[['f','M33.6,56 C33,61 33,66 33.6,70 L36.6,69 L35.6,65.6 L37.6,64.6 L36.2,61.4 L38.4,60.4 C36.6,59.2 35,57.8 33.6,56 Z']],
 abs_sup:[['f','M49.6,62.4 L43.6,62.4 C42.6,68 42.4,74 42.6,80 L49.6,80 Z']],
 abs_inf:[['f','M49.6,80 L42.6,80 C42.9,88 45,96 49.6,104.4 Z']],
 oblicuos:[['f','M43.6,62.4 L38.6,61.2 L36.8,69.4 L33.8,70.6 C33.8,78 33.8,86 32.8,94 C36.2,96.4 40.2,99 45,100.2 C43.6,94 42.7,87 42.6,80 C42.4,74 42.6,68 43.6,62.4 Z'],
           ['b','M32.6,61 C33.6,73 34.6,85 33.2,95.6 C34.6,95.4 35.8,95.2 36.8,94.8 C35.2,85 33.8,72 32.6,61 Z']],
 bic_largo:[['f','M25.4,58.4 C22.4,62 20.4,68 20.4,74 C20.4,78 21.2,81 22.6,83.2 L24.6,83 C24.2,76 24.4,66 25.4,58.4 Z']],
 bic_corto:[['f','M25.4,58.4 C24.4,66 24.2,76 24.6,83 L26.2,83 C28,77 29.6,70 30.2,64 C29.4,61 27.6,59.2 25.4,58.4 Z']],
 braquial:[['f','M20.2,73.4 C19.8,77.6 20.2,81.6 21.2,85 L22.8,83.4 C21.4,81 20.6,77.6 20.2,73.4 Z']],
 braqrad:[['f','M20.6,84.2 C18,88 17,94 17.2,100 C17.4,106 17.8,110 18.2,113.2 L20.2,113.2 C20.2,104 20.6,94 22.2,86.2 Z']],
 flexores:[['f','M22.2,86.2 C20.6,94 20.2,104 20.2,113.2 L22.2,113.2 C23.8,106 25.6,96 26.2,88.4 C25,86.4 23.6,85.8 22.2,86.2 Z']],
 psoas:[['f','M44.2,100.6 C42.2,103.6 40.6,107.2 40,111 L42.6,110.4 C43.4,107.2 44.6,104 46.2,101.4 Z',1]],
 tfl:[['f','M31,104.4 C30.2,108.4 30,112.4 30.4,116.4 L33,110.6 C33.2,107.6 32.6,105.6 31,104.4 Z']],
 vasto_ext:[['f','M31.2,108.6 C29.6,118 29.6,132 31.2,144 C32.2,149 33.8,152 35.8,153.2 C35.2,140 35.2,124 36.2,112.4 C34.6,110.4 33,109.4 31.2,108.6 Z']],
 recto_fem:[['f','M36.2,110.6 C38.2,108.6 40.2,108.6 41.8,110.4 C42.2,124 41.6,138 39.6,150.4 L37.6,151.2 C35.8,138 35.6,124 36.2,110.6 Z']],
 aductores:[['f','M42.6,110.4 C45,111.6 47.6,114 49,117.2 C48.6,126 47.6,133 45.6,139.2 C43.6,132 42.6,121 42.6,110.4 Z']],
 vasto_int:[['f','M43.6,134.4 C45.6,136.4 46.6,142 46.2,148 C45.2,152 42.6,154 40.2,153.6 C40.6,146 41.6,139 43.6,134.4 Z']],
 tibial:[['f','M34.6,164.4 C34,174 35,186 37,196 L39,196 C38.6,184 38.2,172 37.6,164.4 Z']],
 gastro_int:[['f','M41.2,163.4 C44,168 44.8,176 43.6,186 L40.6,186 C40.4,178 40.4,170 41.2,163.4 Z'],
             ['b','M38.2,160.2 C38.2,167 38.2,175 38.2,185.2 L41.6,187.2 C44.8,179 44.8,168 42.6,160.6 C41.2,159.8 39.6,159.8 38.2,160.2 Z']],
 soleo:[['f','M40.6,186 L43.6,186 C43.2,191 42.6,195 42.2,198 L40.2,198 Z'],
        ['b','M34.6,185.2 C35,190 36,195 37,198 L41,198 C41.4,194 41.8,190 41.6,187.2 L38.2,185.2 Z']],
 /* espalda */
 trap_med:[['b','M50,34 C47,34.6 43,36 38.2,37.6 L33.2,39 C37,44 43,48 50,50 Z']],
 trap_inf:[['b','M50,50 C46,48.6 42,46.6 39.6,45.6 C42,54 46,63 50,72 Z']],
 delt_post:[['b','M28.2,35.8 C24,42 22.4,50 22.4,58 C23.4,59.6 24.2,60.2 25,60.4 C27.6,54.6 29.8,48.6 31.2,44 C31.6,41 32.2,39.4 33.2,39 Z']],
 infraesp:[['b','M33.2,39 C37,44 39.6,45.6 39.6,45.6 C39,50 37,54 34,56 C32.6,52 32,46.6 31.2,44 C31.6,41 32.2,39.6 33.2,39 Z']],
 redondo:[['b','M34,56 C37,54 39,50 39.6,45.6 L40.6,48.2 C39.6,53 37,57 34.6,58.6 Z']],
 dorsal:[['b','M32.6,56.4 C33.4,58 34,58.6 34.6,58.6 C37,57 39.6,53 40.6,48.2 C43,57 46.6,65 50,72 L50,84 C46,88 41,92 36.8,94.8 C35.2,85 33.6,72 32.6,60.4 Z']],
 romboides:[['b','M50,36.4 L41.2,40.6 C40.6,45 41,49 42,52.2 L50,56.2 Z',1]],
 lumbar:[['b','M50,74 L46.6,70 C45,80 44.6,90 45,100 L50,100 Z']],
 glut_med:[['b','M33.2,95.8 C37,95 42,96 45.6,98 C41,100 36,102.6 31.6,106 C31.6,102 32.2,98.8 33.2,95.8 Z']],
 glut_may:[['b','M31.6,106 C36,102.6 41,100 45.6,98 C47,99 48.6,100 49.6,101 L49.6,117 C44,123 36,123 30.8,117 C30.2,113 30.6,109 31.6,106 Z']],
 tri_lat:[['b','M25.4,58.4 C22.4,61 20.2,67 20.2,73 C20.2,77 21.2,80.6 22.6,83 L24.6,82.2 C24.4,75 24.6,66 25.4,58.4 Z']],
 tri_largo:[['b','M25.4,58.4 C27.4,59.4 29.4,61.4 30.4,64.2 C29.8,71 28.2,77 26.6,82.4 L24.6,82.2 C24.4,75 24.6,66 25.4,58.4 Z']],
 tri_med:[['b','M22.6,79.6 C23.6,81 25,81.8 26.6,82.4 L26.2,85.4 C24.6,85 23.4,84.4 22.6,83.4 Z']],
 extensores:[['b','M20.6,84.2 C18,88 17,94 17.2,100 C17.4,106 17.8,110 18.2,113.2 L22.2,113.2 C23.8,106 25.6,96 26.2,88.4 C24.2,85.8 22.4,84.6 20.6,84.2 Z']],
 bicfem:[['b','M30.6,120.4 C29.6,132 31.2,144 34.6,154.2 L38.2,154.2 C37.2,142 37.2,130 38.2,121.4 C35.2,121.8 32.6,121.4 30.6,120.4 Z']],
 semitend:[['b','M38.2,121.4 C37.2,130 37.2,142 38.2,154.2 L42.2,154.2 C45.2,146 47.2,136 47.6,124.2 C44.6,123.8 41.2,122.8 38.2,121.4 Z']],
 gastro_ext:[['b','M34.2,160.2 C32,166 32,176 34.6,185.2 L38.2,185.2 C38.2,175 38.2,167 38.2,160.2 C36.6,159.6 35.2,159.6 34.2,160.2 Z']]
};
/* detalles que no son músculo: rodilla, ombligo, línea alba, tendón de Aquiles */
const DET={f:'<ellipse cx="39" cy="158" rx="2.4" ry="3.2"/><circle cx="50" cy="90" r=".8"/>',b:'<path d="M38.6,188 L39.4,203" stroke-width=".8"/>'};
const LINEAS={f:'<path d="M43.2,68.4 L49.6,68.6 M42.6,74.4 L49.6,74.4 M42.6,80 L49.6,80" fill="none"/>',b:'<path d="M50,30 L50,104" fill="none"/>'};

const NOM={pec_sup:'Pectoral superior (haz clavicular)',pec_med:'Pectoral medio (haz esternal)',pec_inf:'Pectoral inferior',serrato:'Serrato anterior',
 delt_ant:'Deltoides anterior',delt_lat:'Deltoides lateral',delt_post:'Deltoides posterior',
 trap_sup:'Trapecio superior',trap_med:'Trapecio medio',trap_inf:'Trapecio inferior',romboides:'Romboides',dorsal:'Dorsal ancho',redondo:'Redondo mayor',infraesp:'Infraespinoso (manguito rotador)',lumbar:'Lumbares (erectores de la columna)',
 bic_largo:'Bíceps, cabeza larga (externa)',bic_corto:'Bíceps, cabeza corta (interna)',braquial:'Braquial',braqrad:'Braquiorradial',flexores:'Flexores del antebrazo',extensores:'Extensores del antebrazo',
 tri_largo:'Tríceps, cabeza larga',tri_lat:'Tríceps, cabeza lateral',tri_med:'Tríceps, cabeza medial',
 abs_sup:'Abdominal superior',abs_inf:'Abdominal inferior',oblicuos:'Oblicuos',psoas:'Psoas (flexor de cadera)',
 glut_may:'Glúteo mayor',glut_med:'Glúteo medio',tfl:'Tensor de la fascia lata',
 recto_fem:'Recto femoral (cuádriceps)',vasto_ext:'Vasto externo (cuádriceps)',vasto_int:'Vasto interno (cuádriceps)',aductores:'Aductores',
 bicfem:'Bíceps femoral (isquiotibiales)',semitend:'Semitendinoso (isquiotibiales)',
 gastro_int:'Gemelo interno',gastro_ext:'Gemelo externo',soleo:'Sóleo',tibial:'Tibial anterior'};

/* ---------- qué trabaja cada ejercicio: [principales, secundarios] ---------- */
const EJ={
 'Press banca plano':[['pec_med'],['pec_sup','pec_inf','delt_ant','tri_lat','tri_med']],
 'Press banca inclinado':[['pec_sup'],['pec_med','delt_ant','tri_lat','tri_med']],
 'Press banca declinado':[['pec_inf','pec_med'],['tri_lat','tri_med','delt_ant']],
 'Press con mancuernas':[['pec_med'],['pec_sup','pec_inf','delt_ant','tri_lat']],
 'Press inclinado con mancuernas':[['pec_sup'],['pec_med','delt_ant','tri_lat']],
 'Aperturas con mancuernas':[['pec_med','pec_sup'],['pec_inf','delt_ant','bic_corto']],
 'Peck deck (mariposa)':[['pec_med'],['pec_sup','pec_inf','delt_ant']],
 'Cruce de poleas':[['pec_inf','pec_med'],['pec_sup','delt_ant','serrato']],
 'Press convergente':[['pec_med'],['pec_sup','delt_ant','tri_lat','tri_med']],
 'Fondos en paralelas':[['pec_inf','tri_lat','tri_med','tri_largo'],['delt_ant','pec_med']],
 'Flexiones de brazos':[['pec_med'],['pec_inf','delt_ant','tri_lat','tri_med','abs_sup','serrato']],
 'Dominadas':[['dorsal'],['redondo','trap_inf','romboides','bic_largo','bic_corto','braquial','braqrad','delt_post']],
 'Jalón al pecho':[['dorsal'],['redondo','trap_inf','romboides','bic_largo','bic_corto','delt_post']],
 'Jalón tras nuca':[['dorsal','redondo'],['trap_med','romboides','delt_post','bic_largo']],
 'Remo con barra':[['dorsal','trap_med','romboides'],['delt_post','redondo','lumbar','bic_largo','bic_corto','braqrad']],
 'Remo con mancuerna':[['dorsal','romboides'],['trap_med','redondo','delt_post','bic_largo']],
 'Remo en polea baja':[['trap_med','romboides','dorsal'],['delt_post','redondo','bic_largo','lumbar']],
 'Remo en máquina':[['trap_med','romboides','dorsal'],['delt_post','redondo','bic_corto']],
 'Pull-over en polea':[['dorsal'],['redondo','tri_largo','pec_inf','serrato']],
 'Peso muerto':[['lumbar','glut_may','bicfem','semitend'],['trap_sup','trap_med','dorsal','vasto_ext','recto_fem','flexores','aductores']],
 'Hiperextensiones':[['lumbar'],['glut_may','bicfem','semitend']],
 'Press militar':[['delt_ant','delt_lat'],['tri_lat','tri_med','trap_sup','pec_sup','serrato']],
 'Press con mancuernas sentado':[['delt_ant','delt_lat'],['tri_lat','tri_med','trap_sup']],
 'Press Arnold':[['delt_ant','delt_lat'],['pec_sup','tri_lat','trap_sup']],
 'Vuelos laterales':[['delt_lat'],['delt_ant','trap_sup']],
 'Vuelos frontales':[['delt_ant'],['pec_sup','delt_lat','serrato']],
 'Pájaros (posterior)':[['delt_post'],['trap_med','romboides','infraesp','redondo']],
 'Face pull':[['delt_post','infraesp'],['trap_med','romboides','trap_sup']],
 'Remo al mentón':[['delt_lat','trap_sup'],['delt_ant','bic_largo','braqrad']],
 'Encogimientos (trapecio)':[['trap_sup'],['trap_med','flexores']],
 'Curl con barra':[['bic_corto','bic_largo'],['braquial','braqrad','flexores']],
 'Curl con barra Z':[['bic_largo','bic_corto','braquial'],['braqrad']],
 'Curl con mancuernas':[['bic_largo','bic_corto'],['braquial','braqrad']],
 'Curl martillo':[['braquial','braqrad'],['bic_largo','flexores']],
 'Curl concentrado':[['bic_corto'],['bic_largo','braquial']],
 'Curl en banco Scott':[['bic_corto'],['braquial','bic_largo']],
 'Curl en polea':[['bic_largo','bic_corto'],['braquial','braqrad']],
 'Press francés':[['tri_largo','tri_lat'],['tri_med']],
 'Extensión en polea con soga':[['tri_lat'],['tri_med','tri_largo','extensores']],
 'Extensión en polea con barra':[['tri_lat','tri_med'],['tri_largo']],
 'Extensión por encima de la cabeza':[['tri_largo'],['tri_lat','tri_med']],
 'Patada de tríceps':[['tri_lat','tri_med'],['tri_largo','delt_post']],
 'Fondos entre bancos':[['tri_lat','tri_med','tri_largo'],['delt_ant','pec_inf']],
 'Press cerrado':[['tri_lat','tri_med','tri_largo'],['pec_med','delt_ant']],
 'Sentadilla':[['recto_fem','vasto_ext','vasto_int','glut_may'],['aductores','bicfem','lumbar','soleo']],
 'Prensa':[['vasto_ext','vasto_int','recto_fem'],['glut_may','aductores','bicfem']],
 'Sillón de cuádriceps':[['recto_fem','vasto_ext','vasto_int'],[]],
 'Camilla de isquiotibiales':[['bicfem','semitend'],['gastro_int','gastro_ext']],
 'Estocadas':[['vasto_ext','recto_fem','vasto_int','glut_may'],['bicfem','aductores','glut_med','soleo']],
 'Sentadilla búlgara':[['glut_may','vasto_ext','vasto_int','recto_fem'],['glut_med','aductores','bicfem']],
 'Peso muerto rumano':[['bicfem','semitend','glut_may'],['lumbar','aductores','trap_sup','flexores']],
 'Sentadilla hack':[['vasto_ext','vasto_int','recto_fem'],['glut_may','aductores']],
 'Aductores':[['aductores'],['psoas']],
 'Abductores':[['glut_med','tfl'],['glut_may']],
 'Hip thrust':[['glut_may'],['glut_med','bicfem','semitend','vasto_ext','lumbar']],
 'Puente de glúteo':[['glut_may'],['bicfem','semitend','lumbar']],
 'Patada de glúteo en polea':[['glut_may'],['bicfem','semitend','glut_med']],
 'Abducción en máquina':[['glut_med','tfl'],['glut_may']],
 'Step up al cajón':[['glut_may','vasto_ext','recto_fem','vasto_int'],['glut_med','bicfem','gastro_ext','soleo']],
 'Gemelos de pie':[['gastro_int','gastro_ext'],['soleo']],
 'Gemelos sentado':[['soleo'],['gastro_int','gastro_ext']],
 'Gemelos en prensa':[['gastro_int','gastro_ext'],['soleo']],
 'Crunch':[['abs_sup'],['abs_inf','oblicuos']],
 'Crunch en polea':[['abs_sup','abs_inf'],['oblicuos']],
 'Elevación de piernas':[['abs_inf','psoas'],['abs_sup','oblicuos','recto_fem']],
 'Rueda abdominal':[['abs_sup','abs_inf'],['oblicuos','dorsal','serrato','delt_ant','tri_largo']],
 'Russian twist':[['oblicuos'],['abs_sup','abs_inf','psoas']],
 'Oblicuos':[['oblicuos'],['abs_sup']],
 'Plancha':[['abs_sup','abs_inf'],['oblicuos','delt_ant','glut_may','serrato','recto_fem']],
 'Plancha lateral':[['oblicuos'],['glut_med','abs_sup','delt_lat']],
 'Curl de muñeca':[['flexores'],[]],
 'Curl invertido':[['braqrad','extensores'],['braquial','bic_largo']],
 'Caminata del granjero':[['flexores','trap_sup'],['extensores','oblicuos','abs_inf','trap_med','gastro_int','gastro_ext']],
 'Cinta':[['recto_fem','vasto_ext','bicfem','gastro_int','gastro_ext'],['glut_may','soleo','tibial','abs_inf']],
 'Bicicleta fija':[['recto_fem','vasto_ext','vasto_int'],['glut_may','bicfem','gastro_ext','soleo']],
 'Elíptico':[['recto_fem','vasto_ext','glut_may'],['bicfem','gastro_ext','delt_ant','pec_med','dorsal','bic_largo','tri_lat']],
 'Remo ergómetro':[['dorsal','vasto_ext','recto_fem','glut_may'],['trap_med','romboides','delt_post','bic_largo','lumbar','bicfem']],
 'Escaladora':[['glut_may','vasto_ext','recto_fem'],['bicfem','gastro_ext','gastro_int','soleo']],
 'Soga':[['gastro_int','gastro_ext','soleo'],['vasto_ext','recto_fem','delt_ant','delt_lat','flexores']]
};
/* ejercicios propios: por el grupo que eligió */
const GRUPO={pecho:[['pec_sup','pec_med','pec_inf'],['delt_ant','tri_lat']],espalda:[['dorsal','trap_med','romboides'],['delt_post','bic_largo']],hombros:[['delt_ant','delt_lat','delt_post'],['trap_sup']],
 biceps:[['bic_largo','bic_corto'],['braquial','braqrad']],triceps:[['tri_largo','tri_lat','tri_med'],[]],piernas:[['recto_fem','vasto_ext','vasto_int'],['glut_may','bicfem','semitend']],
 gluteos:[['glut_may','glut_med'],['bicfem']],pantorrillas:[['gastro_int','gastro_ext','soleo'],[]],abdomen:[['abs_sup','abs_inf','oblicuos'],[]],antebrazos:[['flexores','extensores','braqrad'],[]],
 cardio:[['recto_fem','vasto_ext','glut_may'],['gastro_int','gastro_ext','bicfem']]};

const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const POR_ID={};for(const n in EJ)POR_ID['e_'+slug(n)]=EJ[n];

function dePara(id,g){return POR_ID[id]||GRUPO[g]||[[],[]]}

/* qué vista conviene mostrar más grande: la que tiene más principales */
function vistaDe(pr){let f=0,b=0;pr.forEach(k=>(P[k]||[]).forEach(([v])=>v==='f'?f++:b++));return b>f?'b':'f'}

function cuerpo(v,pr,se,dx){const esP=new Set(pr),esS=new Set(se);let m='';
 for(const k in P)for(const [vv,d,prof] of P[k]){if(vv!==v)continue;const c=esP.has(k)?'mp':esS.has(k)?'ms':prof?'mz prof':'mz';
  m+=`<path class="${c}" data-m="${k}" d="${d}"><title>${NOM[k]}</title></path><path class="${c}" data-m="${k}" d="${d}" transform="translate(100 0) scale(-1 1)"><title>${NOM[k]}</title></path>`}
 const lin=LINEAS[v],det=DET[v];
 const esp=' transform="translate(100 0) scale(-1 1)"';
 return `<g transform="translate(${dx} 0)"><path class="silb" d="${SIL}"/><path class="silb" d="${SIL}"${esp}/><path class="sil" d="${SIL}"/><path class="sil" d="${SIL}"${esp}/>${m}<g class="mlin">${lin}${lin.replace('<path','<path transform="translate(100 0) scale(-1 1)"')}</g><g class="mdet">${det}${v==='b'?det.replace('<path','<path transform="translate(100 0) scale(-1 1)"'):det.replace('<ellipse','<ellipse transform="translate(100 0) scale(-1 1)"').replace(/<circle[^>]*\/>$/,'')}</g><text x="50" y="222" class="mvt">${v==='f'?'FRENTE':'ESPALDA'}</text></g>`}

/* el mapa completo, con la lista de nombres */
function mapa(id,g){const [pr,se]=dePara(id,g);if(!pr.length)return '';
 const svg=`<svg viewBox="-4 0 218 226" class="musvg" role="img" aria-label="Músculos que trabaja">${cuerpo('f',pr,se,0)}${cuerpo('b',pr,se,110)}</svg>`;
 return `<div class="musmap" onclick="MU.tocar(event,this)">${svg}<div class="muslis"><div><i class="mp"></i><span><b>Trabaja sobre todo:</b> ${pr.map(k=>NOM[k]).join(' · ')}</span></div>${se.length?`<div><i class="ms"></i><span><b>También ayudan:</b> ${se.map(k=>NOM[k]).join(' · ')}</span></div>`:''}<small class="mustoc">Tocá un músculo del dibujo para ver su nombre.</small></div></div>`}

function tocar(ev,box){const t=ev.target.closest&&ev.target.closest('[data-m]');if(!t)return;const k=t.dataset.m;
 box.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));box.querySelectorAll(`[data-m="${k}"]`).forEach(x=>x.classList.add('sel'));
 const s=box.querySelector('.mustoc');if(s)s.innerHTML='👉 <b>'+NOM[k]+'</b>'}

window.MU={mapa,tocar,dePara,NOM,tiene:id=>!!POR_ID[id],nombres:()=>Object.keys(EJ)};
})();
