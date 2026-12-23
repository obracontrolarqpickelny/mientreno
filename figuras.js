/* Mi Salud — cómo se hace cada ejercicio: figuras humanas 3D propias, ya renderizadas (carpeta fig/).
   fig/m/<id>.webp = miniatura · fig/v/<id>.webp = 16 cuadros en grilla de 4 × 4 · fig/g/<grupo>.webp = grupos.
   Los dibujos se generan con el proyecto figuras3d (fuera de este repo): no editar a mano la tabla de abajo.  */
(function(){
'use strict';
const EJ={
"e_press_banca_plano":{"n": "Press banca plano", "p": ["Empujá la barra hacia arriba", "Bajá lento hasta el pecho"], "tip": "Escápulas juntas y pies firmes en el piso."},
"e_press_banca_inclinado":{"n": "Press banca inclinado", "p": ["Empujá hacia arriba", "Bajá a la parte alta del pecho"], "tip": "Banco a 30–45°. Codos un poco por debajo de los hombros."},
"e_press_banca_declinado":{"n": "Press banca declinado", "p": ["Empujá hacia arriba", "Bajá a la parte baja del pecho"], "tip": "Piernas trabadas en el rodillo. Bajá controlando."},
"e_press_con_mancuernas":{"n": "Press con mancuernas", "p": ["Empujá y juntá arriba", "Bajá abriendo los codos"], "tip": "Las mancuernas bajan hasta la altura del pecho."},
"e_press_inclinado_con_mancuernas":{"n": "Press inclinado con mancuernas", "p": ["Empujá hacia arriba", "Bajá controlando"], "tip": "Banco a 30–45°. Muñecas firmes sobre los codos."},
"e_aperturas_con_mancuernas":{"n": "Aperturas con mancuernas", "p": ["Cerrá como abrazando un árbol", "Abrí lento, codos apenas flexionados"], "tip": "Vista desde los pies del banco. No bajes más allá de la línea de los hombros."},
"e_peck_deck_mariposa":{"n": "Peck deck (mariposa)", "p": ["Juntá los brazos adelante", "Abrí lento hasta sentir el estiramiento"], "tip": "Espalda pegada al respaldo. Codos a la altura de los hombros."},
"e_cruce_de_poleas":{"n": "Cruce de poleas", "p": ["Bajá y cruzá las manos adelante", "Volvé lento, brazos semiflexionados"], "tip": "Un pie adelante, torso apenas inclinado."},
"e_press_convergente":{"n": "Press convergente", "p": ["Empujá hacia adelante", "Volvé lento hasta el pecho"], "tip": "Espalda pegada al respaldo. Manijas a la altura del pecho."},
"e_fondos_en_paralelas":{"n": "Fondos en paralelas", "p": ["Empujá hasta estirar los brazos", "Bajá con el torso inclinado"], "tip": "Inclinate hacia adelante para trabajar pecho."},
"e_flexiones_de_brazos":{"n": "Flexiones de brazos", "p": ["Empujá el piso", "Bajá con el cuerpo recto"], "tip": "Cuerpo como una tabla: sin hundir la cadera."},
"e_dominadas":{"n": "Dominadas", "p": ["Subí hasta pasar el mentón", "Bajá lento hasta estirar"], "tip": "Vista de espalda. Llevá los codos hacia abajo y atrás."},
"e_jalon_al_pecho":{"n": "Jalón al pecho", "p": ["Tirá la barra al pecho", "Subí lento sin soltar la tensión"], "tip": "Vista de espalda. Pecho arriba, codos hacia abajo."},
"e_jalon_tras_nuca":{"n": "Jalón tras nuca", "p": ["Bajá la barra detrás de la nuca", "Subí lento"], "tip": "Solo con buena movilidad de hombros; si molesta, hacelo al pecho."},
"e_remo_con_barra":{"n": "Remo con barra", "p": ["Tirá la barra al ombligo", "Bajá con la espalda recta"], "tip": "Rodillas flexionadas y torso inclinado unos 45°."},
"e_remo_con_mancuerna":{"n": "Remo con mancuerna", "p": ["Tirá la mancuerna a la cadera", "Bajá estirando el brazo"], "tip": "Una rodilla y una mano en el banco. Espalda plana."},
"e_remo_en_polea_baja":{"n": "Remo en polea baja", "p": ["Tirá al abdomen, pecho afuera", "Estirá adelante sin curvar la espalda"], "tip": "Rodillas apenas flexionadas. El torso casi no se mueve."},
"e_remo_en_maquina":{"n": "Remo en máquina", "p": ["Tirá los codos hacia atrás", "Estirá lento adelante"], "tip": "Pecho apoyado en el respaldo. Juntá las escápulas."},
"e_pull_over_en_polea":{"n": "Pull-over en polea", "p": ["Bajá la barra con brazos estirados", "Volvé arriba lento"], "tip": "Brazos casi rectos todo el recorrido."},
"e_peso_muerto":{"n": "Peso muerto", "p": ["Empujá el piso y pará el cuerpo", "Bajá con la barra pegada a las piernas"], "tip": "Espalda recta siempre. La barra cerca del cuerpo."},
"e_hiperextensiones":{"n": "Hiperextensiones", "p": ["Subí hasta alinear con las piernas", "Bajá lento"], "tip": "No pases de la línea del cuerpo arriba."},
"e_press_militar":{"n": "Press militar", "p": ["Empujá por encima de la cabeza", "Bajá a la altura del mentón"], "tip": "Abdomen firme, sin arquear la espalda."},
"e_press_con_mancuernas_sentado":{"n": "Press con mancuernas sentado", "p": ["Empujá hacia arriba", "Bajá a la altura de las orejas"], "tip": "Espalda apoyada en el respaldo."},
"e_press_arnold":{"n": "Press Arnold", "p": ["Subí girando las palmas hacia adelante", "Bajá girando hasta mirarte"], "tip": "Empezá con las palmas mirándote y terminá mirando adelante."},
"e_vuelos_laterales":{"n": "Vuelos laterales", "p": ["Subí los brazos a los costados", "Bajá lento"], "tip": "Hasta la altura de los hombros, codos apenas flexionados."},
"e_vuelos_frontales":{"n": "Vuelos frontales", "p": ["Subí el brazo adelante", "Bajá controlando"], "tip": "Hasta la altura de los hombros. Sin balancear."},
"e_pajaros_posterior":{"n": "Pájaros (posterior)", "p": ["Abrí los brazos hacia los costados", "Bajá lento"], "tip": "Torso inclinado casi paralelo al piso. Codos apenas flexionados."},
"e_face_pull":{"n": "Face pull", "p": ["Tirá la soga hacia la cara", "Estirá lento"], "tip": "Codos altos y abiertos. Juntá las escápulas."},
"e_remo_al_menton":{"n": "Remo al mentón", "p": ["Subí la barra hasta el pecho", "Bajá lento"], "tip": "Codos por encima de las manos, sin pasar los hombros."},
"e_encogimientos_trapecio":{"n": "Encogimientos (trapecio)", "p": ["Subí los hombros a las orejas", "Bajá lento"], "tip": "Sin girar los hombros, solo arriba y abajo."},
"e_curl_con_barra":{"n": "Curl con barra", "p": ["Subí la barra doblando los codos", "Bajá lento hasta estirar"], "tip": "Codos quietos pegados al cuerpo."},
"e_curl_con_barra_z":{"n": "Curl con barra Z", "p": ["Subí doblando los codos", "Bajá lento"], "tip": "La barra Z cuida las muñecas. Codos quietos."},
"e_curl_con_mancuernas":{"n": "Curl con mancuernas", "p": ["Subí girando la palma hacia arriba", "Bajá lento"], "tip": "Alterná brazos o los dos juntos. Sin balancear."},
"e_curl_martillo":{"n": "Curl martillo", "p": ["Subí con la palma mirando adentro", "Bajá lento"], "tip": "Agarre neutro, como sosteniendo un martillo."},
"e_curl_concentrado":{"n": "Curl concentrado", "p": ["Subí la mancuerna al hombro", "Bajá estirando del todo"], "tip": "Codo apoyado en la cara interna del muslo."},
"e_curl_en_banco_scott":{"n": "Curl en banco Scott", "p": ["Subí doblando los codos", "Bajá lento sin estirar de golpe"], "tip": "Brazos bien apoyados en el atril."},
"e_curl_en_polea":{"n": "Curl en polea", "p": ["Subí doblando los codos", "Bajá lento"], "tip": "Codos quietos. Tensión constante del cable."},
"e_press_frances":{"n": "Press francés", "p": ["Estirá los brazos hacia arriba", "Bajá la barra hacia la frente"], "tip": "Solo se mueven los antebrazos; codos quietos."},
"e_extension_en_polea_con_soga":{"n": "Extensión en polea con soga", "p": ["Empujá la soga hacia abajo", "Subí lento hasta el pecho"], "tip": "Codos pegados al cuerpo. Abrí la soga abajo."},
"e_extension_en_polea_con_barra":{"n": "Extensión en polea con barra", "p": ["Empujá la barra hacia abajo", "Subí lento"], "tip": "Codos quietos a los costados."},
"e_extension_por_encima_de_la_cabeza":{"n": "Extensión por encima de la cabeza", "p": ["Estirá los brazos arriba", "Bajá la mancuerna detrás de la cabeza"], "tip": "Codos apuntando al techo, cerca de la cabeza."},
"e_patada_de_triceps":{"n": "Patada de tríceps", "p": ["Estirá el brazo hacia atrás", "Volvé lento a 90°"], "tip": "El codo queda fijo, alto y pegado al cuerpo."},
"e_fondos_entre_bancos":{"n": "Fondos entre bancos", "p": ["Empujá hasta estirar los brazos", "Bajá doblando los codos"], "tip": "Espalda cerca del banco. Codos hacia atrás."},
"e_press_cerrado":{"n": "Press cerrado", "p": ["Empujá hacia arriba", "Bajá con los codos pegados"], "tip": "Manos al ancho de los hombros."},
"e_sentadilla":{"n": "Sentadilla", "p": ["Empujá el piso y subí", "Bajá con la cola atrás"], "tip": "Rodillas en línea con los pies. Espalda recta."},
"e_prensa":{"n": "Prensa", "p": ["Empujá la plataforma", "Bajá hasta 90° de rodilla"], "tip": "No trabes las rodillas arriba. Cola apoyada."},
"e_sillon_de_cuadriceps":{"n": "Sillón de cuádriceps", "p": ["Estirá las piernas", "Bajá lento"], "tip": "Rodillas alineadas con el eje de la máquina."},
"e_camilla_de_isquiotibiales":{"n": "Camilla de isquiotibiales", "p": ["Llevá los talones a la cola", "Estirá lento"], "tip": "Cadera pegada al banco."},
"e_estocadas":{"n": "Estocadas", "p": ["Bajá con un paso largo", "Empujá con la pierna de adelante"], "tip": "La rodilla de adelante no pasa la punta del pie."},
"e_sentadilla_bulgara":{"n": "Sentadilla búlgara", "p": ["Bajá la rodilla de atrás", "Subí empujando con la de adelante"], "tip": "Pie de atrás apoyado en el banco."},
"e_peso_muerto_rumano":{"n": "Peso muerto rumano", "p": ["Bajá llevando la cola atrás", "Subí apretando glúteos"], "tip": "Piernas casi rectas, barra pegada a las piernas."},
"e_sentadilla_hack":{"n": "Sentadilla hack", "p": ["Empujá con todo el pie", "Bajá hasta 90°"], "tip": "Espalda apoyada todo el tiempo."},
"e_aductores":{"n": "Aductores", "p": ["Juntá las piernas", "Abrí lento"], "tip": "Espalda pegada al respaldo."},
"e_abductores":{"n": "Abductores", "p": ["Abrí las piernas", "Cerrá lento"], "tip": "Espalda pegada al respaldo."},
"e_hip_thrust":{"n": "Hip thrust", "p": ["Subí la cadera apretando glúteos", "Bajá controlando"], "tip": "Espalda alta apoyada en el banco. Mentón adentro."},
"e_puente_de_gluteo":{"n": "Puente de glúteo", "p": ["Subí la cadera", "Bajá lento"], "tip": "Apretá glúteos arriba un segundo."},
"e_patada_de_gluteo_en_polea":{"n": "Patada de glúteo en polea", "p": ["Llevá la pierna atrás y arriba", "Volvé lento"], "tip": "Cadera quieta, sin arquear la espalda."},
"e_abduccion_en_maquina":{"n": "Abducción en máquina", "p": ["Abrí las piernas", "Cerrá lento"], "tip": "Inclinate un poco adelante para más glúteo."},
"e_step_up_al_cajon":{"n": "Step up al cajón", "p": ["Subí empujando con la pierna de arriba", "Bajá lento"], "tip": "Todo el pie arriba del cajón."},
"e_gemelos_de_pie":{"n": "Gemelos de pie", "p": ["Subí en puntas de pie", "Bajá estirando los talones"], "tip": "Rodillas estiradas. Pausa arriba."},
"e_gemelos_sentado":{"n": "Gemelos sentado", "p": ["Subí los talones", "Bajá estirando"], "tip": "La almohadilla sobre los muslos, cerca de las rodillas."},
"e_gemelos_en_prensa":{"n": "Gemelos en prensa", "p": ["Empujá con las puntas", "Volvé estirando"], "tip": "Piernas casi rectas; solo se mueven los tobillos."},
"e_crunch":{"n": "Crunch", "p": ["Subí despegando los hombros", "Bajá lento"], "tip": "Manos en la nuca sin tirar del cuello."},
"e_crunch_en_polea":{"n": "Crunch en polea", "p": ["Encorvate llevando los codos a las rodillas", "Volvé lento"], "tip": "La cadera no se mueve; trabaja el abdomen."},
"e_elevacion_de_piernas":{"n": "Elevación de piernas", "p": ["Subí las piernas estiradas", "Bajá lento sin tocar el piso"], "tip": "Zona lumbar pegada al piso."},
"e_rueda_abdominal":{"n": "Rueda abdominal", "p": ["Rodá hacia adelante", "Volvé con el abdomen firme"], "tip": "No dejes caer la cadera."},
"e_russian_twist":{"n": "Russian twist", "p": ["Girá hacia un lado", "Girá hacia el otro"], "tip": "Torso un poco atrás y pies despegados del piso."},
"e_oblicuos":{"n": "Oblicuos", "p": ["Inclinate hacia el costado", "Volvé al centro"], "tip": "Sin girar el torso, solo de costado."},
"e_plancha":{"n": "Plancha", "p": ["Mantené el cuerpo recto", "Respirá sin hundir la cadera"], "tip": "Codos debajo de los hombros. Abdomen y glúteos firmes.", "T": [2.2, 0.3, 2.2, 0.3]},
"e_plancha_lateral":{"n": "Plancha lateral", "p": ["Mantené la cadera arriba", "Respirá y aguantá"], "tip": "Codo debajo del hombro. Cuerpo en línea recta de la cabeza a los pies.", "T": [2.2, 0.3, 2.2, 0.3]},
"e_curl_de_muneca":{"n": "Curl de muñeca", "p": ["Subí la barra con las muñecas", "Bajá lento"], "tip": "Antebrazos apoyados en los muslos; solo se mueve la muñeca."},
"e_curl_invertido":{"n": "Curl invertido", "p": ["Subí con las palmas hacia abajo", "Bajá lento"], "tip": "Agarre por arriba de la barra. Codos quietos."},
"e_caminata_del_granjero":{"n": "Caminata del granjero", "p": ["Caminá derecho con peso en las manos", "Hombros atrás, pasos cortos"], "tip": "Mantené el abdomen firme y la mirada al frente.", "per": 1.5},
"e_cinta":{"n": "Cinta", "p": ["Corré con pasos cortos", "Mirada al frente, hombros sueltos"], "tip": "Empezá suave y subí la velocidad de a poco.", "per": 0.75},
"e_bicicleta_fija":{"n": "Bicicleta fija", "p": ["Pedaleá a ritmo parejo", "Espalda larga, sin rebotar"], "tip": "Asiento a la altura de la cadera.", "per": 1.1},
"e_eliptico":{"n": "Elíptico", "p": ["Pasos largos y redondos", "Empujá y tirá con los brazos"], "tip": "Talones apoyados en los pedales.", "per": 1.3},
"e_remo_ergometro":{"n": "Remo ergómetro", "p": ["Empujá con las piernas, después tirá", "Volvé estirando brazos y luego piernas"], "tip": "Piernas → espalda → brazos, y al revés para volver.", "per": 2.4},
"e_escaladora":{"n": "Escaladora", "p": ["Subí escalón por escalón", "Apoyá todo el pie"], "tip": "No te cuelgues de las barandas.", "per": 1.4},
"e_soga":{"n": "Soga", "p": ["Saltá apenas, con las puntas", "Girá la soga con las muñecas"], "tip": "Saltos bajos y rodillas sueltas.", "per": 0.8}};
const N=16,T0=[1.1,.35,1.7,.15];
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const suma=T=>T.reduce((a,b)=>a+b,0);
/* cuadro y fase (0 = primer texto, 1 = segundo) en el segundo t */
function estado(d,t){if(d.per)return {i:Math.floor(t/d.per*N)%N,f:0};const T=d.T||T0;let x=t%suma(T),u;
 if(x<T[0])return {i:Math.round(ease(x/T[0])*(N-1)),f:0};x-=T[0];if(x<T[1])return {i:N-1,f:0};x-=T[1];u=x<T[2]?1-ease(x/T[2]):0;return {i:Math.round(u*(N-1)),f:1}}
const tiene=id=>!!EJ[id];
function mini(id,g,w){w=w||72;return tiene(id)?`<img class="anmini" src="fig/m/${id}.webp" width="${w}" height="${Math.round(w*.72)}" alt="" loading="lazy" decoding="async">`:''}
function video(id,g){const d=EJ[id];if(!d)return '';
 return `<div class="anv" data-id="${id}" onclick="AN.pausa(this)" role="img" aria-label="Cómo se hace: ${d.n}"><div class="ancu" style="background-image:url(fig/m/${id}.webp)"></div><div class="anpaso"><span class="anf">${d.p[0]}</span><span class="anpp">⏸ En pausa</span></div><div class="anbar"><i></i></div></div><p class="antip">💡 ${d.tip}</p>`}
const VIVOS=new Set();let raf=0;
function tick(now){raf=0;VIVOS.forEach(el=>{if(!el.isConnected){VIVOS.delete(el);return}if(el._pausa||!el._ok)return;
  const d=EJ[el.dataset.id],t=(now-el._t0)/1000,e=estado(d,t);if(e.i!==el._i){el._i=e.i;el._cu.style.backgroundPosition=(e.i%4)/3*100+'% '+Math.floor(e.i/4)/3*100+'%'}
  if(e.f!==el._f){el._f=e.f;el._txt.textContent=d.p[e.f]}const dur=d.per?6.6:2*suma(d.T||T0);el._bar.style.width=((t%dur)/dur*100).toFixed(1)+'%'});
 if(VIVOS.size)raf=requestAnimationFrame(tick)}
function arrancar(){document.querySelectorAll('.anv').forEach(el=>{if(VIVOS.has(el))return;el._cu=el.querySelector('.ancu');el._txt=el.querySelector('.anf');el._bar=el.querySelector('.anbar i');el._f=0;VIVOS.add(el);
  const src=`fig/v/${el.dataset.id}.webp`,im=new Image();im.onload=()=>{el._cu.style.backgroundImage=`url(${src})`;el._cu.style.backgroundSize='400% 400%';el._t0=performance.now();el._ok=1;if(!raf)raf=requestAnimationFrame(tick)};
  im.onerror=()=>{el._txt.textContent='Sin señal: la animación se ve cuando haya internet'};im.src=src});if(VIVOS.size&&!raf)raf=requestAnimationFrame(tick)}
function pausa(el){if(!el._ok)return;el._pausa=!el._pausa;el.classList.toggle('pausado',el._pausa);if(el._pausa)el._tp=performance.now();else{el._t0+=performance.now()-(el._tp||performance.now());if(!raf)raf=requestAnimationFrame(tick)}}
/* deja guardadas en el teléfono las animaciones de estos ejercicios, para el gimnasio sin señal */
function guardar(ids){ids.filter(tiene).forEach((id,k)=>setTimeout(()=>fetch(`fig/v/${id}.webp`).catch(()=>{}),k*700))}
window.AN={tiene,mini,video,arrancar,pausa,guardar,nombres:()=>Object.values(EJ).map(d=>d.n)};
})();
