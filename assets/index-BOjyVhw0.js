(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`mm`,nombre:`Milímetros (mm)`},{id:`cm`,nombre:`Centímetros (cm)`},{id:`m`,nombre:`Metros (m)`},{id:`in`,nombre:`Pulgadas (″)`}],t={mm:10,cm:1,m:.01,in:1/2.54},n={mm:1,cm:2,m:4},r={mm:`mm`,cm:`cm`,m:`m`,in:`″`},i=`cm`;function a(){return i}function o(e){i=e}function s(e){return e===`mm`||e===`cm`||e===`m`||e===`in`}function c(e=i){return r[e]}function l(e=i){return e===`in`?.635:1}function u(e,t){let n=Number(e.toFixed(t))||0;return String(n).replace(`.`,`,`)}function d(e){let t=Math.round(Math.abs(e)/2.54*16),n=e<0&&t>0?`-`:``,r=Math.floor(t/16),i=t%16,a=16;for(;i>0&&i%2==0;)i/=2,a/=2;return i===0?`${n}${r}`:r>0?`${n}${r} ${i}/${a}`:`${n}${i}/${a}`}function f(e,a=!0,o=i){let s=o===`in`?d(e):u(e*t[o],n[o]);return a?o===`in`?`${s}″`:`${s} ${r[o]}`:s}function p(e){let t=e.trim(),n=1;t.startsWith(`-`)&&(n=-1,t=t.slice(1).trim());let r=/^(\d+)\s+(\d+)\/(\d+)$/.exec(t);return r&&Number(r[3])>0?n*(Number(r[1])+Number(r[2])/Number(r[3])):(r=/^(\d+)\/(\d+)$/.exec(t),r&&Number(r[2])>0?n*Number(r[1])/Number(r[2]):/^(\d+([.,]\d*)?|[.,]\d+)$/.test(t)?n*Number(t.replace(`,`,`.`)):null)}function m(e,n=i){let r=e.trim().toLowerCase().replace(/[″”“]/g,`"`).replace(/[′’]/g,`'`).replace(/\s*(pulgadas?|pulg|in)$/,`"`);if(!r)return null;let a=/^(-?\d+(?:[.,]\d+)?)\s*(?:'|ft|pies?)\s*(.*)$/.exec(r);if(a){let e=p(a[1]),t=a[2].replace(/"$/,``).trim(),n=t?p(t):0;return e===null||n===null?null:(e*12+(e<0?-n:n))*2.54}let o=/(mm|cm|m|")$/.exec(r),s=o?o[1]===`"`?`in`:o[1]:n,c=p(o?r.slice(0,-o[1].length):r);return c===null?null:c/t[s]}function h(e,t=i){let n=e.split(/[;xX*×]/).map(e=>e.trim()).filter(e=>e.length>0);if(n.length===0)return null;let r=n.map(e=>m(e,t));return r.some(e=>e===null||!Number.isFinite(e))?null:r}var g=[0,1,2],_=[`rojo`,`verde`,`azul`];function v(e,t=.01){let n=Math.round(e/t)*t;return Math.round(n*1e4)/1e4||0}var y=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],b=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],x=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],S=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],C=e=>Math.hypot(e[0],e[1],e[2]),w=(e,t)=>C(b(e,t)),T=(e,t=.1)=>[v(e[0],t),v(e[1],t),v(e[2],t)];function E(e,t=1){let n=[0,0,0];return n[e]=t,n}function D(e){return g.filter(t=>t!==e)}function O(e){let t=g.filter(t=>Math.abs(e[t])>1e-6);return t.length===1?t[0]:null}function k(e,t,n,r){let i=b(e,n),a=S(t,t),o=S(t,r),s=S(r,r),c=S(t,i),l=S(r,i),u=a*s-o*o;return Math.abs(u)<1e-9?null:(o*l-s*c)/u}function A(e){return[(e.min[0]+e.max[0])/2,(e.min[1]+e.max[1])/2,(e.min[2]+e.max[2])/2]}function j(e){let t=(e%360+360)%360;return t>180&&(t-=360),v(t,.01)}function ee(e,t,n,r){let i=r*Math.PI/180,a=Math.cos(i),o=Math.sin(i),[s,c]=n===0?[1,2]:n===1?[2,0]:[0,1],l=e[s]-t[s],u=e[c]-t[c],d=[...e];return d[s]=t[s]+l*a-u*o,d[c]=t[c]+l*o+u*a,d}function M(e,t){return e.giro?ee(t,A(e),e.giro.eje,e.giro.grados):t}function te(e,t,n){let r=j(n),i={...e};return r===0?delete i.giro:i.giro={eje:t,grados:r},i}function ne(e,t){if(!e.giro)return{min:[...e.min],max:[...e.max]};let n=t??N(e).map(t=>M(e,t)),r=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let e of n)for(let t of g)r[t]=Math.min(r[t],e[t]),i[t]=Math.max(i[t],e[t]);return{min:r,max:i}}function N(e){let t=[];for(let n of[e.min[0],e.max[0]])for(let r of[e.min[1],e.max[1]])for(let i of[e.min[2],e.max[2]])t.push([n,r,i]);return t}function re(e,t){let n=t([0,0,0]),r=[0,0,0];r[e.eje]=1;let i=t(r),a=[i[0]-n[0],i[1]-n[1],i[2]-n[2]],o=g.reduce((e,t)=>Math.abs(a[t])>Math.abs(a[e])?t:e,0);return{eje:o,grados:a[o]<0?j(-e.grados):e.grados}}function ie(e){if(!e||typeof e!=`object`)return;let{eje:t,grados:n}=e;if(t!==0&&t!==1&&t!==2||typeof n!=`number`||!Number.isFinite(n))return;let r=j(n);return r===0?void 0:{eje:t,grados:r}}function ae(e){let t=[...e].sort((e,t)=>e[0]-t[0]||e[1]-t[1]);if(t.length<3)return t;let n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),r=[];for(let e of t){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],e)<=1e-9;)r.pop();r.push(e)}let i=[];for(let e=t.length-1;e>=0;e--){let r=t[e];for(;i.length>=2&&n(i[i.length-2],i[i.length-1],r)<=1e-9;)i.pop();i.push(r)}return[...r.slice(0,-1),...i.slice(0,-1)]}var oe={"Modelo nuevo (se puede deshacer)":`New model (can be undone)`,Nuevo:`New`,"Abrir un archivo .tcad":`Open a .tcad file`,Abrir:`Open`,"Guardar en un archivo (Ctrl+S)":`Save to a file (Ctrl+S)`,Guardar:`Save`,"Exportar para otros programas (lo elegido, o todo)":`Export for other programs (the selection, or everything)`,"Exportar ▾":`Export ▾`,"Para imprimir en 3D o abrir en cualquier programa 3D":`For 3D printing or opening in any 3D program`,"STL (impresión 3D)":`STL (3D printing)`,"Cada pieza con su nombre, para Blender, SketchUp o FreeCAD":`Each piece with its name, for Blender, SketchUp or FreeCAD`,"OBJ (Blender, SketchUp)":`OBJ (Blender, SketchUp)`,"Cada pieza acostada y en fila, una capa por material":`Each piece laid flat in a row, one layer per material`,"DXF (CNC, piezas planas)":`DXF (CNC, flat pieces)`,"Link con el modelo adentro, para mandar por WhatsApp o mail":`Link with the model inside, to send by WhatsApp or email`,Compartir:`Share`,"Deshacer (Ctrl+Z)":`Undo (Ctrl+Z)`,Deshacer:`Undo`,"Rehacer (Ctrl+Y)":`Redo (Ctrl+Y)`,Rehacer:`Redo`,"Ver todo (Shift+Z)":`Zoom to fit (Shift+Z)`,"Ver todo":`Zoom to fit`,"Vistas y proyección":`Views and projection`,"Cámara ▾":`Camera ▾`,Isométrica:`Isometric`,Arriba:`Top`,Frente:`Front`,Derecha:`Right`,Atrás:`Back`,Izquierda:`Left`,Abajo:`Bottom`,Perspectiva:`Perspective`,"Paralela (sin deformar)":`Parallel (no distortion)`,"Separar las piezas para ver cómo se arma (solo para mirar)":`Pull the pieces apart to see how it goes together (view only)`,Despiece:`Exploded view`,"Contale a Claude qué mueble querés y pegá acá lo que te responde: Taller CAD lo arma":`Tell Claude what furniture you want and paste its answer here: Taller CAD builds it`,"Con Claude":`With Claude`,"Armar un mueble entero cargando medidas (alacena, bajo mesada, placard…)":`Build a whole piece of furniture by entering sizes (wall cabinet, base cabinet, wardrobe…)`,Plantillas:`Templates`,"Agrega un herraje al lado de lo elegido (no va a la lista de cortes, suma al presupuesto)":`Adds hardware next to the selection (not in the cut list, adds to the quote)`,Herraje:`Hardware`,"Agregar…":`Add…`,"Lista de cortes: piezas, medidas y cantidades":`Cut list: pieces, sizes and quantities`,Cortes:`Cuts`,"Cuántas placas comprar y cuánto sale":`How many sheets to buy and what it costs`,Presupuesto:`Quote`,"Planos con frente, planta y lateral acotados + lista de cortes y presupuesto, para imprimir o guardar en PDF (lo elegido, o todo)":`Drawings with dimensioned front, top and side views + cut list and quote, to print or save as PDF (the selection, or everything)`,Planos:`Drawings`,"Instalar Taller CAD como una app: ícono propio y anda sin internet":`Install Taller CAD as an app: its own icon, works offline`,Instalar:`Install`,"Ejemplos para empezar y atajos de teclado":`Examples to get started and keyboard shortcuts`,Ayuda:`Help`,"¿Te sirvió? Invitame un cafecito":`Was it useful? Buy me a coffee (cafecito)`,'Unidad para ver y escribir medidas (también podés escribir 18mm, 0,6m o 3/4" sin cambiarla)':`Unit for viewing and typing sizes (you can also type 18mm, 0.6m or 3/4" without changing it)`,Unidad:`Unit`,"Material de la herramienta Placa (L)":`Material for the Board tool (L)`,Material:`Material`,Herramientas:`Tools`,Editando:`Editing`,"· Esc o clic afuera para salir":`· Esc or click outside to leave`,"Teclas para el dedo":`Touch keys`,"Cancelar lo que estás haciendo o salir del mueble (Esc)":`Cancel what you're doing or leave the furniture (Esc)`,"Como tener Shift apretado: sumar o sacar piezas al elegir, girar al revés":`Like holding Shift: add or remove pieces when selecting, turn the other way`,Sumar:`Add`,"Como tener Ctrl apretado: Mover deja una copia":`Like holding Ctrl: Move leaves a copy`,Copiar:`Copy`,"Mover solo por el eje rojo (como la flecha →)":`Move only along the red axis (like the → key)`,Rojo:`Red`,"Mover solo por el eje verde (como la flecha ←)":`Move only along the green axis (like the ← key)`,Verde:`Green`,"Mover solo por el eje azul, para arriba y abajo (como la flecha ↑)":`Move only along the blue axis, up and down (like the ↑ key)`,Azul:`Blue`,"Pieza y lista de piezas":`Piece and piece list`,Pieza:`Piece`,"Elegí una pieza con Seleccionar (Espacio) para ver y cambiar sus medidas.":`Pick a piece with Select (Space) to see and change its sizes.`,"Como en Inventor: la primera pieza o mueble queda fija y el resto se arma desde ella. Se suelta con «Soltar».":`Like in Inventor: the first piece or furniture stays fixed and the rest is built from it. Release it with «Release».`,"Anclar sola la primera pieza":`Anchor the first piece automatically`,Nombre:`Name`,"Medidas (":`Sizes (`,Ancho:`Width`,"Prof.":`Depth`,Alto:`Height`,"Posición (":`Position (`,Color:`Color`,Mueble:`Furniture`,"Juntar lo elegido en un mueble (Ctrl+G)":`Join the selection into a piece of furniture (Ctrl+G)`,"Hacer mueble":`Make furniture`,"Dejar las piezas sueltas (Ctrl+Shift+G)":`Leave the pieces loose (Ctrl+Shift+G)`,Desarmar:`Ungroup`,"Anclar (fijar): que no se mueva, gire ni borre sin querer. Copiarlo sí se puede":`Anchor (fix): so it isn't moved, turned or deleted by accident. It can still be copied`,Anclar:`Anchor`,"Cambiar ancho, alto, estantes, puertas… y que se rearme":`Change width, height, shelves, doors… and rebuild`,"Cambiar medidas":`Change sizes`,"Veta:":`Grain:`,"La veta pasa a correr a lo ancho (o a lo largo). Importa para cortar: la pieza no se puede girar en la placa":`The grain now runs across (or lengthwise). It matters for cutting: the piece can't be turned on the sheet`,"Girar veta":`Turn grain`,Tapacanto:`Edge banding`,"Largo 1":`Long 1`,"Largo 2":`Long 2`,"Corto 1":`Short 1`,"Corto 2":`Short 2`,"4 lados":`4 sides`,Ninguno:`None`,Forma:`Shape`,"Redondear esquinas, radio":`Round the corners, radius`,"Redondea las esquinas de la cara grande (en una L, también la de adentro). Se puede deshacer":`Rounds the corners of the big face (in an L, the inner one too). Can be undone`,Redondear:`Round`,"Vuelve a ser un rectángulo del tamaño de la caja que la envuelve":`Goes back to a rectangle the size of its bounding box`,"Volver a rectángulo":`Back to rectangle`,Inclinar:`Tilt`,"Alrededor del eje":`Around the axis`,rojo:`red`,verde:`green`,azul:`blue`,grados:`degrees`,"Gira cada pieza elegida sobre su centro. 0 la pone derecha. En Cortes sigue igual: se corta derecha":`Turns each selected piece on its center. 0 puts it straight. In Cuts it stays the same: it's cut straight`,"Girar 90°":`Turn 90°`,"Alrededor del eje rojo (Shift: al revés)":`Around the red axis (Shift: the other way)`,"Alrededor del eje verde (Shift: al revés)":`Around the green axis (Shift: the other way)`,"Alrededor del eje azul (Shift: al revés)":`Around the blue axis (Shift: the other way)`,"Lista de piezas":`Piece list`,"Mostrar todo":`Show all`,Medidas:`Sizes`,"Lista de cortes":`Cut list`,"Largo = la medida mayor, ancho = la del medio, espesor = la menor. Las piezas iguales van juntas. Canto: cuántos lados largos (L) y cortos (C) llevan tapacanto.":`Length = the largest size, width = the middle one, thickness = the smallest. Equal pieces go together. Edge: how many long (L) and short (S) sides get edge banding.`,"Cant.":`Qty`,Largo:`Length`,"Esp.":`Thk.`,Canto:`Edge`,"Perforaciones (minifix y tarugos)":`Drilling (cam locks and dowels)`,"Cómo se unen las placas: suma minifix y tarugos a los herrajes y al presupuesto":`How the boards are joined: adds cam locks and dowels to the hardware and the quote`,Uniones:`Joints`,"Círculos donde van los agujeros. Con el mueble armado quedan tapados, como en la realidad: se ven con Despiece o con el ojito":`Circles where the holes go. With the furniture assembled they're hidden, like in real life: see them with Exploded view or the eye`,"Ver los agujeros en el 3D (se ven mejor con Despiece)":`Show the holes in 3D (better with Exploded view)`,"No hay placas que apoyen de canto sobre otra (los estantes van sobre soportes y no cuentan).":`No boards rest edge-on against another (shelves sit on supports and don't count).`,"Descargar CSV":`Download CSV`,"Abre el Optimizador de placas con estas piezas cargadas: cuántas placas comprar y cómo cortarlas":`Opens the Sheet Optimizer with these pieces loaded: how many sheets to buy and how to cut them`,"Mandar al optimizador":`Send to the optimizer`,Cerrar:`Close`,"Plantillas de muebles":`Furniture templates`,Armar:`Build`,Cancelar:`Cancel`,"Cargá los precios (quedan guardados en este navegador). Las placas son un estimado; para el plan de corte exacto, «Mandar al optimizador» en Cortes.":`Enter the prices (they're saved in this browser). Sheets are an estimate; for the exact cutting plan, «Send to the optimizer» in Cuts.`,"Placa (cm)":`Sheet (cm)`,"$ por placa":`$ per sheet`,Placas:`Sheets`,Subtotal:`Subtotal`,"Tapacanto $ por metro":`Edge banding $ per meter`,"Otros (herrajes, tornillos) $":`Other (hardware, screws) $`,"Mano de obra %":`Labor %`,Total:`Total`,"Copiar para mandar":`Copy to send`,"Compartir por link":`Share by link`,"El modelo viaja dentro del link y no se guarda en ningún servidor. Quien lo abra ve una copia: puede mirarla, cambiarla y sacar la lista de cortes sin tocar la tuya.":`The model travels inside the link and isn't stored on any server. Whoever opens it sees a copy: they can look at it, change it and get the cut list without touching yours.`,"Link del modelo":`Model link`,"Copiar link":`Copy link`,"Mandar…":`Send…`,"Que Claude arme el mueble":`Let Claude build the furniture`,"1. Contá qué querés. 2. Copiá el pedido y pegalo en Claude. 3. Pegá acá lo que te responda y tocá Armar. Se suma al lado de lo que ya tenés y se puede deshacer.":`1. Say what you want. 2. Copy the request and paste it into Claude. 3. Paste its answer here and tap Build. It's added next to what you already have and can be undone.`,"Ej.: alacena de 80 cm con 2 puertas y un estante, en roble. O una mesa de luz de 40 × 35 × 50 con un cajón.":`E.g.: 80 cm wall cabinet with 2 doors and a shelf, in oak. Or a 40 × 35 × 50 nightstand with a drawer.`,"Copiar pedido":`Copy request`,"Abrir Claude":`Open Claude`,"Pegá acá la respuesta de Claude (el bloque json)":`Paste Claude's answer here (the json block)`,"Bienvenido a Taller CAD":`Welcome to Taller CAD`,"Dibujá muebles de placa en 3D y sacá la lista de cortes y el presupuesto. Empezá con un ejemplo o con la hoja en blanco. Gratis, sin registrarse. Anda en computadora, tablet y celular.":`Draw board furniture in 3D and get the cut list and the quote. Start from an example or a blank page. Free, no sign-up. Works on computer, tablet and phone.`,"Empezar vacío":`Start empty`,"Rectángulo (R) y Empujar (P), como en SketchUp":`Rectangle (R) and Push (P), like in SketchUp`,Alacena:`Wall cabinet`,"60 × 70 × 30 cm, 2 puertas":`60 × 70 × 30 cm, 2 doors`,"Bajo mesada":`Base cabinet`,"80 × 82 × 55 cm, zócalo":`80 × 82 × 55 cm, plinth`,Cajonera:`Chest of drawers`,"45 × 70 × 45 cm, 3 cajones":`45 × 70 × 45 cm, 3 drawers`,Placard:`Wardrobe`,"120 × 240 × 60 cm, con división":`120 × 240 × 60 cm, with divider`,"Que lo arme Claude":`Let Claude build it`,"Contás qué mueble querés y Claude lo arma":`Say what furniture you want and Claude builds it`,"Con mis medidas…":`With my sizes…`,"Elegís el mueble y cargás ancho, alto, estantes":`Pick the furniture and enter width, height, shelves`,Atajos:`Shortcuts`,Espacio:`Space`,"Seleccionar (Shift suma, recuadro elige varias)":`Select (Shift adds, a box picks several)`,"Rectángulo · Placa con el material de arriba":`Rectangle · Board with the material above`,"Línea (formas libres) · Círculo. Adentro de una placa hacen un agujero":`Line (free shapes) · Circle. Inside a board they make a hole`,"Empujar/Tirar una cara":`Push/Pull a face`,"Mover (Ctrl copia) · Rotar 90°":`Move (Ctrl copies) · Rotate 90°`,"Números + Enter":`Numbers + Enter`,"Medida exacta mientras dibujás o movés":`Exact size while drawing or moving`,"Hacer mueble; doble clic entra, Esc sale":`Make furniture; double-click goes in, Esc comes out`,"Rueda · botón medio":`Wheel · middle button`,"Zoom · orbitar (derecho desplaza)":`Zoom · orbit (right button pans)`,"Deshacer · ver todo":`Undo · zoom to fit`,"Como app":`As an app`,"Botón Instalar (Chrome, Edge, Android) · en iPhone: Compartir → Agregar a inicio. Después anda sin internet":`Install button (Chrome, Edge, Android) · on iPhone: Share → Add to Home Screen. Then it works offline`,"Con el dedo":`With your finger`,"Tocar = clic, arrastrar = dibujar o mover · dos dedos: girar y zoom · botones Esc, Sumar y Copiar abajo":`Tap = click, drag = draw or move · two fingers: orbit and zoom · Esc, Add and Copy buttons at the bottom`,"Este cartel vuelve con el botón Ayuda. Hecho por":`This box comes back with the Help button. Made by`,"Despiece: clic en una pieza para ver su nombre y medidas. Despiece otra vez (o cualquier cambio) lo vuelve a armar.":`Exploded view: click a piece to see its name and sizes. Exploded view again (or any change) puts it back together.`,'Medidas en {}. Igual podés escribir 18mm, 1,8cm, 0,6m o 3/4" con su unidad.':`Sizes in {}. You can still type 18mm, 1.8cm, 0.6m or 3/4" with their unit.`,"Sin material":`No material`,"Con el dedo: arrastrá de una esquina a la otra (tocar solo no dibuja).":`With your finger: drag from one corner to the other (a tap alone doesn't draw).`,"Con el dedo: apoyá en una cara y arrastrá (tocar solo no hace nada).":`With your finger: press on a face and drag (a tap alone does nothing).`,"Con el dedo: apoyá en la pieza y arrastrala (tocar solo no la mueve). «Copiar» deja una copia.":`With your finger: press on the piece and drag it (a tap alone doesn't move it). «Copy» leaves a copy.`,"Eje suelto: se mueve libre.":`Axis released: it moves freely.`,"Se mueve solo por el eje {}. Tocalo de nuevo para soltarlo.":`It only moves along the {} axis. Tap it again to release it.`,"Lo primero que dibujes o armes en un modelo vacío va a quedar anclado.":`The first thing you draw or build in an empty model will be anchored.`,"Lo primero que dibujes queda suelto, como en SketchUp.":`The first thing you draw stays loose, like in SketchUp.`,"La primera pieza quedó anclada (fija), como en Inventor: armá el resto desde ella. «Soltar» en el panel la libera.":`The first piece was anchored (fixed), like in Inventor: build the rest from it. «Release» in the panel frees it.`,"{} piezas elegidas · el conjunto mide {} × {} × {} cm. Moverlas, copiarlas o girarlas las afecta a todas.":`{} pieces selected · together they measure {} × {} × {} cm. Moving, copying or turning them affects all of them.`,"Elegí una pieza con Seleccionar (Espacio) para ver y cambiar sus medidas. Shift+clic o un recuadro eligen varias.":`Pick a piece with Select (Space) to see and change its sizes. Shift+click or a box picks several.`,"Mueble: {}":`Furniture: {}`,"Pieza: {}":`Piece: {}`,"{} piezas elegidas":`{} pieces selected`,"{} piezas no tienen el espesor de su material.":`{} pieces don't have their material's thickness.`,"Ocultar (sigue contando en cortes y planos)":`Hide (still counts in cuts and drawings)`,"«{}» está oculta: tocá el ojito para verla.":`«{}» is hidden: tap the eye to see it.`,"{} piezas":`{} pieces`,"Clic: elegir el mueble · doble clic: editar sus piezas":`Click: select the furniture · double-click: edit its pieces`,"con forma":`shaped`,"{} con forma":`{} shaped`,"{} inclinadas":`{} tilted`,"Escribí los grados (por ejemplo 15, o -10 para el otro lado; 0 la pone derecha).":`Type the degrees (for example 15, or -10 for the other side; 0 puts it straight).`,"Derecha otra vez.":`Straight again.`,"Inclinada sobre su centro. En Cortes sigue igual (la placa se corta derecha y después se coloca inclinada). Para empujar sus caras, ponela en 0°.":`Tilted on its center. In Cuts it stays the same (the board is cut straight and then placed tilted). To push its faces, set it to 0°.`,"Escribí el radio de las esquinas (por ejemplo 5).":`Type the corner radius (for example 5).`,"Esquinas redondeadas (radio {}). En Cortes figuran «con forma»: se cortan de la caja y se recortan; el contorno sale en el DXF.":`Corners rounded (radius {}). In Cuts they show as «shaped»: cut from the box and trimmed; the outline goes in the DXF.`,"«{}» agregado. Movelo con Mover (M); suma al presupuesto y no va a la lista de cortes.":`«{}» added. Move it with Move (M); it adds to the quote and doesn't go in the cut list.`,": {} piezas":`: {} pieces`,"Copiado{}. Ctrl+V para pegar.":`Copied{}. Ctrl+V to paste.`,"No hay nada copiado. Elegí piezas y Ctrl+C.":`Nothing copied. Select pieces and press Ctrl+C.`,"Duplicado al lado. Ctrl+D otra vez para seguir.":`Duplicated alongside. Ctrl+D again to keep going.`,"Elegí las piezas del mueble (Shift+clic o recuadro) y después Ctrl+G.":`Select the furniture's pieces (Shift+click or a box) and then Ctrl+G.`,"Listo: «{}». Cambiale el nombre en el panel. Doble clic para editar sus piezas.":`Done: «{}». Rename it in the panel. Double-click to edit its pieces.`,"Ya hay un mueble que se llama «{}».":`There's already a piece of furniture called «{}».`,"El mueble necesita un nombre.":`The furniture needs a name.`,"Mueble desarmado: las piezas quedaron sueltas.":`Furniture ungrouped: the pieces are loose now.`,"Guardado en tu carpeta de Descargas como modelo.tcad.":`Saved to your Downloads folder as modelo.tcad.`,"No hay nada para exportar todavía.":`Nothing to export yet.`,"Guardado en Descargas como {}.{} (medidas en mm{}).":`Saved to Downloads as {}.{} (sizes in mm{}).`,"Abierto: {}":`Opened: {}`,"Ese archivo no es un modelo de Taller CAD.":`That file isn't a Taller CAD model.`,"No hay nada para compartir todavía.":`Nothing to share yet.`,"Todo el modelo ({}), link de {} letras.":`The whole model ({}), a {}-character link.`,"Es largo: algunos programas de mensajes lo cortan. Si al abrirlo no anda, mandá el archivo de Guardar.":`It's long: some messaging apps cut it. If it doesn't work when opened, send the file from Save.`,"Ese link no trae un modelo de Taller CAD que se pueda abrir. ¿Se cortó al copiarlo?":`That link doesn't contain a Taller CAD model that can be opened. Did it get cut when copied?`,"Este link trae un modelo de {}. ¿Abrirlo en lugar del tuyo ({})?nnSi querés conservar el tuyo, cancelá y tocá Guardar primero. Deshacer lo trae de vuelta solo mientras no cierres la página.":`This link has a model of {}. Open it instead of yours ({})?`,"No se abrió el modelo del link: seguís con el tuyo.":`The link's model wasn't opened: you still have yours.`,"Abierto desde el link: {}. Es tu copia: lo que cambies no le llega a quien te lo mandó.":`Opened from the link: {}. It's your copy: what you change doesn't reach whoever sent it.`,"No encontré una receta en eso. Pegá el bloque json que respondió Claude.":`I didn't find a recipe in that. Paste the json block Claude answered with.`,"Armado: {} ({}). Deshacer lo saca.":`Built: {} ({}). Undo removes it.`,"No se armó nada.":`Nothing was built.`,"(y {} avisos más)":`(and {} more warnings)`,"Ese link no trae una receta de mueble que se pueda armar. ¿Se cortó al copiarlo?":`That link doesn't contain a furniture recipe that can be built. Did it get cut when copied?`,"{} muebles":`{} pieces of furniture`,"Este link trae {} para armar. ¿Sumarlo al lado de tu modelo? (Deshacer lo saca.)":`This link has {} to build. Add it next to your model? (Undo removes it.)`,"No se armó el mueble del link: seguís con lo tuyo.":`The link's furniture wasn't built: you still have yours.`,"Modelo nuevo. Si te equivocaste, Deshacer lo trae de vuelta.":`New model. If that was a mistake, Undo brings it back.`,"Pedido copiado: pegalo en Claude y traé acá lo que te responda.":`Request copied: paste it into Claude and bring back here what it answers.`,"No se pudo copiar solo: el pedido quedó abajo marcado, copialo con Ctrl+C (y después borralo para pegar la respuesta).":`Couldn't copy automatically: the request is selected below, copy it with Ctrl+C (then delete it to paste the answer).`,"Copiado: pegalo en WhatsApp o en un mail.":`Copied: paste it in WhatsApp or an email.`,"No se pudo copiar solo: está marcado, copialo con Ctrl+C.":`Couldn't copy automatically: it's selected, copy it with Ctrl+C.`,"Hay piezas ancladas: soltalas para cambiar la veta.":`Some pieces are anchored: release them to change the grain.`,"Copiada: pegala en una planilla o en un mensaje.":`Copied: paste it in a spreadsheet or a message.`,"No se pudo copiar; usá Descargar.":`Couldn't copy; use Download.`,"Descargada como lista-de-cortes.csv (abre con OnlyOffice o Excel).":`Downloaded as lista-de-cortes.csv (opens with OnlyOffice or Excel).`,"Abierto en otra pestaña como proyecto nuevo del optimizador.":`Opened in another tab as a new optimizer project.`,"Presupuesto: {}":`Quote: {}`,"No se pudo copiar.":`Couldn't copy.`,"Suelto: ya se puede mover, girar y borrar.":`Released: it can be moved, turned and deleted now.`,"Anclado: no se mueve, no se gira ni se borra hasta que toques «Soltar». Copiarlo sí se puede.":`Anchored: it won't move, turn or be deleted until you tap «Release». It can still be copied.`,"· veta a lo ancho":`· grain across`,", {} m de tapacanto":`, {} m of edge banding`,"{}: {} piezas, {} m²{}":`{}: {} pieces, {} m²{}`,"Todavía no hay piezas con espesor. Dibujá placas (L) o empujá rectángulos (P).":`No pieces with thickness yet. Draw boards (L) or push rectangles (P).`,"Herrajes: {}":`Hardware: {}`,"Todavía no hay nada para dibujar en el plano.":`Nothing to draw on the drawing yet.`,"Planos de «{}» abiertos en otra pestaña: elegí «Guardar como PDF» al imprimir.":`Drawings of «{}» opened in another tab: choose «Save as PDF» when printing.`,"El navegador bloqueó la pestaña nueva: permití ventanas emergentes para esta página.":`The browser blocked the new tab: allow pop-ups for this page.`,"(+{} no entran)":`(+{} don't fit)`,"(materiales {})":`(materials {})`,"Todavía no hay piezas con espesor. Dibujá placas (L) o armá un mueble con Plantillas.":`No pieces with thickness yet. Draw boards (L) or build furniture with Templates.`,"Falta el precio de: {}.":`Missing price for: {}.`,"Hay piezas más grandes que la placa en: {}.":`Some pieces are bigger than the sheet in: {}.`,"Rectángulo: clic en el suelo y clic en la esquina opuesta (o escribí 60;40 y Enter). Después Empujar (P) y escribí la altura.":`Rectangle: click on the floor and click the opposite corner (or type 60;40 and Enter). Then Push (P) and type the height.`,"«{}» de ejemplo. Probá «Cambiar medidas» en el panel, Cortes y Presupuesto arriba.":`Example «{}». Try «Change sizes» in the panel, and Cuts and Quote at the top.`,"{} piezas, {} medidas distintas. {}":`{} pieces, {} different sizes. {}`,"Medidas de «{}»":`Sizes of «{}»`,"«{}» rearmado con las medidas nuevas.":`«{}» rebuilt with the new sizes.`,"Listo: «{}» con {} piezas. «Cambiar medidas» en el panel lo rearma; Cortes da la lista.":`Done: «{}» with {} pieces. «Change sizes» in the panel rebuilds it; Cuts gives the list.`,"Empezá con Rectángulo (R): clic en el suelo, clic en la esquina opuesta. Después Empujar/Tirar (P).":`Start with Rectangle (R): click on the floor, click the opposite corner. Then Push/Pull (P).`,"Listo: Taller CAD quedó instalado y anda sin internet.":`Done: Taller CAD is installed and works offline.`,"Rotar 90°":`Rotate 90°`,"Clic en una cara: la pieza gira 90° alrededor de esa cara (Shift+clic: al revés). Si está elegida con otras, giran todas juntas.":`Click a face: the piece turns 90° around that face (Shift+click: the other way). If it's selected with others, they all turn together.`,"· {} piezas":`· {} pieces`,"Girar 90° sobre el eje {}{}{}":`Turn 90° on the {} axis{}{}`,"Hacé clic en la pieza que querés borrar.":`Click the piece you want to delete.`,"Borrar «{}»{}":`Delete «{}»{}`,"Arrastrá para girar la vista. (También con el botón del medio del mouse en cualquier herramienta.)":`Drag to orbit the view. (Also with the middle mouse button in any tool.)`,"Arrastrá para mover la vista. (También con el botón derecho, o Shift + botón del medio.)":`Drag to pan the view. (Also with the right button, or Shift + middle button.)`,"Cinta métrica":`Tape measure`,"Clic en un punto y clic en otro para medir. Las esquinas imantan. Esc borra las mediciones.":`Click a point and click another to measure. Corners snap. Esc clears the measurements.`,"Ahora hacé clic en el segundo punto.":`Now click the second point.`,"Clic en una cara y mové el mouse para darle espesor; clic para terminar, o escribí la distancia y Enter.":`Click a face and move the mouse to give it thickness; click to finish, or type the distance and Enter.`,"En cara":`On face`,"{} está inclinada: cambiá sus medidas en el panel, o ponela derecha (Inclinar 0°) para empujar sus caras.":`{} is tilted: change its sizes in the panel, or set it straight (Tilt 0°) to push its faces.`,"Mové el mouse y hacé clic, o escribí la distancia y Enter. Esc cancela.":`Move the mouse and click, or type the distance and Enter. Esc cancels.`,"Esa cara no se puede empujar tanto: se cruzaría con otra parte de la forma.":`That face can't be pushed that far: it would cross another part of the shape.`,"Listo. Escribí otra distancia y Enter para corregirla, o empujá otra cara.":`Done. Type another distance and Enter to correct it, or push another face.`,"Punto medio":`Midpoint`,"En el suelo":`On the floor`,"En el plano":`On the plane`,"En eje rojo":`On red axis`,"En eje verde":`On green axis`,"En eje azul":`On blue axis`,"Esa forma no sirve: tiene que encerrar algo y no cruzarse con sí misma.":`That shape won't work: it has to enclose something and not cross itself.`,"Agujero pasante en {}. Si querías una pieza aparte, Ctrl+Z y dibujala fuera de la placa.":`Through hole in {}. If you wanted a separate piece, Ctrl+Z and draw it outside the board.`,"{} lista. Usá Empujar/Tirar (P) para darle espesor, o seguí dibujando.":`{} ready. Use Push/Pull (P) to give it thickness, or keep drawing.`,"Clic para cada punto (en el suelo o sobre una cara) y clic en el primero para cerrar, o Enter. Escribí el largo del lado y Enter para una medida exacta. Adentro de una placa hace un agujero.":`Click for each point (on the floor or on a face) and click the first one to close, or Enter. Type the side's length and Enter for an exact size. Inside a board it makes a hole.`,"Ese lado cruza otro: elegí otro punto.":`That side crosses another: pick another point.`,"Seguí, o clic en el primer punto (o Enter) para cerrar. Retroceso borra el último punto. Esc cancela.":`Keep going, or click the first point (or Enter) to close. Backspace removes the last point. Esc cancels.`,"Clic en el próximo punto, o escribí el largo y Enter. Esc cancela.":`Click the next point, or type the length and Enter. Esc cancels.`,"Cerrar la forma":`Close the shape`,"Mové el mouse hacia donde va el lado y después escribí el largo.":`Move the mouse toward where the side goes, then type the length.`,"Clic en el centro (en el suelo o sobre una cara) y clic para el radio, o escribí el radio y Enter. Adentro de una placa hace un agujero redondo.":`Click the center (on the floor or on a face) and click for the radius, or type the radius and Enter. Inside a board it makes a round hole.`,Radio:`Radius`,"Clic para el radio (o arrastrá y soltá), o escribí el radio y Enter. Esc cancela.":`Click for the radius (or drag and release), or type the radius and Enter. Esc cancels.`,"Clic en una pieza (mejor en una esquina), después clic donde va. Flechas: fijar eje · Ctrl: copiar · escribí la distancia y Enter.":`Click a piece (best on a corner), then click where it goes. Arrows: lock axis · Ctrl: copy · type the distance and Enter.`,"Mover / Copiar":`Move / Copy`,"{} (Con Ctrl o «Copiar» sí se puede hacer una copia.)":`{} (With Ctrl or «Copy» you can still make a copy.)`,"Clic donde va. Flechas: fijar eje · Ctrl: copiar · escribí la distancia y Enter · Esc cancela.":`Click where it goes. Arrows: lock axis · Ctrl: copy · type the distance and Enter · Esc cancels.`,"Listo: {} copias en fila.":`Done: {} copies in a row.`,"Mové el mouse y hacé clic donde va lo pegado (se apoya en caras y en el suelo). Esc cancela.":`Move the mouse and click where the pasted pieces go (they rest on faces and the floor). Esc cancels.`,"Eje {} (fijo)":`{} axis (locked)`,"En eje {}":`On {} axis`,"+ copia":`+ copy`,"Copiado. Escribí x3 y Enter para hacer 3 copias en fila, o una distancia para corregir.":`Copied. Type x3 and Enter for 3 copies in a row, or a distance to correct.`,"Movido. Escribí otra distancia y Enter para corregir.":`Moved. Type another distance and Enter to correct.`,"Placa lista. Escribí otras medidas y Enter para corregirla, o seguí dibujando.":`Board ready. Type other sizes and Enter to correct it, or keep drawing.`,"Listo. Usá Empujar/Tirar (P) para darle espesor, o escribí otras medidas y Enter para corregirlo.":`Done. Use Push/Pull (P) to give it thickness, or type other sizes and Enter to correct it.`,"{} Material: {} (se cambia arriba).":`{} Material: {} (changed at the top).`,"vista previa":`preview`,"Clic en la esquina opuesta (o arrastrá y soltá), o escribí ancho;largo (por ejemplo 60;40) y Enter. Esc cancela.":`Click the opposite corner (or drag and release), or type width;length (for example 60;40) and Enter. Esc cancels.`,"Clic en una esquina (en el suelo o sobre una cara). Después clic en la esquina opuesta, o escribí ancho;largo y Enter.":`Click a corner (on the floor or on a face). Then click the opposite corner, or type width;length and Enter.`,"Como Rectángulo, pero sale con el espesor del material: dos clics y la placa está lista (sobre una cara crece hacia afuera).":`Like Rectangle, but it comes out with the material's thickness: two clicks and the board is ready (on a face it grows outward).`,"Clic: elegir · Shift+clic: sumar o sacar · arrastrar: recuadro (→ enteras, ← las que toca) · doble clic en un mueble: editar sus piezas · Ctrl+G: hacer mueble.":`Click: select · Shift+click: add or remove · drag: box (→ whole ones, ← the ones it touches) · double-click a piece of furniture: edit its pieces · Ctrl+G: make furniture.`,"Las que toca":`The ones it touches`,"Las que quedan adentro":`The ones inside`,"«{}» está anclado: soltalo con «Soltar» en el panel.":`«{}» is anchored: release it with «Release» in the panel.`,"«{}» está anclada: soltala con «Soltar» en el panel.":`«{}» is anchored: release it with «Release» in the panel.`,"{} piezas están ancladas: soltalas con «Soltar» en el panel.":`{} pieces are anchored: release them with «Release» in the panel.`,"(con forma)":`(shaped)`,"Bisagra cazoleta 35 mm":`Concealed hinge 35 mm`,"Corredera telescópica":`Telescopic drawer slide`,"Pata regulable":`Adjustable leg`,"Soporte de estante":`Shelf support`,"Escuadra para colgar":`Hanging bracket`,"Melamina blanca 18 mm":`White melamine 18 mm`,"Melamina blanca 15 mm":`White melamine 15 mm`,"Melamina roble 18 mm":`Oak melamine 18 mm`,"Melamina gris 18 mm":`Grey melamine 18 mm`,"Fondo 5,5 mm":`Back panel 5.5 mm`,"Fibrofácil 3 mm":`MDF 3 mm`,"Terciado 18 mm":`Plywood 18 mm`,"Pino cepillado 2 cm":`Planed pine 2 cm`,"Mide {} de espesor, pero {} tiene {}.":`It's {} thick, but {} is {}.`,"Planta (desde arriba)":`Top view (from above)`,"Lateral (desde la izquierda)":`Side view (from the left)`,"{}: {} placa{} × {}":`{}: {} sheet{} × {}`,"Tapacanto: {} m":`Edge banding: {} m`,"Otros (tornillos, pegamento…)":`Other (screws, glue…)`,"Mano de obra":`Labor`,"Con el fondo incluido, sin puertas.":`Including the back, without doors.`,"0 = sin zócalo.":`0 = no plinth.`,"Mueble colgante con techo, piso, fondo, estantes y puertas superpuestas.":`Hanging cabinet with top, bottom, back, shelves and overlay doors.`,"Laterales al piso, zócalo, dos travesaños arriba (va la mesada encima), estante y puertas.":`Sides to the floor, plinth, two rails on top (the countertop goes above), shelf and doors.`,"Sin la mesada.":`Without the countertop.`,"Cuerpo alto con zócalo, divisiones verticales, estantes en cada espacio y puertas.":`Tall body with plinth, vertical dividers, shelves in each space and doors.`,"Tabiques verticales adentro.":`Vertical dividers inside.`,"En cada espacio.":`In each space.`,"Cuerpo con cajones sobre correderas de 12,5 mm: frente, laterales, contrafrentes y piso de cada cajón.":`Body with drawers on 12.5 mm slides: front, sides, back and bottom of each drawer.`,"Abierta, con techo, piso, estantes y fondo (opcional).":`Open, with top, bottom, shelves and back (optional).`,"Con fondo":`With back`,"Elegí un material.":`Pick a material.`,"Falta {}.":`{} is missing.`,"{}: tiene que ser un número entero.":`{}: must be a whole number.`,"{}: como mínimo {}.":`{}: at least {}.`,"{}: como máximo {}.":`{}: at most {}.`,"Con esas medidas no entran las piezas. Probá con menos estantes, cajones o divisiones, o un mueble más grande.":`With those sizes the pieces don't fit. Try fewer shelves, drawers or dividers, or a bigger piece of furniture.`,"Quedan huecos de {} cm. Probá con menos estantes, cajones o divisiones, o un mueble más grande.":`Gaps of {} cm are left. Try fewer shelves, drawers or dividers, or a bigger piece of furniture.`,"Frente de cajón":`Drawer front`,"Lateral de cajón":`Drawer side`,"Contrafrente de cajón":`Drawer back`,"Piso de cajón":`Drawer bottom`,"{}: {} placa{} × {} = {}":`{}: {} sheet{} × {} = {}`,"Tapacanto: {} m = {}":`Edge banding: {} m = {}`,"Otros (herrajes, tornillos): {}":`Other (hardware, screws): {}`,"Materiales: {}":`Materials: {}`,"Mano de obra: {}":`Labor: {}`,"Mueble {} de la receta":`Furniture {} from the recipe`,"{}: no hay plantilla «{}».":`{}: there's no template «{}».`,"Pieza {}":`Piece {}`,"{}, {}: medidas o posición que no se entienden.":`{}, {}: sizes or position that can't be understood.`,"{}, {}: no hay material «{}», quedó sin material.":`{}, {}: there's no material «{}», it was left without material.`,"{}: no trae piezas que se puedan armar.":`{}: has no pieces that can be built.`,"{}: la receta pasa de {} piezas, se cortó ahí.":`{}: the recipe goes over {} pieces, it was cut there.`,"{}: la posición no se entiende, va en fila.":`{}: the position can't be understood, it goes in the row.`,"{}, {}: el contorno, el eje o la posición no se entienden.":`{}, {}: the outline, axis or position can't be understood.`,"{}, {}: el contorno no tiene superficie.":`{}, {}: the outline has no area.`,"Milímetros (mm)":`Millimeters (mm)`,"Centímetros (cm)":`Centimeters (cm)`,"Metros (m)":`Meters (m)`,"Pulgadas (″)":`Inches (″)`,"Minifix y tarugos":`Cam locks and dowels`,"Solo tarugos":`Dowels only`,"No calcular":`Don't calculate`,"Minifix 15 mm (con perno)":`Cam lock 15 mm (with bolt)`,"Tarugo 8 × 30 mm":`Dowel 8 × 30 mm`,"desde la izquierda":`from the left`,"desde el frente":`from the front`,"desde abajo":`from below`,"minifix a {}":`cam lock at {}`,"Minifix 15: Ø15 × 12,5 mm en la cara de la placa que entra de canto, a 34 mm del canto; Ø8 × 34 mm en su canto; Ø5 × 11 mm en la otra placa. Tarugo 8 × 30: Ø8 × 12 mm en la cara y Ø8 × 20 mm en el canto.":`Cam lock 15: Ø15 × 12.5 mm on the face of the board that goes in edge-on, 34 mm from the edge; Ø8 × 34 mm on its edge; Ø5 × 11 mm on the other board. Dowel 8 × 30: Ø8 × 12 mm on the face and Ø8 × 20 mm on the edge.`,"Girar hacia arriba (ver más desde abajo)":`Orbit up (see more from below)`,"Girar hacia abajo (ver más desde arriba)":`Orbit down (see more from above)`,"Girar a la izquierda":`Orbit left`,"Girar a la derecha":`Orbit right`,"Clic en una cara, arista o esquina · arrastrá para girar":`Click a face, edge or corner · drag to orbit`,"Vista isométrica":`Isometric view`,"Si querés conservar el tuyo, cancelá y tocá Guardar primero. Deshacer lo trae de vuelta solo mientras no cierres la página.":`If you want to keep yours, cancel and tap Save first. Undo brings it back only while you don't close the page.`,"un mueble":`one piece of furniture`,"{} ({})":`{} ({})`,Seleccionar:`Select`,Rectángulo:`Rectangle`,Placa:`Board`,Línea:`Line`,Círculo:`Circle`,"Empujar/Tirar":`Push/Pull`,Mover:`Move`,Borrar:`Delete`,Orbitar:`Orbit`,Desplazar:`Pan`,Dimensiones:`Dimensions`,Distancia:`Distance`,Longitud:`Length`,Ángulo:`Angle`,Origen:`Origin`,Extremo:`Endpoint`,Alineado:`Aligned`,Soltar:`Release`,Mostrar:`Show`,Ocultar:`Hide`,Pegar:`Paste`,Rearmar:`Rebuild`,Materiales:`Materials`,Profundidad:`Depth`,Estantes:`Shelves`,Puertas:`Doors`,Zócalo:`Plinth`,Divisiones:`Dividers`,Cajones:`Drawers`,"1 = sí, 0 = no.":`1 = yes, 0 = no.`,Estantería:`Bookcase`,Lateral:`Side`,Techo:`Top`,Piso:`Bottom`,Estante:`Shelf`,Fondo:`Back`,Puerta:`Door`,División:`Divider`,Travesaño:`Rail`,Manija:`Handle`,mezclada:`mixed`,derecha:`straight`,rectángulo:`rectangle`,"a lo {}":`{}wise`,ancho:`across`,largo:`length`,"{}° en {}":`{}° on {}`,"el par":`per pair`,"c/u":`each`,par:`pair`,pares:`pairs`,pulgadas:`inches`,milímetros:`millimeters`,centímetros:`centimeters`,metros:`meters`,", solo lo elegido":`, selection only`,"1 pieza":`1 piece`,"{} × {}{} · $ {}":`{} × {}{} · $ {}`,ARRIBA:`TOP`,ABAJO:`BOTTOM`,FRENTE:`FRONT`,ATRÁS:`BACK`,DERECHA:`RIGHT`,IZQUIERDA:`LEFT`,Planta:`Top view`,"Largo ({})":`Length ({})`,"Ancho ({})":`Width ({})`,"Esp. ({})":`Thk. ({})`,"No hay piezas con espesor.":`No pieces with thickness.`,"No hay piezas para dibujar.":`No pieces to draw.`,Herrajes:`Hardware`,Perforaciones:`Drilling`,TOTAL:`TOTAL`,"Sin precio cargado (no suman): {}.":`No price entered (not added): {}.`,"Medidas en {} · Sistema europeo (ISO E) · Hecho con Taller CAD":`Sizes in {} · European system (ISO E) · Made with Taller CAD`,"Escala 1:{}":`Scale 1:{}`,"Fecha {} · Hoja 1":`Date {} · Sheet 1`,"Planos de {}":`Drawings of {}`,"Imprimir o guardar en PDF":`Print or save as PDF`,Idioma:`Language`,"Desde arriba":`From above`,"Imprimir o guardar como PDF":`Print or save as PDF`,"En la ventana de imprimir elegí «Guardar como PDF», hoja A4 horizontal.":`In the print window choose «Save as PDF», A4 landscape.`,"{} · Hoja 2":`{} · Sheet 2`,"{}: planos":`{}: drawings`,"Idioma de la página":`Page language`,"Este link trae un modelo de {}. ¿Abrirlo en lugar del tuyo ({})?":`This link has a model with {}. Open it instead of yours ({})?`},se={"Modelo nuevo (se puede deshacer)":`Modelo novo (dá para desfazer)`,Nuevo:`Novo`,"Abrir un archivo .tcad":`Abrir um arquivo .tcad`,Abrir:`Abrir`,"Guardar en un archivo (Ctrl+S)":`Salvar em um arquivo (Ctrl+S)`,Guardar:`Salvar`,"Exportar para otros programas (lo elegido, o todo)":`Exportar para outros programas (a seleção, ou tudo)`,"Exportar ▾":`Exportar ▾`,"Para imprimir en 3D o abrir en cualquier programa 3D":`Para impressão 3D ou abrir em qualquer programa 3D`,"STL (impresión 3D)":`STL (impressão 3D)`,"Cada pieza con su nombre, para Blender, SketchUp o FreeCAD":`Cada peça com seu nome, para Blender, SketchUp ou FreeCAD`,"OBJ (Blender, SketchUp)":`OBJ (Blender, SketchUp)`,"Cada pieza acostada y en fila, una capa por material":`Cada peça deitada e em fila, uma camada por material`,"DXF (CNC, piezas planas)":`DXF (CNC, peças planas)`,"Link con el modelo adentro, para mandar por WhatsApp o mail":`Link com o modelo dentro, para mandar por WhatsApp ou e-mail`,Compartir:`Compartilhar`,"Deshacer (Ctrl+Z)":`Desfazer (Ctrl+Z)`,Deshacer:`Desfazer`,"Rehacer (Ctrl+Y)":`Refazer (Ctrl+Y)`,Rehacer:`Refazer`,"Ver todo (Shift+Z)":`Ver tudo (Shift+Z)`,"Ver todo":`Ver tudo`,"Vistas y proyección":`Vistas e projeção`,"Cámara ▾":`Câmera ▾`,Isométrica:`Isométrica`,Arriba:`Cima`,Frente:`Frente`,Derecha:`Direita`,Atrás:`Trás`,Izquierda:`Esquerda`,Abajo:`Baixo`,Perspectiva:`Perspectiva`,"Paralela (sin deformar)":`Paralela (sem deformar)`,"Separar las piezas para ver cómo se arma (solo para mirar)":`Separar as peças para ver como se monta (só para olhar)`,Despiece:`Vista explodida`,"Contale a Claude qué mueble querés y pegá acá lo que te responde: Taller CAD lo arma":`Conte ao Claude que móvel você quer e cole aqui a resposta: o Taller CAD monta`,"Con Claude":`Com o Claude`,"Armar un mueble entero cargando medidas (alacena, bajo mesada, placard…)":`Montar um móvel inteiro informando medidas (armário aéreo, gabinete, guarda-roupa…)`,Plantillas:`Modelos`,"Agrega un herraje al lado de lo elegido (no va a la lista de cortes, suma al presupuesto)":`Adiciona uma ferragem ao lado da seleção (não entra na lista de cortes, soma no orçamento)`,Herraje:`Ferragem`,"Agregar…":`Adicionar…`,"Lista de cortes: piezas, medidas y cantidades":`Lista de cortes: peças, medidas e quantidades`,Cortes:`Cortes`,"Cuántas placas comprar y cuánto sale":`Quantas chapas comprar e quanto custa`,Presupuesto:`Orçamento`,"Planos con frente, planta y lateral acotados + lista de cortes y presupuesto, para imprimir o guardar en PDF (lo elegido, o todo)":`Desenhos com frente, planta e lateral cotados + lista de cortes e orçamento, para imprimir ou salvar em PDF (a seleção, ou tudo)`,Planos:`Desenhos`,"Instalar Taller CAD como una app: ícono propio y anda sin internet":`Instalar o Taller CAD como app: ícone próprio e funciona sem internet`,Instalar:`Instalar`,"Ejemplos para empezar y atajos de teclado":`Exemplos para começar e atalhos de teclado`,Ayuda:`Ajuda`,"¿Te sirvió? Invitame un cafecito":`Foi útil? Me pague um cafezinho (cafecito)`,'Unidad para ver y escribir medidas (también podés escribir 18mm, 0,6m o 3/4" sin cambiarla)':`Unidade para ver e digitar medidas (também dá para digitar 18mm, 0,6m ou 3/4" sem mudar)`,Unidad:`Unidade`,"Material de la herramienta Placa (L)":`Material da ferramenta Chapa (L)`,Material:`Material`,Herramientas:`Ferramentas`,Editando:`Editando`,"· Esc o clic afuera para salir":`· Esc ou clique fora para sair`,"Teclas para el dedo":`Teclas para o dedo`,"Cancelar lo que estás haciendo o salir del mueble (Esc)":`Cancelar o que está fazendo ou sair do móvel (Esc)`,"Como tener Shift apretado: sumar o sacar piezas al elegir, girar al revés":`Como segurar Shift: somar ou tirar peças ao selecionar, girar ao contrário`,Sumar:`Somar`,"Como tener Ctrl apretado: Mover deja una copia":`Como segurar Ctrl: Mover deixa uma cópia`,Copiar:`Copiar`,"Mover solo por el eje rojo (como la flecha →)":`Mover só pelo eixo vermelho (como a seta →)`,Rojo:`Vermelho`,"Mover solo por el eje verde (como la flecha ←)":`Mover só pelo eixo verde (como a seta ←)`,Verde:`Verde`,"Mover solo por el eje azul, para arriba y abajo (como la flecha ↑)":`Mover só pelo eixo azul, para cima e para baixo (como a seta ↑)`,Azul:`Azul`,"Pieza y lista de piezas":`Peça e lista de peças`,Pieza:`Peça`,"Elegí una pieza con Seleccionar (Espacio) para ver y cambiar sus medidas.":`Escolha uma peça com Selecionar (Espaço) para ver e mudar suas medidas.`,"Como en Inventor: la primera pieza o mueble queda fija y el resto se arma desde ella. Se suelta con «Soltar».":`Como no Inventor: a primeira peça ou móvel fica fixa e o resto se monta a partir dela. Solta-se com «Soltar».`,"Anclar sola la primera pieza":`Ancorar sozinha a primeira peça`,Nombre:`Nome`,"Medidas (":`Medidas (`,Ancho:`Largura`,"Prof.":`Prof.`,Alto:`Altura`,"Posición (":`Posição (`,Color:`Cor`,Mueble:`Móvel`,"Juntar lo elegido en un mueble (Ctrl+G)":`Juntar a seleção em um móvel (Ctrl+G)`,"Hacer mueble":`Fazer móvel`,"Dejar las piezas sueltas (Ctrl+Shift+G)":`Deixar as peças soltas (Ctrl+Shift+G)`,Desarmar:`Desmontar`,"Anclar (fijar): que no se mueva, gire ni borre sin querer. Copiarlo sí se puede":`Ancorar (fixar): para não mover, girar nem apagar sem querer. Copiar ainda dá`,Anclar:`Ancorar`,"Cambiar ancho, alto, estantes, puertas… y que se rearme":`Mudar largura, altura, prateleiras, portas… e remontar`,"Cambiar medidas":`Mudar medidas`,"Veta:":`Veio:`,"La veta pasa a correr a lo ancho (o a lo largo). Importa para cortar: la pieza no se puede girar en la placa":`O veio passa a correr na largura (ou no comprimento). Importa para cortar: a peça não pode girar na chapa`,"Girar veta":`Girar veio`,Tapacanto:`Fita de borda`,"Largo 1":`Longo 1`,"Largo 2":`Longo 2`,"Corto 1":`Curto 1`,"Corto 2":`Curto 2`,"4 lados":`4 lados`,Ninguno:`Nenhum`,Forma:`Forma`,"Redondear esquinas, radio":`Arredondar cantos, raio`,"Redondea las esquinas de la cara grande (en una L, también la de adentro). Se puede deshacer":`Arredonda os cantos da face grande (em um L, também o de dentro). Dá para desfazer`,Redondear:`Arredondar`,"Vuelve a ser un rectángulo del tamaño de la caja que la envuelve":`Volta a ser um retângulo do tamanho da caixa que a envolve`,"Volver a rectángulo":`Voltar a retângulo`,Inclinar:`Inclinar`,"Alrededor del eje":`Em torno do eixo`,rojo:`vermelho`,verde:`verde`,azul:`azul`,grados:`graus`,"Gira cada pieza elegida sobre su centro. 0 la pone derecha. En Cortes sigue igual: se corta derecha":`Gira cada peça escolhida sobre o seu centro. 0 a deixa reta. Em Cortes continua igual: é cortada reta`,"Girar 90°":`Girar 90°`,"Alrededor del eje rojo (Shift: al revés)":`Em torno do eixo vermelho (Shift: ao contrário)`,"Alrededor del eje verde (Shift: al revés)":`Em torno do eixo verde (Shift: ao contrário)`,"Alrededor del eje azul (Shift: al revés)":`Em torno do eixo azul (Shift: ao contrário)`,"Lista de piezas":`Lista de peças`,"Mostrar todo":`Mostrar tudo`,Medidas:`Medidas`,"Lista de cortes":`Lista de cortes`,"Largo = la medida mayor, ancho = la del medio, espesor = la menor. Las piezas iguales van juntas. Canto: cuántos lados largos (L) y cortos (C) llevan tapacanto.":`Comprimento = a maior medida, largura = a do meio, espessura = a menor. Peças iguais vão juntas. Fita: quantos lados longos (L) e curtos (C) levam fita de borda.`,"Cant.":`Qtd.`,Largo:`Comprimento`,"Esp.":`Esp.`,Canto:`Fita`,"Perforaciones (minifix y tarugos)":`Furação (minifix e cavilhas)`,"Cómo se unen las placas: suma minifix y tarugos a los herrajes y al presupuesto":`Como as chapas se unem: soma minifix e cavilhas às ferragens e ao orçamento`,Uniones:`Uniões`,"Círculos donde van los agujeros. Con el mueble armado quedan tapados, como en la realidad: se ven con Despiece o con el ojito":`Círculos onde vão os furos. Com o móvel montado ficam tampados, como na realidade: veja com Vista explodida ou com o olhinho`,"Ver los agujeros en el 3D (se ven mejor con Despiece)":`Ver os furos no 3D (melhor com Vista explodida)`,"No hay placas que apoyen de canto sobre otra (los estantes van sobre soportes y no cuentan).":`Não há chapas apoiadas de topo sobre outra (as prateleiras vão sobre suportes e não contam).`,"Descargar CSV":`Baixar CSV`,"Abre el Optimizador de placas con estas piezas cargadas: cuántas placas comprar y cómo cortarlas":`Abre o Otimizador de chapas com estas peças carregadas: quantas chapas comprar e como cortá-las`,"Mandar al optimizador":`Mandar para o otimizador`,Cerrar:`Fechar`,"Plantillas de muebles":`Modelos de móveis`,Armar:`Montar`,Cancelar:`Cancelar`,"Cargá los precios (quedan guardados en este navegador). Las placas son un estimado; para el plan de corte exacto, «Mandar al optimizador» en Cortes.":`Informe os preços (ficam salvos neste navegador). As chapas são uma estimativa; para o plano de corte exato, «Mandar para o otimizador» em Cortes.`,"Placa (cm)":`Chapa (cm)`,"$ por placa":`$ por chapa`,Placas:`Chapas`,Subtotal:`Subtotal`,"Tapacanto $ por metro":`Fita de borda $ por metro`,"Otros (herrajes, tornillos) $":`Outros (ferragens, parafusos) $`,"Mano de obra %":`Mão de obra %`,Total:`Total`,"Copiar para mandar":`Copiar para mandar`,"Compartir por link":`Compartilhar por link`,"El modelo viaja dentro del link y no se guarda en ningún servidor. Quien lo abra ve una copia: puede mirarla, cambiarla y sacar la lista de cortes sin tocar la tuya.":`O modelo viaja dentro do link e não fica salvo em nenhum servidor. Quem abrir vê uma cópia: pode olhar, mudar e tirar a lista de cortes sem mexer na sua.`,"Link del modelo":`Link do modelo`,"Copiar link":`Copiar link`,"Mandar…":`Mandar…`,"Que Claude arme el mueble":`Que o Claude monte o móvel`,"1. Contá qué querés. 2. Copiá el pedido y pegalo en Claude. 3. Pegá acá lo que te responda y tocá Armar. Se suma al lado de lo que ya tenés y se puede deshacer.":`1. Conte o que você quer. 2. Copie o pedido e cole no Claude. 3. Cole aqui a resposta e toque em Montar. Entra ao lado do que você já tem e dá para desfazer.`,"Ej.: alacena de 80 cm con 2 puertas y un estante, en roble. O una mesa de luz de 40 × 35 × 50 con un cajón.":`Ex.: armário aéreo de 80 cm com 2 portas e uma prateleira, em carvalho. Ou um criado-mudo de 40 × 35 × 50 com uma gaveta.`,"Copiar pedido":`Copiar pedido`,"Abrir Claude":`Abrir o Claude`,"Pegá acá la respuesta de Claude (el bloque json)":`Cole aqui a resposta do Claude (o bloco json)`,"Bienvenido a Taller CAD":`Bem-vindo ao Taller CAD`,"Dibujá muebles de placa en 3D y sacá la lista de cortes y el presupuesto. Empezá con un ejemplo o con la hoja en blanco. Gratis, sin registrarse. Anda en computadora, tablet y celular.":`Desenhe móveis de chapa em 3D e tire a lista de cortes e o orçamento. Comece com um exemplo ou com a folha em branco. Grátis, sem cadastro. Funciona no computador, tablet e celular.`,"Empezar vacío":`Começar vazio`,"Rectángulo (R) y Empujar (P), como en SketchUp":`Retângulo (R) e Empurrar (P), como no SketchUp`,Alacena:`Armário aéreo`,"60 × 70 × 30 cm, 2 puertas":`60 × 70 × 30 cm, 2 portas`,"Bajo mesada":`Gabinete de pia`,"80 × 82 × 55 cm, zócalo":`80 × 82 × 55 cm, rodapé`,Cajonera:`Gaveteiro`,"45 × 70 × 45 cm, 3 cajones":`45 × 70 × 45 cm, 3 gavetas`,Placard:`Guarda-roupa`,"120 × 240 × 60 cm, con división":`120 × 240 × 60 cm, com divisória`,"Que lo arme Claude":`Que o Claude monte`,"Contás qué mueble querés y Claude lo arma":`Conte que móvel você quer e o Claude monta`,"Con mis medidas…":`Com minhas medidas…`,"Elegís el mueble y cargás ancho, alto, estantes":`Escolha o móvel e informe largura, altura, prateleiras`,Atajos:`Atalhos`,Espacio:`Espaço`,"Seleccionar (Shift suma, recuadro elige varias)":`Selecionar (Shift soma, um retângulo escolhe várias)`,"Rectángulo · Placa con el material de arriba":`Retângulo · Chapa com o material de cima`,"Línea (formas libres) · Círculo. Adentro de una placa hacen un agujero":`Linha (formas livres) · Círculo. Dentro de uma chapa fazem um furo`,"Empujar/Tirar una cara":`Empurrar/Puxar uma face`,"Mover (Ctrl copia) · Rotar 90°":`Mover (Ctrl copia) · Girar 90°`,"Números + Enter":`Números + Enter`,"Medida exacta mientras dibujás o movés":`Medida exata enquanto desenha ou move`,"Hacer mueble; doble clic entra, Esc sale":`Fazer móvel; clique duplo entra, Esc sai`,"Rueda · botón medio":`Roda · botão do meio`,"Zoom · orbitar (derecho desplaza)":`Zoom · orbitar (direito desloca)`,"Deshacer · ver todo":`Desfazer · ver tudo`,"Como app":`Como app`,"Botón Instalar (Chrome, Edge, Android) · en iPhone: Compartir → Agregar a inicio. Después anda sin internet":`Botão Instalar (Chrome, Edge, Android) · no iPhone: Compartilhar → Adicionar à Tela de Início. Depois funciona sem internet`,"Con el dedo":`Com o dedo`,"Tocar = clic, arrastrar = dibujar o mover · dos dedos: girar y zoom · botones Esc, Sumar y Copiar abajo":`Tocar = clique, arrastar = desenhar ou mover · dois dedos: girar e zoom · botões Esc, Somar e Copiar embaixo`,"Este cartel vuelve con el botón Ayuda. Hecho por":`Este quadro volta com o botão Ajuda. Feito por`,"Despiece: clic en una pieza para ver su nombre y medidas. Despiece otra vez (o cualquier cambio) lo vuelve a armar.":`Vista explodida: clique em uma peça para ver seu nome e medidas. Vista explodida de novo (ou qualquer mudança) monta outra vez.`,'Medidas en {}. Igual podés escribir 18mm, 1,8cm, 0,6m o 3/4" con su unidad.':`Medidas em {}. Mesmo assim dá para digitar 18mm, 1,8cm, 0,6m ou 3/4" com a unidade.`,"Sin material":`Sem material`,"Con el dedo: arrastrá de una esquina a la otra (tocar solo no dibuja).":`Com o dedo: arraste de um canto ao outro (só tocar não desenha).`,"Con el dedo: apoyá en una cara y arrastrá (tocar solo no hace nada).":`Com o dedo: apoie em uma face e arraste (só tocar não faz nada).`,"Con el dedo: apoyá en la pieza y arrastrala (tocar solo no la mueve). «Copiar» deja una copia.":`Com o dedo: apoie na peça e arraste (só tocar não a move). «Copiar» deixa uma cópia.`,"Eje suelto: se mueve libre.":`Eixo solto: move livre.`,"Se mueve solo por el eje {}. Tocalo de nuevo para soltarlo.":`Só se move pelo eixo {}. Toque de novo para soltar.`,"Lo primero que dibujes o armes en un modelo vacío va a quedar anclado.":`A primeira coisa que você desenhar ou montar em um modelo vazio vai ficar ancorada.`,"Lo primero que dibujes queda suelto, como en SketchUp.":`A primeira coisa que você desenhar fica solta, como no SketchUp.`,"La primera pieza quedó anclada (fija), como en Inventor: armá el resto desde ella. «Soltar» en el panel la libera.":`A primeira peça ficou ancorada (fixa), como no Inventor: monte o resto a partir dela. «Soltar» no painel a libera.`,"{} piezas elegidas · el conjunto mide {} × {} × {} cm. Moverlas, copiarlas o girarlas las afecta a todas.":`{} peças escolhidas · o conjunto mede {} × {} × {} cm. Mover, copiar ou girar afeta todas.`,"Elegí una pieza con Seleccionar (Espacio) para ver y cambiar sus medidas. Shift+clic o un recuadro eligen varias.":`Escolha uma peça com Selecionar (Espaço) para ver e mudar suas medidas. Shift+clique ou um retângulo escolhem várias.`,"Mueble: {}":`Móvel: {}`,"Pieza: {}":`Peça: {}`,"{} piezas elegidas":`{} peças escolhidas`,"{} piezas no tienen el espesor de su material.":`{} peças não têm a espessura do seu material.`,"Ocultar (sigue contando en cortes y planos)":`Ocultar (continua contando em cortes e desenhos)`,"«{}» está oculta: tocá el ojito para verla.":`«{}» está oculta: toque no olhinho para ver.`,"{} piezas":`{} peças`,"Clic: elegir el mueble · doble clic: editar sus piezas":`Clique: escolher o móvel · clique duplo: editar suas peças`,"con forma":`com forma`,"{} con forma":`{} com forma`,"{} inclinadas":`{} inclinadas`,"Escribí los grados (por ejemplo 15, o -10 para el otro lado; 0 la pone derecha).":`Digite os graus (por exemplo 15, ou -10 para o outro lado; 0 a deixa reta).`,"Derecha otra vez.":`Reta de novo.`,"Inclinada sobre su centro. En Cortes sigue igual (la placa se corta derecha y después se coloca inclinada). Para empujar sus caras, ponela en 0°.":`Inclinada sobre o centro. Em Cortes continua igual (a chapa é cortada reta e depois colocada inclinada). Para empurrar suas faces, deixe em 0°.`,"Escribí el radio de las esquinas (por ejemplo 5).":`Digite o raio dos cantos (por exemplo 5).`,"Esquinas redondeadas (radio {}). En Cortes figuran «con forma»: se cortan de la caja y se recortan; el contorno sale en el DXF.":`Cantos arredondados (raio {}). Em Cortes aparecem «com forma»: são cortadas da caixa e recortadas; o contorno sai no DXF.`,"«{}» agregado. Movelo con Mover (M); suma al presupuesto y no va a la lista de cortes.":`«{}» adicionado. Mova com Mover (M); soma no orçamento e não entra na lista de cortes.`,": {} piezas":`: {} peças`,"Copiado{}. Ctrl+V para pegar.":`Copiado{}. Ctrl+V para colar.`,"No hay nada copiado. Elegí piezas y Ctrl+C.":`Não há nada copiado. Escolha peças e Ctrl+C.`,"Duplicado al lado. Ctrl+D otra vez para seguir.":`Duplicado ao lado. Ctrl+D de novo para continuar.`,"Elegí las piezas del mueble (Shift+clic o recuadro) y después Ctrl+G.":`Escolha as peças do móvel (Shift+clique ou retângulo) e depois Ctrl+G.`,"Listo: «{}». Cambiale el nombre en el panel. Doble clic para editar sus piezas.":`Pronto: «{}». Mude o nome no painel. Clique duplo para editar suas peças.`,"Ya hay un mueble que se llama «{}».":`Já existe um móvel chamado «{}».`,"El mueble necesita un nombre.":`O móvel precisa de um nome.`,"Mueble desarmado: las piezas quedaron sueltas.":`Móvel desmontado: as peças ficaram soltas.`,"Guardado en tu carpeta de Descargas como modelo.tcad.":`Salvo na sua pasta de Downloads como modelo.tcad.`,"No hay nada para exportar todavía.":`Ainda não há nada para exportar.`,"Guardado en Descargas como {}.{} (medidas en mm{}).":`Salvo em Downloads como {}.{} (medidas em mm{}).`,"Abierto: {}":`Aberto: {}`,"Ese archivo no es un modelo de Taller CAD.":`Esse arquivo não é um modelo do Taller CAD.`,"No hay nada para compartir todavía.":`Ainda não há nada para compartilhar.`,"Todo el modelo ({}), link de {} letras.":`O modelo inteiro ({}), link de {} caracteres.`,"Es largo: algunos programas de mensajes lo cortan. Si al abrirlo no anda, mandá el archivo de Guardar.":`É longo: alguns aplicativos de mensagem cortam. Se não abrir, mande o arquivo de Salvar.`,"Ese link no trae un modelo de Taller CAD que se pueda abrir. ¿Se cortó al copiarlo?":`Esse link não traz um modelo do Taller CAD que dê para abrir. Foi cortado ao copiar?`,"Este link trae un modelo de {}. ¿Abrirlo en lugar del tuyo ({})?nnSi querés conservar el tuyo, cancelá y tocá Guardar primero. Deshacer lo trae de vuelta solo mientras no cierres la página.":`Este link traz um modelo de {}. Abrir no lugar do seu ({})?`,"No se abrió el modelo del link: seguís con el tuyo.":`O modelo do link não foi aberto: você continua com o seu.`,"Abierto desde el link: {}. Es tu copia: lo que cambies no le llega a quien te lo mandó.":`Aberto pelo link: {}. É a sua cópia: o que você mudar não chega a quem mandou.`,"No encontré una receta en eso. Pegá el bloque json que respondió Claude.":`Não encontrei uma receita aí. Cole o bloco json que o Claude respondeu.`,"Armado: {} ({}). Deshacer lo saca.":`Montado: {} ({}). Desfazer tira.`,"No se armó nada.":`Nada foi montado.`,"(y {} avisos más)":`(e mais {} avisos)`,"Ese link no trae una receta de mueble que se pueda armar. ¿Se cortó al copiarlo?":`Esse link não traz uma receita de móvel que dê para montar. Foi cortado ao copiar?`,"{} muebles":`{} móveis`,"Este link trae {} para armar. ¿Sumarlo al lado de tu modelo? (Deshacer lo saca.)":`Este link traz {} para montar. Somar ao lado do seu modelo? (Desfazer tira.)`,"No se armó el mueble del link: seguís con lo tuyo.":`O móvel do link não foi montado: você continua com o seu.`,"Modelo nuevo. Si te equivocaste, Deshacer lo trae de vuelta.":`Modelo novo. Se foi engano, Desfazer traz de volta.`,"Pedido copiado: pegalo en Claude y traé acá lo que te responda.":`Pedido copiado: cole no Claude e traga aqui o que ele responder.`,"No se pudo copiar solo: el pedido quedó abajo marcado, copialo con Ctrl+C (y después borralo para pegar la respuesta).":`Não deu para copiar sozinho: o pedido ficou marcado embaixo, copie com Ctrl+C (e depois apague para colar a resposta).`,"Copiado: pegalo en WhatsApp o en un mail.":`Copiado: cole no WhatsApp ou em um e-mail.`,"No se pudo copiar solo: está marcado, copialo con Ctrl+C.":`Não deu para copiar sozinho: está marcado, copie com Ctrl+C.`,"Hay piezas ancladas: soltalas para cambiar la veta.":`Há peças ancoradas: solte para mudar o veio.`,"Copiada: pegala en una planilla o en un mensaje.":`Copiada: cole em uma planilha ou em uma mensagem.`,"No se pudo copiar; usá Descargar.":`Não deu para copiar; use Baixar.`,"Descargada como lista-de-cortes.csv (abre con OnlyOffice o Excel).":`Baixada como lista-de-cortes.csv (abre com OnlyOffice ou Excel).`,"Abierto en otra pestaña como proyecto nuevo del optimizador.":`Aberto em outra aba como projeto novo do otimizador.`,"Presupuesto: {}":`Orçamento: {}`,"No se pudo copiar.":`Não deu para copiar.`,"Suelto: ya se puede mover, girar y borrar.":`Solto: já dá para mover, girar e apagar.`,"Anclado: no se mueve, no se gira ni se borra hasta que toques «Soltar». Copiarlo sí se puede.":`Ancorado: não se move, não gira nem se apaga até você tocar em «Soltar». Copiar ainda dá.`,"· veta a lo ancho":`· veio na largura`,", {} m de tapacanto":`, {} m de fita de borda`,"{}: {} piezas, {} m²{}":`{}: {} peças, {} m²{}`,"Todavía no hay piezas con espesor. Dibujá placas (L) o empujá rectángulos (P).":`Ainda não há peças com espessura. Desenhe chapas (L) ou empurre retângulos (P).`,"Herrajes: {}":`Ferragens: {}`,"Todavía no hay nada para dibujar en el plano.":`Ainda não há nada para desenhar na prancha.`,"Planos de «{}» abiertos en otra pestaña: elegí «Guardar como PDF» al imprimir.":`Desenhos de «{}» abertos em outra aba: escolha «Salvar como PDF» ao imprimir.`,"El navegador bloqueó la pestaña nueva: permití ventanas emergentes para esta página.":`O navegador bloqueou a aba nova: permita janelas pop-up para esta página.`,"(+{} no entran)":`(+{} não cabem)`,"(materiales {})":`(materiais {})`,"Todavía no hay piezas con espesor. Dibujá placas (L) o armá un mueble con Plantillas.":`Ainda não há peças com espessura. Desenhe chapas (L) ou monte um móvel com Modelos.`,"Falta el precio de: {}.":`Falta o preço de: {}.`,"Hay piezas más grandes que la placa en: {}.":`Há peças maiores que a chapa em: {}.`,"Rectángulo: clic en el suelo y clic en la esquina opuesta (o escribí 60;40 y Enter). Después Empujar (P) y escribí la altura.":`Retângulo: clique no chão e clique no canto oposto (ou digite 60;40 e Enter). Depois Empurrar (P) e digite a altura.`,"«{}» de ejemplo. Probá «Cambiar medidas» en el panel, Cortes y Presupuesto arriba.":`«{}» de exemplo. Teste «Mudar medidas» no painel, Cortes e Orçamento em cima.`,"{} piezas, {} medidas distintas. {}":`{} peças, {} medidas diferentes. {}`,"Medidas de «{}»":`Medidas de «{}»`,"«{}» rearmado con las medidas nuevas.":`«{}» remontado com as medidas novas.`,"Listo: «{}» con {} piezas. «Cambiar medidas» en el panel lo rearma; Cortes da la lista.":`Pronto: «{}» com {} peças. «Mudar medidas» no painel remonta; Cortes dá a lista.`,"Empezá con Rectángulo (R): clic en el suelo, clic en la esquina opuesta. Después Empujar/Tirar (P).":`Comece com Retângulo (R): clique no chão, clique no canto oposto. Depois Empurrar/Puxar (P).`,"Listo: Taller CAD quedó instalado y anda sin internet.":`Pronto: o Taller CAD foi instalado e funciona sem internet.`,"Rotar 90°":`Girar 90°`,"Clic en una cara: la pieza gira 90° alrededor de esa cara (Shift+clic: al revés). Si está elegida con otras, giran todas juntas.":`Clique em uma face: a peça gira 90° em torno dessa face (Shift+clique: ao contrário). Se estiver escolhida com outras, giram todas juntas.`,"· {} piezas":`· {} peças`,"Girar 90° sobre el eje {}{}{}":`Girar 90° sobre o eixo {}{}{}`,"Hacé clic en la pieza que querés borrar.":`Clique na peça que você quer apagar.`,"Borrar «{}»{}":`Apagar «{}»{}`,"Arrastrá para girar la vista. (También con el botón del medio del mouse en cualquier herramienta.)":`Arraste para girar a vista. (Também com o botão do meio do mouse em qualquer ferramenta.)`,"Arrastrá para mover la vista. (También con el botón derecho, o Shift + botón del medio.)":`Arraste para mover a vista. (Também com o botão direito, ou Shift + botão do meio.)`,"Cinta métrica":`Trena`,"Clic en un punto y clic en otro para medir. Las esquinas imantan. Esc borra las mediciones.":`Clique em um ponto e em outro para medir. Os cantos imantam. Esc apaga as medições.`,"Ahora hacé clic en el segundo punto.":`Agora clique no segundo ponto.`,"Clic en una cara y mové el mouse para darle espesor; clic para terminar, o escribí la distancia y Enter.":`Clique em uma face e mova o mouse para dar espessura; clique para terminar, ou digite a distância e Enter.`,"En cara":`Na face`,"{} está inclinada: cambiá sus medidas en el panel, o ponela derecha (Inclinar 0°) para empujar sus caras.":`{} está inclinada: mude suas medidas no painel, ou deixe reta (Inclinar 0°) para empurrar suas faces.`,"Mové el mouse y hacé clic, o escribí la distancia y Enter. Esc cancela.":`Mova o mouse e clique, ou digite a distância e Enter. Esc cancela.`,"Esa cara no se puede empujar tanto: se cruzaría con otra parte de la forma.":`Essa face não dá para empurrar tanto: cruzaria outra parte da forma.`,"Listo. Escribí otra distancia y Enter para corregirla, o empujá otra cara.":`Pronto. Digite outra distância e Enter para corrigir, ou empurre outra face.`,"Punto medio":`Ponto médio`,"En el suelo":`No chão`,"En el plano":`No plano`,"En eje rojo":`No eixo vermelho`,"En eje verde":`No eixo verde`,"En eje azul":`No eixo azul`,"Esa forma no sirve: tiene que encerrar algo y no cruzarse con sí misma.":`Essa forma não serve: tem que fechar alguma coisa e não se cruzar.`,"Agujero pasante en {}. Si querías una pieza aparte, Ctrl+Z y dibujala fuera de la placa.":`Furo passante em {}. Se você queria uma peça separada, Ctrl+Z e desenhe fora da chapa.`,"{} lista. Usá Empujar/Tirar (P) para darle espesor, o seguí dibujando.":`{} pronta. Use Empurrar/Puxar (P) para dar espessura, ou continue desenhando.`,"Clic para cada punto (en el suelo o sobre una cara) y clic en el primero para cerrar, o Enter. Escribí el largo del lado y Enter para una medida exacta. Adentro de una placa hace un agujero.":`Clique para cada ponto (no chão ou sobre uma face) e clique no primeiro para fechar, ou Enter. Digite o comprimento do lado e Enter para uma medida exata. Dentro de uma chapa faz um furo.`,"Ese lado cruza otro: elegí otro punto.":`Esse lado cruza outro: escolha outro ponto.`,"Seguí, o clic en el primer punto (o Enter) para cerrar. Retroceso borra el último punto. Esc cancela.":`Continue, ou clique no primeiro ponto (ou Enter) para fechar. Backspace apaga o último ponto. Esc cancela.`,"Clic en el próximo punto, o escribí el largo y Enter. Esc cancela.":`Clique no próximo ponto, ou digite o comprimento e Enter. Esc cancela.`,"Cerrar la forma":`Fechar a forma`,"Mové el mouse hacia donde va el lado y después escribí el largo.":`Mova o mouse para onde vai o lado e depois digite o comprimento.`,"Clic en el centro (en el suelo o sobre una cara) y clic para el radio, o escribí el radio y Enter. Adentro de una placa hace un agujero redondo.":`Clique no centro (no chão ou sobre uma face) e clique para o raio, ou digite o raio e Enter. Dentro de uma chapa faz um furo redondo.`,Radio:`Raio`,"Clic para el radio (o arrastrá y soltá), o escribí el radio y Enter. Esc cancela.":`Clique para o raio (ou arraste e solte), ou digite o raio e Enter. Esc cancela.`,"Clic en una pieza (mejor en una esquina), después clic donde va. Flechas: fijar eje · Ctrl: copiar · escribí la distancia y Enter.":`Clique em uma peça (melhor em um canto), depois clique onde vai. Setas: fixar eixo · Ctrl: copiar · digite a distância e Enter.`,"Mover / Copiar":`Mover / Copiar`,"{} (Con Ctrl o «Copiar» sí se puede hacer una copia.)":`{} (Com Ctrl ou «Copiar» dá para fazer uma cópia.)`,"Clic donde va. Flechas: fijar eje · Ctrl: copiar · escribí la distancia y Enter · Esc cancela.":`Clique onde vai. Setas: fixar eixo · Ctrl: copiar · digite a distância e Enter · Esc cancela.`,"Listo: {} copias en fila.":`Pronto: {} cópias em fila.`,"Mové el mouse y hacé clic donde va lo pegado (se apoya en caras y en el suelo). Esc cancela.":`Mova o mouse e clique onde vai o que foi colado (apoia em faces e no chão). Esc cancela.`,"Eje {} (fijo)":`Eixo {} (fixo)`,"En eje {}":`No eixo {}`,"+ copia":`+ cópia`,"Copiado. Escribí x3 y Enter para hacer 3 copias en fila, o una distancia para corregir.":`Copiado. Digite x3 e Enter para fazer 3 cópias em fila, ou uma distância para corrigir.`,"Movido. Escribí otra distancia y Enter para corregir.":`Movido. Digite outra distância e Enter para corrigir.`,"Placa lista. Escribí otras medidas y Enter para corregirla, o seguí dibujando.":`Chapa pronta. Digite outras medidas e Enter para corrigir, ou continue desenhando.`,"Listo. Usá Empujar/Tirar (P) para darle espesor, o escribí otras medidas y Enter para corregirlo.":`Pronto. Use Empurrar/Puxar (P) para dar espessura, ou digite outras medidas e Enter para corrigir.`,"{} Material: {} (se cambia arriba).":`{} Material: {} (muda em cima).`,"vista previa":`pré-visualização`,"Clic en la esquina opuesta (o arrastrá y soltá), o escribí ancho;largo (por ejemplo 60;40) y Enter. Esc cancela.":`Clique no canto oposto (ou arraste e solte), ou digite largura;comprimento (por exemplo 60;40) e Enter. Esc cancela.`,"Clic en una esquina (en el suelo o sobre una cara). Después clic en la esquina opuesta, o escribí ancho;largo y Enter.":`Clique em um canto (no chão ou sobre uma face). Depois clique no canto oposto, ou digite largura;comprimento e Enter.`,"Como Rectángulo, pero sale con el espesor del material: dos clics y la placa está lista (sobre una cara crece hacia afuera).":`Como Retângulo, mas já sai com a espessura do material: dois cliques e a chapa está pronta (sobre uma face cresce para fora).`,"Clic: elegir · Shift+clic: sumar o sacar · arrastrar: recuadro (→ enteras, ← las que toca) · doble clic en un mueble: editar sus piezas · Ctrl+G: hacer mueble.":`Clique: escolher · Shift+clique: somar ou tirar · arrastar: retângulo (→ inteiras, ← as que toca) · clique duplo em um móvel: editar suas peças · Ctrl+G: fazer móvel.`,"Las que toca":`As que toca`,"Las que quedan adentro":`As que ficam dentro`,"«{}» está anclado: soltalo con «Soltar» en el panel.":`«{}» está ancorado: solte com «Soltar» no painel.`,"«{}» está anclada: soltala con «Soltar» en el panel.":`«{}» está ancorada: solte com «Soltar» no painel.`,"{} piezas están ancladas: soltalas con «Soltar» en el panel.":`{} peças estão ancoradas: solte com «Soltar» no painel.`,"(con forma)":`(com forma)`,"Bisagra cazoleta 35 mm":`Dobradiça caneco 35 mm`,"Corredera telescópica":`Corrediça telescópica`,"Pata regulable":`Pé regulável`,"Soporte de estante":`Suporte de prateleira`,"Escuadra para colgar":`Cantoneira para pendurar`,"Melamina blanca 18 mm":`MDF branco 18 mm`,"Melamina blanca 15 mm":`MDF branco 15 mm`,"Melamina roble 18 mm":`MDF carvalho 18 mm`,"Melamina gris 18 mm":`MDF cinza 18 mm`,"Fondo 5,5 mm":`Fundo 5,5 mm`,"Fibrofácil 3 mm":`MDF cru 3 mm`,"Terciado 18 mm":`Compensado 18 mm`,"Pino cepillado 2 cm":`Pinus aplainado 2 cm`,"Mide {} de espesor, pero {} tiene {}.":`Tem {} de espessura, mas {} tem {}.`,"Planta (desde arriba)":`Planta (de cima)`,"Lateral (desde la izquierda)":`Lateral (da esquerda)`,"{}: {} placa{} × {}":`{}: {} chapa{} × {}`,"Tapacanto: {} m":`Fita de borda: {} m`,"Otros (tornillos, pegamento…)":`Outros (parafusos, cola…)`,"Mano de obra":`Mão de obra`,"Con el fondo incluido, sin puertas.":`Com o fundo incluído, sem portas.`,"0 = sin zócalo.":`0 = sem rodapé.`,"Mueble colgante con techo, piso, fondo, estantes y puertas superpuestas.":`Armário suspenso com tampo, base, fundo, prateleiras e portas sobrepostas.`,"Laterales al piso, zócalo, dos travesaños arriba (va la mesada encima), estante y puertas.":`Laterais até o chão, rodapé, duas travessas em cima (o tampo vai por cima), prateleira e portas.`,"Sin la mesada.":`Sem o tampo.`,"Cuerpo alto con zócalo, divisiones verticales, estantes en cada espacio y puertas.":`Corpo alto com rodapé, divisórias verticais, prateleiras em cada vão e portas.`,"Tabiques verticales adentro.":`Divisórias verticais por dentro.`,"En cada espacio.":`Em cada vão.`,"Cuerpo con cajones sobre correderas de 12,5 mm: frente, laterales, contrafrentes y piso de cada cajón.":`Corpo com gavetas sobre corrediças de 12,5 mm: frente, laterais, contrafrente e fundo de cada gaveta.`,"Abierta, con techo, piso, estantes y fondo (opcional).":`Aberta, com tampo, base, prateleiras e fundo (opcional).`,"Con fondo":`Com fundo`,"Elegí un material.":`Escolha um material.`,"Falta {}.":`Falta {}.`,"{}: tiene que ser un número entero.":`{}: tem que ser um número inteiro.`,"{}: como mínimo {}.":`{}: no mínimo {}.`,"{}: como máximo {}.":`{}: no máximo {}.`,"Con esas medidas no entran las piezas. Probá con menos estantes, cajones o divisiones, o un mueble más grande.":`Com essas medidas as peças não cabem. Tente menos prateleiras, gavetas ou divisórias, ou um móvel maior.`,"Quedan huecos de {} cm. Probá con menos estantes, cajones o divisiones, o un mueble más grande.":`Sobram vãos de {} cm. Tente menos prateleiras, gavetas ou divisórias, ou um móvel maior.`,"Frente de cajón":`Frente de gaveta`,"Lateral de cajón":`Lateral de gaveta`,"Contrafrente de cajón":`Contrafrente de gaveta`,"Piso de cajón":`Fundo de gaveta`,"{}: {} placa{} × {} = {}":`{}: {} chapa{} × {} = {}`,"Tapacanto: {} m = {}":`Fita de borda: {} m = {}`,"Otros (herrajes, tornillos): {}":`Outros (ferragens, parafusos): {}`,"Materiales: {}":`Materiais: {}`,"Mano de obra: {}":`Mão de obra: {}`,"Mueble {} de la receta":`Móvel {} da receita`,"{}: no hay plantilla «{}».":`{}: não existe o modelo «{}».`,"Pieza {}":`Peça {}`,"{}, {}: medidas o posición que no se entienden.":`{}, {}: medidas ou posição que não dá para entender.`,"{}, {}: no hay material «{}», quedó sin material.":`{}, {}: não existe o material «{}», ficou sem material.`,"{}: no trae piezas que se puedan armar.":`{}: não traz peças que deem para montar.`,"{}: la receta pasa de {} piezas, se cortó ahí.":`{}: a receita passa de {} peças, foi cortada aí.`,"{}: la posición no se entiende, va en fila.":`{}: a posição não dá para entender, vai em fila.`,"{}, {}: el contorno, el eje o la posición no se entienden.":`{}, {}: o contorno, o eixo ou a posição não dá para entender.`,"{}, {}: el contorno no tiene superficie.":`{}, {}: o contorno não tem área.`,"Milímetros (mm)":`Milímetros (mm)`,"Centímetros (cm)":`Centímetros (cm)`,"Metros (m)":`Metros (m)`,"Pulgadas (″)":`Polegadas (″)`,"Minifix y tarugos":`Minifix e cavilhas`,"Solo tarugos":`Só cavilhas`,"No calcular":`Não calcular`,"Minifix 15 mm (con perno)":`Minifix 15 mm (com pino)`,"Tarugo 8 × 30 mm":`Cavilha 8 × 30 mm`,"desde la izquierda":`da esquerda`,"desde el frente":`da frente`,"desde abajo":`de baixo`,"minifix a {}":`minifix a {}`,"Minifix 15: Ø15 × 12,5 mm en la cara de la placa que entra de canto, a 34 mm del canto; Ø8 × 34 mm en su canto; Ø5 × 11 mm en la otra placa. Tarugo 8 × 30: Ø8 × 12 mm en la cara y Ø8 × 20 mm en el canto.":`Minifix 15: Ø15 × 12,5 mm na face da chapa que entra de topo, a 34 mm da borda; Ø8 × 34 mm no seu topo; Ø5 × 11 mm na outra chapa. Cavilha 8 × 30: Ø8 × 12 mm na face e Ø8 × 20 mm no topo.`,"Girar hacia arriba (ver más desde abajo)":`Girar para cima (ver mais de baixo)`,"Girar hacia abajo (ver más desde arriba)":`Girar para baixo (ver mais de cima)`,"Girar a la izquierda":`Girar para a esquerda`,"Girar a la derecha":`Girar para a direita`,"Clic en una cara, arista o esquina · arrastrá para girar":`Clique em uma face, aresta ou canto · arraste para girar`,"Vista isométrica":`Vista isométrica`,"Si querés conservar el tuyo, cancelá y tocá Guardar primero. Deshacer lo trae de vuelta solo mientras no cierres la página.":`Se quiser manter o seu, cancele e toque em Salvar primeiro. Desfazer traz de volta só enquanto você não fechar a página.`,"un mueble":`um móvel`,"{} ({})":`{} ({})`,Seleccionar:`Selecionar`,Rectángulo:`Retângulo`,Placa:`Chapa`,Línea:`Linha`,Círculo:`Círculo`,"Empujar/Tirar":`Empurrar/Puxar`,Mover:`Mover`,Borrar:`Apagar`,Orbitar:`Orbitar`,Desplazar:`Deslocar`,Dimensiones:`Dimensões`,Distancia:`Distância`,Longitud:`Comprimento`,Ángulo:`Ângulo`,Origen:`Origem`,Extremo:`Extremidade`,Alineado:`Alinhado`,Soltar:`Soltar`,Mostrar:`Mostrar`,Ocultar:`Ocultar`,Pegar:`Colar`,Rearmar:`Remontar`,Materiales:`Materiais`,Profundidad:`Profundidade`,Estantes:`Prateleiras`,Puertas:`Portas`,Zócalo:`Rodapé`,Divisiones:`Divisórias`,Cajones:`Gavetas`,"1 = sí, 0 = no.":`1 = sim, 0 = não.`,Estantería:`Estante`,Lateral:`Lateral`,Techo:`Tampo`,Piso:`Base`,Estante:`Prateleira`,Fondo:`Fundo`,Puerta:`Porta`,División:`Divisória`,Travesaño:`Travessa`,Manija:`Puxador`,mezclada:`misturada`,derecha:`reta`,rectángulo:`retângulo`,"a lo {}":`no {}`,ancho:`largura`,largo:`comprimento`,"{}° en {}":`{}° no {}`,"el par":`o par`,"c/u":`cada`,par:`par`,pares:`pares`,pulgadas:`polegadas`,milímetros:`milímetros`,centímetros:`centímetros`,metros:`metros`,", solo lo elegido":`, só a seleção`,"1 pieza":`1 peça`,"{} × {}{} · $ {}":`{} × {}{} · $ {}`,ARRIBA:`CIMA`,ABAJO:`BAIXO`,FRENTE:`FRENTE`,ATRÁS:`TRÁS`,DERECHA:`DIREITA`,IZQUIERDA:`ESQUERDA`,Planta:`Planta`,"Largo ({})":`Comprimento ({})`,"Ancho ({})":`Largura ({})`,"Esp. ({})":`Esp. ({})`,"No hay piezas con espesor.":`Não há peças com espessura.`,"No hay piezas para dibujar.":`Não há peças para desenhar.`,Herrajes:`Ferragens`,Perforaciones:`Furação`,TOTAL:`TOTAL`,"Sin precio cargado (no suman): {}.":`Sem preço informado (não somam): {}.`,"Medidas en {} · Sistema europeo (ISO E) · Hecho con Taller CAD":`Medidas em {} · Sistema europeu (ISO E) · Feito com Taller CAD`,"Escala 1:{}":`Escala 1:{}`,"Fecha {} · Hoja 1":`Data {} · Folha 1`,"Planos de {}":`Desenhos de {}`,"Imprimir o guardar en PDF":`Imprimir ou salvar em PDF`,Idioma:`Idioma`,"Desde arriba":`De cima`,"Imprimir o guardar como PDF":`Imprimir ou salvar como PDF`,"En la ventana de imprimir elegí «Guardar como PDF», hoja A4 horizontal.":`Na janela de imprimir escolha «Salvar como PDF», folha A4 paisagem.`,"{} · Hoja 2":`{} · Folha 2`,"{}: planos":`{}: desenhos`,"Idioma de la página":`Idioma da página`,"Este link trae un modelo de {}. ¿Abrirlo en lugar del tuyo ({})?":`Este link traz um modelo de {}. Abrir no lugar do seu ({})?`},ce=[{id:`es`,nombre:`Español`},{id:`en`,nombre:`English`},{id:`pt`,nombre:`Português`}],le=`taller-cad:idioma`,ue={en:oe,pt:se};function de(e,t){if(e===`es`||e===`en`||e===`pt`)return e;for(let e of t){let t=e.toLowerCase().slice(0,2);if(t===`es`)return`es`;if(t===`pt`)return`pt`;if(t===`en`)return`en`}return`es`}function fe(){try{return de(typeof localStorage<`u`?localStorage.getItem(le):null,(typeof navigator<`u`?navigator.languages?.length?navigator.languages:[navigator.language]:[]).filter(Boolean))}catch{return`es`}}var pe=fe();function me(){return pe}function he(e,t=!0){if(pe=e,t)try{localStorage.setItem(le,e)}catch{}}var ge=new Map;function _e(e){return e.replace(/[.*+?^$()|[\]\\]/g,`\\$&`).replace(/[{}]/g,`\\$&`)}function ve(e){let t=ge.get(e);if(t)return t;t=[];for(let[n,r]of Object.entries(ue[e])){if(!n.includes(`{}`))continue;let e=n.replace(/\{\}/g,``);if(!/[A-Za-zÀ-ÿ]/.test(e)&&e.trim().length<2)continue;let i=RegExp(`^`+n.split(`{}`).map(_e).join(`(.+?)`)+`$`,`s`);t.push({re:i,destino:r,peso:e.length})}return t.sort((e,t)=>t.peso-e.peso),ge.set(e,t),t}function ye(e,t,n){let r=ue[t][e];if(r!==void 0)return r;if(n<=0||!/[A-Za-zÀ-ÿ]{2}/.test(e))return e;for(let r of ve(t)){let i=r.re.exec(e);if(!i)continue;let a=1;return r.destino.replace(/\{\}/g,()=>{let e=i[a++]??``;return e.trim()?be(e,e=>ye(e,t,n-1)):e})}return e}function be(e,t){let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(e);return n[1]+t(n[2].replace(/\s+/g,` `))+n[3]}function xe(e,t=pe){return t===`es`||!e?e:e.split(`
`).map(e=>e.trim()?be(e,e=>ye(e,t,3)):e).join(`
`)}var Se=[`title`,`placeholder`,`aria-label`,`alt`],Ce=new Set([`SCRIPT`,`STYLE`,`TEXTAREA`,`CODE`,`PRE`]);function we(e){for(let t=e;t;t=t.parentElement)if(Ce.has(t.tagName)||t.hasAttribute(`data-sin-traducir`)||t.isContentEditable)return!0;return!1}function P(e){let t=e.nodeValue;if(!t||!t.trim()||we(e.parentElement))return;let n=xe(t);n!==t&&(e.nodeValue=n)}function Te(e){if(!we(e))for(let t of Se){let n=e.getAttribute(t);if(!n)continue;let r=xe(n);r!==n&&e.setAttribute(t,r)}}function Ee(e){if(me()===`es`)return;if(e.nodeType===Node.TEXT_NODE)return P(e);e.nodeType===Node.ELEMENT_NODE&&Te(e);let t=(e.ownerDocument??e).createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);for(let e=t.nextNode();e;e=t.nextNode())e.nodeType===Node.TEXT_NODE?P(e):Te(e)}function De(e){if(me()===`es`)return null;let t=new MutationObserver(e=>{for(let t of e)if(t.type===`characterData`)P(t.target);else if(t.type===`attributes`)Te(t.target);else for(let e of t.addedNodes)Ee(e)});return t.observe(e,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:Se}),t}var F=new Set,Oe=!1;function I(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length;F.size&&F.clear();let a=L(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s=0,c=0,l=0;if(r&&(a=Ie(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ae(a,o,s,c,l),o}function L(e,t,n,r,i){let a=null;if(i===bt(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_t(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_t(i/r|0,e[i],e[i+1],a);return a&&ut(a,a.next)&&(vt(a),a=a.next),a}function ke(e,t=e){let n=t===e,r=e,i;do i=!1,r!==r.next&&(F.size===0||!F.has(r))&&(ut(r,r.next)||lt(r.prev,r,r.next)===0)?((n||r===t)&&(t=r.prev),Oe=!0,vt(r),r=r.prev,i=!0):(n||r!==t)&&(r=r.next,i=!n);while(i||r!==t);return t}function Ae(e,t,n,r,i){i&&nt(e,n,r,i);let a=e,o=!1;for(;e.prev!==e.next;){let s=e.prev,c=e.next;if(lt(s,e,c)<0&&(i?Me(e,n,r,i):je(e)))t.push(s.i,e.i,c.i),vt(e),e=c,a=c;else if(e=c,e===a){if(Oe=!1,e=ke(e),Oe){a=e;continue}if(!o){e=Ne(e,t),a=e,o=!0;continue}Pe(e,t,n,r,i);break}}}function je(e){let t=e.prev,n=e,r=e.next,i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&(i!==m.x||s!==m.y)&&st(i,s,a,c,o,l,m.x,m.y)&&lt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Me(e,t,n,r){let i=e.prev,a=e,o=e.next,s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=at(p,m,t,n,r),v=at(h,g,t,n,r),y=e.prevZ;for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==o&&(s!==y.x||u!==y.y)&&st(s,u,c,d,l,f,y.x,y.y)&&lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let b=e.nextZ;for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==o&&(s!==b.x||u!==b.y)&&st(s,u,c,d,l,f,b.x,b.y)&&lt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ne(e,t){let n=e,r=!1;do{let i=n.prev,a=n.next.next;dt(i,n,n.next,a,!1)&&mt(i,a)&&mt(a,i)&&(t.push(i.i,n.i,a.i),vt(n),vt(n.next),n=e=a,r=!0),n=n.next}while(n!==e);return r?ke(n):n}function Pe(e,t,n,r,i){let a=e;do{let e=a.next.next;for(;e!==a.prev;){if(a.i!==e.i&&ct(a,e)){let o=gt(a,e);a=ke(a,a.next),o=ke(o,o.next),Ae(a,t,n,r,i),Ae(o,t,n,r,i);return}e=e.next}a=a.next}while(a!==e)}var Fe=!1;function Ie(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=L(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&F.add(o),i.push(ot(o))}i.sort(Le),We(e.length/r,t.length),Ge(n,n),Fe=!0;for(let e=0;e<i.length;e++)n=Re(i[e],n);return Fe=!1,ke(n)}function Le(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Re(e,t){let n=Ye(e,t);if(!n)return t;let r=gt(n,e);return Ge(n,r.next.next),ke(r,r.next),ke(n,n.next)}var ze=16,Be=new Float64Array,Ve=0,He=[],Ue=[];function We(e,t){let n=Math.ceil((e+2*t)/ze)+t+2;Be.length<n*4&&(Be=new Float64Array(n*4)),Ve=0}function Ge(e,t){let n=e;do{let e=Ve++;He[e]=n;let r=n.x,i=n.y,a=n.x,o=n.y,s=0;do{let t=n.next;n.z=e,t.x<r&&(r=t.x),t.x>a&&(a=t.x),t.y<i&&(i=t.y),t.y>o&&(o=t.y),n=t}while(++s<ze&&n!==t);Ue[e]=n;let c=e*4;Be[c]=r,Be[c+1]=i,Be[c+2]=a,Be[c+3]=o}while(n!==t)}function Ke(e,t){let n=e.z*4;t.x<Be[n]&&(Be[n]=t.x),t.y<Be[n+1]&&(Be[n+1]=t.y),t.x>Be[n+2]&&(Be[n+2]=t.x),t.y>Be[n+3]&&(Be[n+3]=t.y)}function qe(e){let t=Ue[e];for(;t.prev.next!==t;)t=t.next;return Ue[e]=t,t}function Je(e){let t=He[e];for(;t.prev.next!==t;)t=t.next;return He[e]=t,t}function Ye(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ut(e,n))return n;for(let t=0,s=0;t<Ve;t++,s+=4){if(i<Be[s+1]||i>Be[s+3]||Be[s]>r||Be[s+2]<=a)continue;let c=qe(t);n=Je(t);do{if(n.prev.next===n){if(ut(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}}n=n.next}while(n!==c)}if(!o)return null;let s=o.x,c=o.y,l=Math.min(i,c),u=Math.max(i,c),d=1/0;for(let t=0,f=0;t<Ve;t++,f+=4){if(Be[f+2]<s||Be[f]>r||Be[f+3]<l||Be[f+1]>u)continue;let p=qe(t);n=Je(t);do{if(n.prev.next===n&&r>=n.x&&n.x>=s&&r!==n.x&&st(i<c?r:a,i,s,c,i<c?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);(mt(n,e)||n.y===i&&n.next.y===i&&n.next.x>r)&&(t<d||t===d&&(n.x>o.x||n.x===o.x&&Xe(o,n)))&&(o=n,d=t)}n=n.next}while(n!==p)}return o}function Xe(e,t){return lt(e.prev,e,t.prev)<0&&lt(t.next,e,e.next)<0}var Ze=[],Qe=[],$e=new Uint32Array,et=new Uint32Array,tt=new Uint32Array(256);function nt(e,t,n,r){let i=e,a=0;do i.z=at(i.x,i.y,t,n,r),Ze[a++]=i,i=i.next;while(i!==e);rt(a);let o=null;for(let e=0;e<a;e++){let t=Ze[e];t.prevZ=o,o&&(o.nextZ=t),o=t}o.nextZ=null,Ze.fill(null,0,a),Qe.fill(null,0,a)}function rt(e){if(e<=32)for(let t=1;t<e;t++){let e=Ze[t],n=e.z,r=t-1;for(;r>=0&&Ze[r].z>n;)Ze[r+1]=Ze[r],r--;Ze[r+1]=e}else{$e.length<e&&($e=new Uint32Array(e),et=new Uint32Array(e),Qe=Array(e));for(let t=0;t<e;t++)$e[t]=Ze[t].z;it(e,Ze,$e,Qe,et,0),it(e,Qe,et,Ze,$e,8),it(e,Ze,$e,Qe,et,16),it(e,Qe,et,Ze,$e,24)}}function it(e,t,n,r,i,a){tt.fill(0);for(let t=0;t<e;t++)tt[n[t]>>>a&255]++;let o=0;for(let e=0;e<256;e++){let t=tt[e];tt[e]=o,o+=t}for(let o=0;o<e;o++){let e=n[o],s=tt[e>>>a&255]++;r[s]=t[o],i[s]=e}}function at(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ot(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function st(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ct(e,t){let n=ut(e,t)&&lt(e.prev,e,e.next)>0&&lt(t.prev,t,t.next)>0;return e.next.i!==t.i&&(n||mt(e,t)&&mt(t,e)&&(lt(e.prev,e,t.prev)!==0||lt(e,t.prev,t)!==0))&&!pt(e,t)&&(n||ht(e,t))}function lt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ut(e,t){return e.x===t.x&&e.y===t.y}function dt(e,t,n,r,i=!0){let a=lt(e,t,n),o=lt(e,t,r),s=lt(n,r,e),c=lt(n,r,t);return(a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0)?!0:i?!!(a===0&&ft(e,n,t)||o===0&&ft(e,r,t)||s===0&&ft(n,e,r)||c===0&&ft(n,t,r)):!1}function ft(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pt(e,t){let n=Math.min(e.x,t.x),r=Math.max(e.x,t.x),i=Math.min(e.y,t.y),a=Math.max(e.y,t.y),o=e;do{let s=o.next;if(o.x>r&&s.x>r||o.x<n&&s.x<n||o.y>a&&s.y>a||o.y<i&&s.y<i)o=s;else{if(o.i!==e.i&&s.i!==e.i&&o.i!==t.i&&s.i!==t.i&&dt(o,s,e,t))return!0;o=s}}while(o!==e);return!1}function mt(e,t){return lt(e.prev,e,e.next)<0?lt(e,t,e.next)>=0&&lt(e,e.prev,t)>=0:lt(e,t,e.prev)<0||lt(e,e.next,t)<0}function ht(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do{let e=n.next;n.y>a!=e.y>a&&i<(e.x-n.x)*(a-n.y)/(e.y-n.y)+n.x&&(r=!r),n=e}while(n!==e);return r}function gt(e,t){let n=yt(e.i,e.x,e.y),r=yt(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _t(e,t,n,r){let i=yt(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vt(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Fe&&Ke(e.prev,e.next)}function yt(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function bt(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xt=2e3,St=500;function Ct(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return t/2}function wt(e){let t=e.map(([e,t])=>[v(e),v(t)]);t=t.filter((e,n)=>{let r=t[(n+1)%t.length];return t.length<2||e[0]!==r[0]||e[1]!==r[1]});let n=!0;for(;n&&t.length>3;){n=!1;for(let e=0;e<t.length;e++){let r=t[(e+t.length-1)%t.length],i=t[e],a=t[(e+1)%t.length],o=(i[0]-r[0])*(a[1]-r[1])-(i[1]-r[1])*(a[0]-r[0]);if(Math.abs(o)<1e-6){t.splice(e,1),n=!0;break}}}return t}function Tt(e){return Math.max(24,Math.min(64,Math.round(e)*4))}function Et(e,t,n=Tt(t)){let r=[];for(let i=0;i<n;i++){let a=i/n*Math.PI*2;r.push([e[0]+t*Math.cos(a),e[1]+t*Math.sin(a)])}return r}function Dt(e){if(!e.perfil)return null;let[t,n]=D(e.perfil.eje),r=r=>r.map(([r,i])=>[e.min[t]+r,e.min[n]+i]);return{eje:e.perfil.eje,contorno:r(e.perfil.contorno),agujeros:(e.perfil.agujeros??[]).map(r)}}function Ot(e,t,n){return e.length===4&&e.every(([e,r])=>(e===0||e===t)&&(r===0||r===n))&&new Set(e.map(e=>e.join(`,`))).size===4}function kt(e,t,n,r,i,a){let o=wt(n);if(o.length<3||o.length>xt||Math.abs(Ct(o))<.01)return null;let s=r.map(wt).filter(e=>e.length>=3&&e.length<=xt&&Math.abs(Ct(e))>=.01).slice(0,St),[c,l]=D(t),u=Math.min(...o.map(e=>e[0])),d=Math.min(...o.map(e=>e[1])),f=Math.max(...o.map(e=>e[0])),p=Math.max(...o.map(e=>e[1])),m=[0,0,0],h=[0,0,0];m[c]=u,h[c]=f,m[l]=d,h[l]=p,m[t]=v(Math.min(i,a)),h[t]=v(Math.max(i,a));let g=e=>e.map(([e,t])=>[v(e-u),v(t-d)]),_={...e,min:m,max:h},y=g(o);return s.length===0&&Ot(y,v(f-u),v(p-d))?(delete _.perfil,_):(_.perfil={eje:t,contorno:y,...s.length?{agujeros:s.map(g)}:{}},_)}function At(e,t,n,r){let i=Dt(e);if(!i||t===i.eje)return null;let[a]=D(i.eje),o=t===a?0:1,s=n>0?e.max[t]:e.min[t],c=v(s+n*r),l=e=>Math.abs(e[o]-s)<1e-6;if(i.contorno.filter(l).length<2||[...i.contorno.filter(e=>!l(e)),...i.agujeros.flat()].some(e=>n>0?e[o]>=c-1e-6:e[o]<=c+1e-6))return null;let u=i.contorno.map(e=>{if(!l(e))return e;let t=[e[0],e[1]];return t[o]=c,t});return kt(e,i.eje,u,i.agujeros,e.min[i.eje],e.max[i.eje])}function jt(e,t,n,r,i){let a=Dt(e);if(!a||t===a.eje)return null;let[o,s]=D(a.eje),c=t===o?0:1,l=1-c,u=c===0?s:o,d=r[t],f=n>0?e.max[t]:e.min[t];if(Math.abs(d-f)<Mt)return At(e,t,n,i);let p=r[u],m=[a.contorno,...a.agujeros];for(let t=0;t<m.length;t++){let r=m[t];for(let o=0;o<r.length;o++){let s=(o+1)%r.length,u=r[o],f=r[s];if(Math.abs(u[c]-d)>Mt||Math.abs(f[c]-d)>Mt||p<Math.min(u[l],f[l])-Mt||p>Math.max(u[l],f[l])+Mt)continue;let h=r.map((e,t)=>{if(t!==o&&t!==s)return e;let r=[e[0],e[1]];return r[c]=v(e[c]+n*i),r}),g=m.map((e,n)=>n===t?h:e);return Nt(g[0],g.slice(1))?kt(e,a.eje,g[0],g.slice(1),e.min[a.eje],e.max[a.eje]):null}}return null}var Mt=.05;function Nt(e,t){let n=[e,...t];for(let e of n)if(Math.abs(Ct(e))<.01)return!1;for(let e=0;e<n.length;e++)for(let t=e;t<n.length;t++){let r=n[e],i=n[t];for(let n=0;n<r.length;n++)for(let a=0;a<i.length;a++)if((e!==t||a!==n&&a!==(n+1)%r.length&&n!==(a+1)%r.length)&&!(e===t&&a<=n)&&Pt(r[n],r[(n+1)%r.length],i[a],i[(a+1)%i.length]))return!1}return t.every(t=>Ft(t[0],e))}function Pt(e,t,n,r){let i=(e,t,n)=>{let r=(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);return Math.abs(r)<1e-9?0:Math.sign(r)},a=(e,t,n)=>Math.min(e[0],n[0])-1e-9<=t[0]&&t[0]<=Math.max(e[0],n[0])+1e-9&&Math.min(e[1],n[1])-1e-9<=t[1]&&t[1]<=Math.max(e[1],n[1])+1e-9,o=i(e,t,n),s=i(e,t,r),c=i(n,r,e),l=i(n,r,t);return o!==s&&c!==l||o===0&&a(e,n,t)||s===0&&a(e,r,t)||c===0&&a(n,e,r)||l===0&&a(n,t,r)}function Ft(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[r],[s,c]=t[i];o>e[1]!=c>e[1]&&e[0]<(s-a)*(e[1]-o)/(c-o)+a&&(n=!n)}return n}function It(e,t){let n=Dt(e);if(!n)return e;let[r,i]=D(n.eje),a=(e,t)=>{let a=[0,0,0];return a[r]=e[0],a[i]=e[1],a[n.eje]=t,a},o=t([0,0,0]),s=[0,0,0];s[n.eje]=1;let c=t(s),l=g.find(e=>Math.abs(c[e]-o[e])>.5),[u,d]=D(l),f=r=>{let i=t(a(r,e.min[n.eje]));return[i[u],i[d]]},p=t(a(n.contorno[0],e.min[n.eje]))[l],m=t(a(n.contorno[0],e.max[n.eje]))[l];return kt(e,l,n.contorno.map(f),n.agujeros.map(e=>e.map(f)),p,m)??e}function Lt(e){let t=Dt(e);if(!t)return[];let[n,r]=D(t.eje),i=[];for(let a of[t.contorno,...t.agujeros])for(let[o,s]of a)for(let a of[e.min[t.eje],e.max[t.eje]]){let e=[0,0,0];e[n]=o,e[r]=s,e[t.eje]=a,i.push(e)}return i}function Rt(e){let t=Dt(e);if(!t)return[];let[n,r]=D(t.eje),i=[],a=t.contorno;for(let o=0;o<a.length;o++){let s=[(a[o][0]+a[(o+1)%a.length][0])/2,(a[o][1]+a[(o+1)%a.length][1])/2];for(let a of[e.min[t.eje],e.max[t.eje]]){let e=[0,0,0];e[n]=s[0],e[r]=s[1],e[t.eje]=a,i.push(e)}}return i}function zt(e,t){let n=[...e],r=[];for(let e of t)r.push(n.length),n.push(...e);return{puntos:n,triangulos:I(n.flat(),r,2)}}function Bt(e){let t=Dt(e);if(!t)return[];let[n,r]=D(t.eje),i=t.eje,a=Ct(t.contorno)<0?[...t.contorno].reverse():t.contorno,o=t.agujeros.map(e=>Ct(e)>0?[...e].reverse():e),s=(r-n+3)%3==1?1:-1,c=(e,t)=>{let a=[0,0,0];return a[n]=e[0],a[r]=e[1],a[i]=t,a},l=e.min[i],u=e.max[i],d=[],f=(e,t,n)=>d.push(s>0?[e,t,n]:[e,n,t]),{puntos:p,triangulos:m}=zt(a,o);for(let e=0;e<m.length;e+=3){let[t,n,r]=[m[e],m[e+1],m[e+2]],i=[p[t],p[n],p[r]];Ct(i)<0&&i.reverse(),f(c(i[0],u),c(i[1],u),c(i[2],u)),f(c(i[0],l),c(i[2],l),c(i[1],l))}if(u>l)for(let e of[a,...o])for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length];f(c(n,l),c(r,l),c(r,u)),f(c(n,l),c(r,u),c(n,u))}return d}function Vt(e){if(e.perfil)return e.perfil.eje;let t=g.map(t=>e.max[t]-e.min[t]);return g.reduce((e,n)=>t[n]<t[e]?n:e,2)}function Ht(e){let t=Dt(e);if(t)return t;let n=Vt(e),[r,i]=D(n);return{eje:n,contorno:[[e.min[r],e.min[i]],[e.max[r],e.min[i]],[e.max[r],e.max[i]],[e.min[r],e.max[i]]],agujeros:[]}}function Ut(e,t){if(t<=0)return[...e];let n=[],r=e.length;for(let i=0;i<r;i++){let a=e[(i+r-1)%r],o=e[i],s=e[(i+1)%r],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=Math.hypot(s[0]-o[0],s[1]-o[1]),u=[(a[0]-o[0])/c,(a[1]-o[1])/c],d=[(s[0]-o[0])/l,(s[1]-o[1])/l],f=Math.max(-1,Math.min(1,u[0]*d[0]+u[1]*d[1])),p=Math.acos(f);if(p<.001||Math.PI-p<.05){n.push(o);continue}let m=t/Math.tan(p/2);m=Math.min(m,c/2,l/2);let h=m*Math.tan(p/2);if(h<.05){n.push(o);continue}let g=[u[0]+d[0],u[1]+d[1]],_=Math.hypot(g[0],g[1]),v=h/Math.sin(p/2),y=[o[0]+g[0]/_*v,o[1]+g[1]/_*v],b=[o[0]+u[0]*m,o[1]+u[1]*m],x=[o[0]+d[0]*m,o[1]+d[1]*m],S=Math.atan2(b[1]-y[1],b[0]-y[0]),C=Math.atan2(x[1]-y[1],x[0]-y[0]),w=C-S;for(;w>Math.PI;)w-=2*Math.PI;for(;w<-Math.PI;)w+=2*Math.PI;C=S+w;let T=Math.max(2,Math.round(Math.abs(w)/(2*Math.PI)*Tt(h)));for(let e=0;e<=T;e++){let t=S+w*e/T;n.push([y[0]+h*Math.cos(t),y[1]+h*Math.sin(t)])}}return n}function Wt(e,t){let n=Ht(e);return t<=0?null:kt(e,n.eje,Ut(n.contorno,t),n.agujeros,e.min[n.eje],e.max[n.eje])}function Gt(e,t,n){let r=Dt(e);if(!r||t===r.eje||n<=0)return null;let[i]=D(r.eje),a=t===i?0:1,o=e.max[t]-e.min[t];if(o<=0)return null;let s=n/o,c=n=>n.map(n=>{let r=[n[0],n[1]];return r[a]=e.min[t]+(n[a]-e.min[t])*s,r});return kt(e,r.eje,c(r.contorno),r.agujeros.map(c),e.min[r.eje],e.max[r.eje])}function Kt(e){let t=Dt(e);if(!t)return e;let n=kt(e,t.eje,t.contorno,t.agujeros,e.min[t.eje],e.max[t.eje]);if(n)return n;let r={...e};return delete r.perfil,r}function qt(e){if(typeof e!=`object`||!e)return;let t=e;if(t.eje!==0&&t.eje!==1&&t.eje!==2)return;let n=e=>{if(!Array.isArray(e)||e.length<3||e.length>xt)return null;let t=[];for(let n of e){if(!Array.isArray(n)||n.length!==2||!n.every(e=>typeof e==`number`&&Number.isFinite(e)))return null;t.push([n[0],n[1]])}return t},r=n(t.contorno);if(!r)return;let i=Array.isArray(t.agujeros)?t.agujeros.slice(0,St).map(n).filter(e=>!!e):[];return{eje:t.eje,contorno:r,...i.length?{agujeros:i}:{}}}var Jt=`#ece6d6`,Yt=0;function Xt(){return Yt++,`${Date.now().toString(36)}-${Yt.toString(36)}${Math.random().toString(36).slice(2,6)}`}function Zt(e){let t=[0,0,0],n=[0,0,0];for(let r of g){let i=v(e.min[r]),a=v(e.max[r]);t[r]=Math.min(i,a),n[r]=Math.max(i,a)}return{...e,min:t,max:n}}function Qt(e,t,n=`Pieza`,r=Jt,i){let a={id:Xt(),nombre:n,min:[...e],max:[...t],color:r};return i&&(a.material=i),Zt(a)}function $t(e){return{...e,min:[...e.min],max:[...e.max]}}function en(e){return[v(e.max[0]-e.min[0]),v(e.max[1]-e.min[1]),v(e.max[2]-e.min[2])]}function tn(e){let t=en(e),n=g.filter(e=>t[e]===0);return n.length===1?n[0]:null}function nn(e,t,n){return n>0?e.max[t]:e.min[t]}function rn(e,t,n,r,i){if(e.perfil&&t!==e.perfil.eje)return(i?jt(e,t,n,i,r):At(e,t,n,r))??e;let a=$t(e);return n>0?a.max[t]=e.max[t]+r:a.min[t]=e.min[t]-r,Zt(a)}function an(e,t){return Zt({...e,min:y(e.min,t),max:y(e.max,t)})}function on(e){return e.giro?sn(e).map(t=>M(e,t)):sn(e)}function sn(e){if(e.perfil)return Lt(e);let t=[];for(let n of[e.min[0],e.max[0]])for(let r of[e.min[1],e.max[1]])for(let i of[e.min[2],e.max[2]])t.push([n,r,i]);return t}function cn(e){return e.giro?ln(e).map(t=>M(e,t)):ln(e)}function ln(e){if(e.perfil)return Rt(e);let t=[];for(let n of g){let[r,i]=D(n);for(let a of[e.min[r],e.max[r]])for(let o of[e.min[i],e.max[i]]){let s=[0,0,0];s[n]=(e.min[n]+e.max[n])/2,s[r]=a,s[i]=o,t.push(s)}}return t}function un(e,t,n){let r=new Set;for(let i of e)i.id!==n&&(r.add(i.min[t]),r.add(i.max[t]));return t===2&&r.add(0),[...r]}var dn=[{id:`mel18`,nombre:`Melamina blanca 18 mm`,espesor:1.8,color:`#f2f0ea`},{id:`mel15`,nombre:`Melamina blanca 15 mm`,espesor:1.5,color:`#eae7de`},{id:`melroble18`,nombre:`Melamina roble 18 mm`,espesor:1.8,color:`#c9a06b`,veta:!0},{id:`melgris18`,nombre:`Melamina gris 18 mm`,espesor:1.8,color:`#a9a9a6`},{id:`fondo55`,nombre:`Fondo 5,5 mm`,espesor:.55,color:`#e4dfd2`},{id:`fondo3`,nombre:`Fibrofácil 3 mm`,espesor:.3,color:`#b88c5c`},{id:`mdf18`,nombre:`MDF 18 mm`,espesor:1.8,color:`#bf956a`},{id:`terciado18`,nombre:`Terciado 18 mm`,espesor:1.8,color:`#d8b47a`,veta:!0},{id:`pino2`,nombre:`Pino cepillado 2 cm`,espesor:2,color:`#e5c48e`,veta:!0}];function fn(e){return e?dn.find(t=>t.id===e):void 0}function pn(e){return e?fn(e)?.nombre??e:`Sin material`}function mn(e){return Math.min(...en(e))}function hn(e){let t=fn(e.material);if(!t)return null;let n=mn(e);return n===0||Math.abs(n-t.espesor)<.001?null:`Mide ${f(n)} de espesor, pero ${t.nombre} tiene ${f(t.espesor)}.`}function gn(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r of e)for(let e of g)t[e]=Math.min(t[e],r.min[e]),n[e]=Math.max(n[e],r.max[e]);return{min:t,max:n}}function _n(e){return[(e+1)%3,(e+2)%3]}function vn(e,t,n){let[r,i]=_n(t),a=[...e];return n>0?(a[r]=-e[i],a[i]=e[r]):(a[r]=e[i],a[i]=-e[r]),a}function yn(e,t,n=1){if(e.length===0)return[];let r=gn(e).min,i=e.map(e=>{let r=e.perfil?It(e,e=>vn(e,t,n)):Zt({...e,min:vn(e.min,t,n),max:vn(e.max,t,n)});if(e.giro&&(r.giro=re(e.giro,e=>vn(e,t,n))),e.veta!==void 0&&e.veta!==t){let[n,i]=D(t);r.veta=e.veta===n?i:n}return r}),a=b(r,gn(i).min);return i.map(e=>an(e,a))}function bn(e,t){let n=e.replace(/\s*\(\d+\)$/,``);for(let e=2;;e++){let r=`${n} (${e})`;if(!t.has(r))return r}}function xn(e,t){let n=/^(.*?)(\d+)$/.exec(e);if(!n)return bn(e,t);for(let e=Number(n[2])+1;;e++)if(!t.has(`${n[1]}${e}`))return`${n[1]}${e}`}function Sn(e,t,n,r){let i=new Map;if(r)for(let t of new Set(e.map(e=>e.mueble).filter(e=>!!e))){if(!r.todas.filter(e=>e.mueble===t).every(t=>e.some(e=>e.id===t.id)))continue;let n=xn(t,r.usados);r.usados.add(n),i.set(t,n)}return e.map(e=>{let r={...an(e,t),id:Xt()};if(delete r.anclada,delete r.oculta,e.mueble&&i.has(e.mueble))return{...r,mueble:i.get(e.mueble)};let a=bn(e.nombre,n);return n.add(a),{...r,nombre:a}})}function Cn(e,t){if(t===0)return[...e];let n=new Map;for(let t of e){let e=t.mueble??``,r=n.get(e)??[];r.push(t),n.set(e,r)}let r=new Map;for(let[e,t]of n){let n=gn(t);r.set(e,[(n.min[0]+n.max[0])/2,(n.min[1]+n.max[1])/2,n.min[2]])}return e.map(e=>{let n=r.get(e.mueble??``),i=[(e.min[0]+e.max[0])/2,(e.min[1]+e.max[1])/2,(e.min[2]+e.max[2])/2];return an(e,[(i[0]-n[0])*t,(i[1]-n[1])*t,(i[2]-n[2])*t*.6])})}var wn=[!1,!1,!1,!1],Tn=[!0,!0,!0,!0];function En(e){let t=en(e),n=[0,1,2].sort((e,n)=>t[n]-t[e]||e-n);return{largo:n[0],ancho:n[1],espesor:n[2]}}function Dn(e){return e.tapacanto??wn}function On(e){let t=Dn(e);return{largos:Number(t[0])+Number(t[1]),cortos:Number(t[2])+Number(t[3])}}function kn(e){let t=en(e),{largo:n,ancho:r}=En(e),{largos:i,cortos:a}=On(e);return(i*t[n]+a*t[r])/100}function An(e,t){return e+t===0?`—`:e===2&&t===2?`4 lados`:[e?`${e}L`:``,t?`${t}C`:``].filter(Boolean).join(` `)}function jn(e,t=.08){let n=Dn(e);if(!n.some(Boolean)||Math.min(...en(e))===0)return[];let{largo:r,ancho:i}=En(e),a=[];return[[i,-1],[i,1],[r,-1],[r,1]].forEach(([r,i],o)=>{if(!n[o])return;let s=[...e.min],c=[...e.max];i<0?(s[r]=e.min[r]-t/2,c[r]=e.min[r]+t/2):(s[r]=e.max[r]-t/2,c[r]=e.max[r]+t/2),a.push({min:s,max:c})}),a}function Mn(e){if(Array.isArray(e)&&e.length===4&&e.every(e=>typeof e==`boolean`))return e.some(Boolean)?e:void 0}function Nn(e,t,n){let{largo:r,ancho:i}=En(e);return t===i?n<0?0:1:t===r?n<0?2:3:-1}function Pn(e,t){let n=[...Dn(e)];for(let[r,i]of t){let t=Nn(e,r,i);t>=0&&(n[t]=!0)}return n.some(Boolean)?{...e,tapacanto:n}:e}var Fn=[{id:`bisagra`,nombre:`Bisagra cazoleta 35 mm`,medida:[5,1.2,5],color:`#9aa1a8`},{id:`corredera`,nombre:`Corredera telescópica`,porPar:!0,medida:[1.25,40,3.5],color:`#7d848c`},{id:`manija`,nombre:`Manija`,medida:[1.2,2.5,12],color:`#5b6168`},{id:`pata`,nombre:`Pata regulable`,medida:[4,4,10],color:`#3f4448`},{id:`soporte`,nombre:`Soporte de estante`,medida:[1,1,1],color:`#b3b8bd`},{id:`escuadra`,nombre:`Escuadra para colgar`,medida:[4,1,4],color:`#8c9399`}];function In(e){return e?Fn.find(t=>t.id===e):void 0}function Ln(e,t,n){let r=In(e),i=n??r.medida;return{...Qt(t,[t[0]+i[0],t[1]+i[1],t[2]+i[2]],r.nombre,r.color),herraje:r.id}}function Rn(e){return Math.round(Math.max(...en(e))/5)*5}function zn(e){let t=new Map;for(let n of e){let e=In(n.herraje);if(!e)continue;let r=e.id===`corredera`?Rn(n):0,i=r?`${e.id}-${r}`:e.id,a=r?`${e.nombre} ${r} cm`:e.nombre,o=t.get(i)??{clave:i,nombre:a,cantidad:0,piezas:0,unidad:e.porPar?`par`:`unidad`};o.piezas++,o.cantidad=e.porPar?Math.ceil(o.piezas/2):o.piezas,t.set(i,o)}return[...t.values()].map(({piezas:e,...t})=>t).sort((e,t)=>e.nombre.localeCompare(t.nombre))}function Bn(e){return e.map(e=>e.unidad===`par`?`${e.cantidad} ${e.cantidad===1?`par`:`pares`} de ${e.nombre}`:`${e.cantidad} × ${e.nombre}`).join(` · `)}function Vn(e){return e<=90?2:e<=150?3:e<=200?4:5}var Hn=`fondo55`,Un=.15,Wn=.3,Gn=1.25,Kn={id:`material`,nombre:`Material`,tipo:`material`},qn={id:`ancho`,nombre:`Ancho`,tipo:`medida`,min:15,max:400},Jn={id:`alto`,nombre:`Alto`,tipo:`medida`,min:15,max:300},Yn={id:`prof`,nombre:`Profundidad`,tipo:`medida`,min:10,max:120,ayuda:`Con el fondo incluido, sin puertas.`},Xn={id:`estantes`,nombre:`Estantes`,tipo:`cantidad`,min:0,max:20},Zn={id:`puertas`,nombre:`Puertas`,tipo:`cantidad`,min:0,max:6},Qn={id:`zocalo`,nombre:`Zócalo`,tipo:`medida`,min:0,max:30,ayuda:`0 = sin zócalo.`},$n=[{id:`alacena`,nombre:`Alacena`,descripcion:`Mueble colgante con techo, piso, fondo, estantes y puertas superpuestas.`,parametros:[qn,Jn,Yn,Xn,Zn,Kn],inicial:{ancho:60,alto:70,prof:30,estantes:1,puertas:2,material:`mel18`}},{id:`bajomesada`,nombre:`Bajo mesada`,descripcion:`Laterales al piso, zócalo, dos travesaños arriba (va la mesada encima), estante y puertas.`,parametros:[qn,{...Jn,ayuda:`Sin la mesada.`},Yn,Qn,Xn,Zn,Kn],inicial:{ancho:80,alto:82,prof:55,zocalo:10,estantes:1,puertas:2,material:`mel18`}},{id:`placard`,nombre:`Placard`,descripcion:`Cuerpo alto con zócalo, divisiones verticales, estantes en cada espacio y puertas.`,parametros:[qn,Jn,Yn,Qn,{id:`divisiones`,nombre:`Divisiones`,tipo:`cantidad`,min:0,max:6,ayuda:`Tabiques verticales adentro.`},{...Xn,ayuda:`En cada espacio.`},Zn,Kn],inicial:{ancho:120,alto:240,prof:60,zocalo:10,divisiones:1,estantes:4,puertas:2,material:`mel18`}},{id:`cajonera`,nombre:`Cajonera`,descripcion:`Cuerpo con cajones sobre correderas de 12,5 mm: frente, laterales, contrafrentes y piso de cada cajón.`,parametros:[qn,Jn,Yn,Qn,{id:`cajones`,nombre:`Cajones`,tipo:`cantidad`,min:1,max:8},Kn],inicial:{ancho:45,alto:70,prof:45,zocalo:0,cajones:3,material:`mel18`}},{id:`estanteria`,nombre:`Estantería`,descripcion:`Abierta, con techo, piso, estantes y fondo (opcional).`,parametros:[qn,Jn,Yn,Qn,Xn,{id:`fondo`,nombre:`Con fondo`,tipo:`cantidad`,min:0,max:1,ayuda:`1 = sí, 0 = no.`},Kn],inicial:{ancho:80,alto:180,prof:30,zocalo:0,estantes:4,fondo:1,material:`mel18`}}];function er(e){return $n.find(t=>t.id===e)}function tr(e,t){let n=Number(e[t]);return Number.isFinite(n)?n:0}function nr(e,t){let n={};for(let r of e.parametros){let i=t[r.id]??e.inicial[r.id];r.tipo===`material`?n[r.id]=fn(String(i))?String(i):String(e.inicial[r.id]):n[r.id]=r.tipo===`cantidad`?Math.round(Number(i)):v(Number(i))}return n}function rr(e,t){for(let n of e.parametros){if(n.tipo===`material`){if(!fn(String(t[n.id])))return`Elegí un material.`;continue}let e=Number(t[n.id]);if(!Number.isFinite(e))return`Falta ${n.nombre.toLowerCase()}.`;if(n.tipo===`cantidad`&&!Number.isInteger(e))return`${n.nombre}: tiene que ser un número entero.`;if(n.min!==void 0&&e<n.min)return`${n.nombre}: como mínimo ${n.min}.`;if(n.max!==void 0&&e>n.max)return`${n.nombre}: como máximo ${n.max}.`}if(cr(e,t).some(e=>e.max.some((t,n)=>t-e.min[n]<=0)))return`Con esas medidas no entran las piezas. Probá con menos estantes, cajones o divisiones, o un mueble más grande.`;let n=ar(e,t,ir(t));return n<5?`Quedan huecos de ${String(v(n)).replace(`.`,`,`)} cm. Probá con menos estantes, cajones o divisiones, o un mueble más grande.`:null}function ir(e){return fn(String(e.material))?.espesor??1.8}function ar(e,t,n){let r=tr(t,`ancho`),i=tr(t,`alto`)-tr(t,`zocalo`),a=tr(t,`divisiones`),o=(r-2*n-a*n)/(a+1),s=tr(t,`estantes`),c=(i-2*n-s*n)/(s+1);return e.id===`cajonera`?Math.min(o,(i-Un*2)/tr(t,`cajones`)-4):Math.min(o,c)}function or(e){return Math.floor(v(e*20,1e-4))/20}function sr(e,t,n,r,i,a,o,s){if(t<=0)return[];let c=or((r-2*Un-(t-1)*Wn)/t),l=[];for(let r=0;r<t;r++){let t=n+Un+r*(c+Wn);l.push({nombre:e,min:[t,-o,i+Un],max:[t+c,0,i+a-Un],material:s})}return l}function cr(e,t){let n=tr(t,`ancho`),r=tr(t,`alto`),i=tr(t,`prof`),a=tr(t,`zocalo`),o=String(t.material),s=ir(t),c=fn(Hn).espesor,l=e.id!==`estanteria`||tr(t,`fondo`)>0,u=l?i-c:i,d=[],f=(e,t,n,r=o)=>d.push({nombre:e,min:t,max:n,material:r}),p=(e,t,n)=>d.push({nombre:In(e).nombre,min:t,max:n,material:``,herraje:e}),m=e.id===`bajomesada`||e.id===`placard`,h=m?0:a;f(`Lateral`,[0,0,h],[s,u,r]),f(`Lateral`,[n-s,0,h],[n,u,r]),f(`Piso`,[s,0,a],[n-s,u,a+s]),e.id===`bajomesada`?(f(`Travesaño`,[s,0,r-s],[n-s,10,r]),f(`Travesaño`,[s,u-10,r-s],[n-s,u,r])):f(`Techo`,[s,0,r-s],[n-s,u,r]),a>0&&(m?f(`Zócalo`,[s,3,0],[n-s,3+s,a]):f(`Zócalo`,[0,3,0],[n,3+s,a])),l&&f(`Fondo`,[0,u,h],[n,i,r],Hn);let g=a+s,_=r-s;if(e.id===`cajonera`){let e=tr(t,`cajones`),i=or((r-a-2*Un-(e-1)*Wn)/e),o=n-2*s-2*Gn,l=Math.floor((u-2)/5)*5;for(let t=0;t<e;t++){let e=a+Un+t*(i+Wn);f(`Frente de cajón`,[Un,-s,e],[n-Un,0,e+i]);let r=e+i/2;p(`manija`,[n/2-6,-s-2.5,r-.6],[n/2+6,-s,r+.6]),p(`corredera`,[s,0,e+3],[s+Gn,l,e+6.5]),p(`corredera`,[n-s-Gn,0,e+3],[n-s,l,e+6.5]);let u=e+2,d=i-4,m=s+Gn;f(`Lateral de cajón`,[m,0,u+c],[m+s,l,u+d]),f(`Lateral de cajón`,[m+o-s,0,u+c],[m+o,l,u+d]),f(`Contrafrente de cajón`,[m+s,0,u+c],[m+o-s,s,u+d]),f(`Contrafrente de cajón`,[m+s,l-s,u+c],[m+o-s,l,u+d]),f(`Piso de cajón`,[m,0,u],[m+o,l,u+c],Hn)}return d}let v=e.id===`placard`?tr(t,`divisiones`):0,y=(n-2*s-v*s)/(v+1),b=[];for(let e=0;e<=v;e++){let t=s+e*(y+s);b.push([t,t+y]),e<v&&f(`División`,[t+y,0,g],[t+y+s,u,_])}let x=tr(t,`estantes`),S=(_-g-x*s)/(x+1);for(let[e,t]of b)for(let n=0;n<x;n++){let r=g+(n+1)*S+n*s;f(`Estante`,[e,1,r],[t,u,r+s])}if(e.id!==`estanteria`){let i=sr(`Puerta`,tr(t,`puertas`),0,n,a,r-a,s,o);d.push(...i),i.forEach((t,n)=>d.push(...lr(t,n<i.length/2?-1:1,e.id,s)))}if(e.id===`alacena`&&(p(`escuadra`,[s+2,u-1,r-6],[s+6,u,r-2]),p(`escuadra`,[n-s-6,u-1,r-6],[n-s-2,u,r-2])),e.id===`estanteria`||e.id===`alacena`||e.id===`placard`||e.id===`bajomesada`)for(let e of d.filter(e=>e.nombre===`Estante`))for(let t of[e.min[0],e.max[0]-1])for(let n of[e.min[1]+4,e.max[1]-5])p(`soporte`,[t,n,e.min[2]-1],[t+1,n+1,e.min[2]]);return d}function lr(e,t,n,r){let i=[],a=Vn(e.max[2]-e.min[2]),o=e.min[2]+10,s=e.max[2]-10,c=t<0?e.min[0]+1:e.max[0]-6,l=In(`bisagra`).nombre;for(let e=0;e<a;e++){let t=a===1?(o+s)/2:o+e*(s-o)/(a-1);i.push({nombre:l,min:[c,0,t-2.5],max:[c+5,1.2,t+2.5],material:``,herraje:`bisagra`})}let u=n===`alacena`?e.min[2]+10:n===`bajomesada`?e.max[2]-10:Math.min(Math.max(100,e.min[2]+10),e.max[2]-10),d=t<0?e.max[0]-4:e.min[0]+2.8;return i.push({nombre:In(`manija`).nombre,min:[d,-r-2.5,u-6],max:[d+1.2,-r,u+6],material:``,herraje:`manija`}),i}function ur(e,t,n,r){let i=er(e);if(!i)return[];let a=nr(i,t),o={id:e,valores:a};return cr(i,a).map(e=>{if(e.herraje){let t=In(e.herraje);return{...Qt([e.min[0]+n[0],e.min[1]+n[1],e.min[2]+n[2]],[e.max[0]+n[0],e.max[1]+n[1],e.max[2]+n[2]],e.nombre,t.color),herraje:t.id,mueble:r,plantilla:o}}let t=fn(e.material);return dr({...Qt([e.min[0]+n[0],e.min[1]+n[1],e.min[2]+n[2]],[e.max[0]+n[0],e.max[1]+n[1],e.max[2]+n[2]],e.nombre,t.color,t.id),mueble:r,plantilla:o},e.min[1])})}function dr(e,t){switch(e.nombre){case`Puerta`:case`Frente de cajón`:return{...e,tapacanto:[...Tn]};case`Lateral`:case`Piso`:case`Techo`:case`Estante`:case`División`:return Pn(e,[[1,-1]]);case`Travesaño`:return t===0?Pn(e,[[1,-1]]):e;case`Lateral de cajón`:case`Contrafrente de cajón`:return Pn(e,[[2,1]]);default:return e}}function fr(e,t){let n=e.filter(e=>e.mueble===t),r=n[0]?.plantilla;return!r||n.some(e=>e.plantilla?.id!==r.id)?null:r}function pr(e,t,n){let r=fr(e,t);if(!r)return null;let i=e.filter(e=>e.mueble===t),a=gn(ur(r.id,r.valores,[0,0,0],t)).min,o=gn(i).min,s=[v(o[0]-a[0]),v(o[1]-a[1]),v(o[2]-a[2])];return ur(r.id,n,s,t)}function mr(e){if(!e||typeof e!=`object`)return;let t=e,n=er(typeof t.id==`string`?t.id:void 0);if(!n||!t.valores||typeof t.valores!=`object`)return;let r={};for(let[e,n]of Object.entries(t.valores))(typeof n==`number`&&Number.isFinite(n)||typeof n==`string`&&n.length<=40)&&(r[e]=n);return{id:n.id,valores:nr(n,r)}}var hr=200,gr=class{piezas=[];pasado=[];futuro=[];temporales=new Map;nuevasTemporales=[];oyentes=[];anclarPrimera=!1;constructor(e=[]){this.piezas=e.map($t)}todas(){return this.piezas}visibles(){return[...this.piezas.filter(e=>!e.oculta).map(e=>this.temporales.get(e.id)??e),...this.nuevasTemporales]}buscar(e){return this.piezas.find(t=>t.id===e)}alCambiar(e){this.oyentes.push(e)}avisar(){for(let e of this.oyentes)e()}cambiar(e){this.pasado.push(JSON.stringify(this.piezas)),this.pasado.length>hr&&this.pasado.shift(),this.futuro=[],this.piezas=e(this.piezas.map($t)).map(Zt),this.limpiarTemporal(!1),this.avisar()}agregar(...e){let t=this.anclarPrimera&&this.piezas.length===0;this.cambiar(n=>[...n,...t?e.map(e=>({...e,anclada:!0})):e])}reemplazar(...e){let t=new Map(e.map(e=>[e.id,e]));this.cambiar(e=>e.map(e=>t.get(e.id)??e))}quitar(...e){let t=new Set(e);this.cambiar(e=>e.filter(e=>!t.has(e.id)))}mueblesUsados(){return new Set(this.piezas.map(e=>e.mueble).filter(e=>!!e))}nombresUsados(){return new Set(this.piezas.map(e=>e.nombre))}puedeDeshacer(){return this.pasado.length>0}puedeRehacer(){return this.futuro.length>0}deshacer(){let e=this.pasado.pop();return e!==void 0&&(this.futuro.push(JSON.stringify(this.piezas)),this.piezas=JSON.parse(e),this.limpiarTemporal(!1),this.avisar(),!0)}rehacer(){let e=this.futuro.pop();return e!==void 0&&(this.pasado.push(JSON.stringify(this.piezas)),this.piezas=JSON.parse(e),this.limpiarTemporal(!1),this.avisar(),!0)}temporal(...e){for(let t of e)this.temporales.set(t.id,t);this.avisar()}temporalesNuevas(e){this.nuevasTemporales=e,this.avisar()}limpiarTemporal(e=!0){let t=this.temporales.size>0||this.nuevasTemporales.length>0;this.temporales.clear(),this.nuevasTemporales=[],e&&t&&this.avisar()}siguienteNombre(e=`Pieza`){let t=new Set(this.piezas.map(e=>e.nombre)),n=1;for(;t.has(`${e} ${n}`);)n++;return`${e} ${n}`}aJSON(){return JSON.stringify({formato:`taller-cad`,version:1,piezas:this.piezas},null,1)}cargarJSON(e,t=!0){let n=vr(e);return n?(t?this.cambiar(()=>n):(this.piezas=n.map(Zt),this.avisar()),!0):!1}};function _r(e){return Array.isArray(e)&&e.length===3&&e.every(e=>typeof e==`number`&&Number.isFinite(e))}function vr(e){try{let t=JSON.parse(e);if(!t||t.formato!==`taller-cad`||!Array.isArray(t.piezas))return null;let n=[];for(let e of t.piezas){if(typeof e.id!=`string`||!_r(e.min)||!_r(e.max))return null;let t=mr(e.plantilla),r=qt(e.perfil);n.push(Kt({...t?{plantilla:t}:{},...typeof e.herraje==`string`&&In(e.herraje)?{herraje:e.herraje}:{},...e.anclada===!0?{anclada:!0}:{},...e.oculta===!0?{oculta:!0}:{},...e.veta===0||e.veta===1||e.veta===2?{veta:e.veta}:{},...r?{perfil:r}:{},...ie(e.giro)?{giro:ie(e.giro)}:{},...Mn(e.tapacanto)?{tapacanto:Mn(e.tapacanto)}:{},...typeof e.material==`string`&&e.material.length<=40?{material:e.material}:{},...typeof e.mueble==`string`&&e.mueble.trim()?{mueble:e.mueble.slice(0,80)}:{},id:e.id,nombre:typeof e.nombre==`string`?e.nombre.slice(0,80):`Pieza`,min:e.min,max:e.max,color:typeof e.color==`string`&&/^#[0-9a-f]{6}$/i.test(e.color)?e.color:`#ece6d6`}))}return n}catch{return null}}var yr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},br={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xr=1e3,Sr=1001,Cr=1002,wr=1003,Tr=1004,Er=1005,Dr=1006,Or=1007,kr=1008,Ar=1009,jr=1010,Mr=1011,Nr=1012,Pr=1013,Fr=1014,Ir=1015,Lr=1016,Rr=1017,zr=1018,Br=1020,Vr=35902,Hr=35899,Ur=1021,Wr=1022,Gr=1023,Kr=1026,qr=1027,Jr=1028,Yr=1029,Xr=1030,Zr=1031,Qr=1033,$r=33776,ei=33777,ti=33778,ni=33779,ri=35840,ii=35841,ai=35842,oi=35843,si=36196,ci=37492,li=37496,ui=37488,di=37489,fi=37490,pi=37491,mi=37808,hi=37809,gi=37810,_i=37811,vi=37812,yi=37813,bi=37814,xi=37815,Si=37816,Ci=37817,wi=37818,Ti=37819,Ei=37820,Di=37821,Oi=36492,ki=36494,Ai=36495,ji=36283,Mi=36284,Ni=36285,Pi=36286,Fi=2300,Ii=2301,Li=2302,Ri=2303,zi=2400,Bi=2401,Vi=2402,Hi=3200,Ui=`srgb`,Wi=`srgb-linear`,Gi=`linear`,Ki=`srgb`,qi=7680,Ji=35044,Yi=2e3;function Xi(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Zi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function $i(){let e=Qi(`canvas`);return e.style.display=`block`,e}var ea={};function ta(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function na(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=na(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=na(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ra(...e){let t=e.join(` `);t in ea||(ea[t]=!0,R(...e))}function ia(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var aa={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},oa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sa=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ca=1234567,la=Math.PI/180,ua=180/Math.PI;function da(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sa[e&255]+sa[e>>8&255]+sa[e>>16&255]+sa[e>>24&255]+`-`+sa[t&255]+sa[t>>8&255]+`-`+sa[t>>16&15|64]+sa[t>>24&255]+`-`+sa[n&63|128]+sa[n>>8&255]+`-`+sa[n>>16&255]+sa[n>>24&255]+sa[r&255]+sa[r>>8&255]+sa[r>>16&255]+sa[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function fa(e,t){return(e%t+t)%t}function pa(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ma(e,t,n){return e===t?0:(n-e)/(t-e)}function ha(e,t,n){return(1-n)*e+n*t}function ga(e,t,n,r){return ha(e,t,1-Math.exp(-n*r))}function _a(e,t=1){return t-Math.abs(fa(e,t*2)-t)}function va(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ya(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ba(e,t){return e+Math.floor(Math.random()*(t-e+1))}function xa(e,t){return e+Math.random()*(t-e)}function Sa(e){return e*(.5-Math.random())}function Ca(e){e!==void 0&&(ca=e);let t=ca+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wa(e){return e*la}function Ta(e){return e*ua}function Ea(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Da(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Oa(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ka(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Aa(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ja(e,t){if(t.constructor===Float32Array)return e;let n=Aa(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ma(e,t){if(t.constructor===Float32Array)return e;let n=Aa(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Na={DEG2RAD:la,RAD2DEG:ua,generateUUID:da,clamp:B,euclideanModulo:fa,mapLinear:pa,inverseLerp:ma,lerp:ha,damp:ga,pingpong:_a,smoothstep:va,smootherstep:ya,randInt:ba,randFloat:xa,randFloatSpread:Sa,seededRandom:Ca,degToRad:wa,radToDeg:Ta,isPowerOfTwo:Ea,ceilPowerOfTwo:Da,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:ka,normalize:Ma,denormalize:ja},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ia.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ia.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new H,Ia=new Pa,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ra(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(La.makeScale(e,t)),this}rotate(e){return ra(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(La.makeRotation(-e)),this}translate(e,t){return ra(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},La=new U,Ra=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),za=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ba(){let e={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Va(e.r),e.g=Va(e.g),e.b=Va(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ha(e.r),e.g=Ha(e.g),e.b=Ha(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Gi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Wi]:{primaries:t,whitePoint:r,transfer:Gi,toXYZ:Ra,fromXYZ:za,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:t,whitePoint:r,transfer:Ki,toXYZ:Ra,fromXYZ:za,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),e}var W=Ba();function Va(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ha(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ua,Wa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ua===void 0&&(Ua=Qi(`canvas`)),Ua.width=e.width,Ua.height=e.height;let t=Ua.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ua}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Qi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Va(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Va(t[e]/255)*255):t[e]=Va(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ga=0,Ka=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=da(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qa(r[t].image)):e.push(qa(r[t]))}else e=qa(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qa(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Ja=0,Ya=new H,Xa=class e extends oa{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Sr,i=Sr,a=Dr,o=kr,s=Gr,c=Ar,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ja++}),this.uuid=da(),this.name=``,this.source=new Ka(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x-=Math.floor(e.x);break;case Sr:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y-=Math.floor(e.y);break;case Sr:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xa.DEFAULT_IMAGE=null,Xa.DEFAULT_MAPPING=300,Xa.DEFAULT_ANISOTROPY=1;var Za=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends oa{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Za(0,0,e,t),this.scissorTest=!1,this.viewport=new Za(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Xa({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ka(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},$a=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends Xa{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wr,this.minFilter=wr,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},to=class extends Xa{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wr,this.minFilter=wr,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},no=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),i=1/ro.setFromMatrixColumn(e,1).length(),a=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ao,e,oo)}lookAt(e,t,n){let r=this.elements;return lo.subVectors(e,t),lo.lengthSq()===0&&(lo.z=1),lo.normalize(),so.crossVectors(n,lo),so.lengthSq()===0&&(Math.abs(n.z)===1?lo.x+=1e-4:lo.z+=1e-4,lo.normalize(),so.crossVectors(n,lo)),so.normalize(),co.crossVectors(lo,so),r[0]=so.x,r[4]=co.x,r[8]=lo.x,r[1]=so.y,r[5]=co.y,r[9]=lo.y,r[2]=so.z,r[6]=co.z,r[10]=lo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ro.set(r[0],r[1],r[2]).length(),o=ro.set(r[4],r[5],r[6]).length(),s=ro.set(r[8],r[9],r[10]).length();i<0&&(a=-a),io.copy(this);let c=1/a,l=1/o,u=1/s;return io.elements[0]*=c,io.elements[1]*=c,io.elements[2]*=c,io.elements[4]*=l,io.elements[5]*=l,io.elements[6]*=l,io.elements[8]*=u,io.elements[9]*=u,io.elements[10]*=u,t.setFromRotationMatrix(io),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Yi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Yi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ro=new H,io=new no,ao=new H(0,0,0),oo=new H(1,1,1),so=new H,co=new H,lo=new H,uo=new no,fo=new Pa,po=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fo.setFromEuler(this),this.setFromQuaternion(fo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};po.DEFAULT_ORDER=`XYZ`;var mo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ho=0,go=new H,_o=new Pa,vo=new no,yo=new H,bo=new H,xo=new H,So=new Pa,Co=new H(1,0,0),wo=new H(0,1,0),To=new H(0,0,1),Eo={type:`added`},Do={type:`removed`},Oo={type:`childadded`,child:null},ko={type:`childremoved`,child:null},Ao=class e extends oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=da(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new po,r=new Pa,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new no},normalMatrix:{value:new U}}),this.matrix=new no,this.matrixWorld=new no,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(Co,e)}rotateY(e){return this.rotateOnAxis(wo,e)}rotateZ(e){return this.rotateOnAxis(To,e)}translateOnAxis(e,t){return go.copy(e).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Co,e)}translateY(e){return this.translateOnAxis(wo,e)}translateZ(e){return this.translateOnAxis(To,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vo.lookAt(bo,yo,this.up):vo.lookAt(yo,bo,this.up),this.quaternion.setFromRotationMatrix(vo),r&&(vo.extractRotation(r.matrixWorld),_o.setFromRotationMatrix(vo),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eo),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Do),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vo.multiply(e.parent.matrixWorld)),e.applyMatrix4(vo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eo),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,xo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,So,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Ao.DEFAULT_UP=new H(0,1,0),Ao.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ao.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jo=class extends Ao{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Mo={type:`move`},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Po={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Fo={h:0,s:0,l:0},Io={h:0,s:0,l:0};function Lo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=fa(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Lo(i,r,e+1/3),this.g=Lo(i,r,e),this.b=Lo(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=Ui){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ui){let n=Po[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ui){return W.workingToColorSpace(Ro.copy(this),e),Math.round(B(Ro.r*255,0,255))*65536+Math.round(B(Ro.g*255,0,255))*256+Math.round(B(Ro.b*255,0,255))}getHexString(e=Ui){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace(Ro.copy(this),t);let n=Ro.r,r=Ro.g,i=Ro.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace(Ro.copy(this),t),e.r=Ro.r,e.g=Ro.g,e.b=Ro.b,e}getStyle(e=Ui){W.workingToColorSpace(Ro.copy(this),e);let t=Ro.r,n=Ro.g,r=Ro.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Fo),this.setHSL(Fo.h+e,Fo.s+t,Fo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fo),e.getHSL(Io);let n=ha(Fo.h,Io.h,t),r=ha(Fo.s,Io.s,t),i=ha(Fo.l,Io.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ro=new G;G.NAMES=Po;var zo=class extends Ao{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new po,this.environmentIntensity=1,this.environmentRotation=new po,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bo=new H,Vo=new H,Ho=new H,Uo=new H,Wo=new H,Go=new H,Ko=new H,qo=new H,Jo=new H,Yo=new H,Xo=new Za,Zo=new Za,Qo=new Za,$o=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bo.subVectors(e,t),r.cross(Bo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Bo.subVectors(r,t),Vo.subVectors(n,t),Ho.subVectors(e,t);let a=Bo.dot(Bo),o=Bo.dot(Vo),s=Bo.dot(Ho),c=Vo.dot(Vo),l=Vo.dot(Ho),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Uo)!==null&&Uo.x>=0&&Uo.y>=0&&Uo.x+Uo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Uo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Uo.x),s.addScaledVector(a,Uo.y),s.addScaledVector(o,Uo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Xo.setScalar(0),Zo.setScalar(0),Qo.setScalar(0),Xo.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),Qo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xo,i.x),a.addScaledVector(Zo,i.y),a.addScaledVector(Qo,i.z),a}static isFrontFacing(e,t,n,r){return Bo.subVectors(n,t),Vo.subVectors(e,t),Bo.cross(Vo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bo.subVectors(this.c,this.b),Vo.subVectors(this.a,this.b),Bo.cross(Vo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Wo.subVectors(r,n),Go.subVectors(i,n),qo.subVectors(e,n);let s=Wo.dot(qo),c=Go.dot(qo);if(s<=0&&c<=0)return t.copy(n);Jo.subVectors(e,r);let l=Wo.dot(Jo),u=Go.dot(Jo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Wo,a);Yo.subVectors(e,i);let f=Wo.dot(Yo),p=Go.dot(Yo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Go,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ko.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ko,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Wo,a).addScaledVector(Go,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},es=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ns.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ns.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ns.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ns):ns.fromBufferAttribute(r,t),ns.applyMatrix4(e.matrixWorld),this.expandByPoint(ns);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rs.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rs.copy(e.boundingBox)),rs.applyMatrix4(e.matrixWorld),this.union(rs)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ns),ns.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),ds.subVectors(this.max,us),is.subVectors(e.a,us),as.subVectors(e.b,us),os.subVectors(e.c,us),ss.subVectors(as,is),cs.subVectors(os,as),ls.subVectors(is,os);let t=[0,-ss.z,ss.y,0,-cs.z,cs.y,0,-ls.z,ls.y,ss.z,0,-ss.x,cs.z,0,-cs.x,ls.z,0,-ls.x,-ss.y,ss.x,0,-cs.y,cs.x,0,-ls.y,ls.x,0];return!ms(t,is,as,os,ds)||(t=[1,0,0,0,1,0,0,0,1],!ms(t,is,as,os,ds))?!1:(fs.crossVectors(ss,cs),t=[fs.x,fs.y,fs.z],ms(t,is,as,os,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ns).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ns).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new H,new H,new H,new H,new H,new H,new H,new H],ns=new H,rs=new es,is=new H,as=new H,os=new H,ss=new H,cs=new H,ls=new H,us=new H,ds=new H,fs=new H,ps=new H;function ms(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ps.fromArray(e,a);let o=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),s=t.dot(ps),c=n.dot(ps),l=r.dot(ps);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hs=new H,gs=new V,_s=0,vs=class extends oa{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_s++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ji,this.updateRanges=[],this.gpuType=Ir,this.version=0,this._normalizationScale=e===void 0?void 0:Aa(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix3(e),this.setXY(t,gs.x,gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix3(e),this.setXYZ(t,hs.x,hs.y,hs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix4(e),this.setXYZ(t,hs.x,hs.y,hs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyNormalMatrix(e),this.setXYZ(t,hs.x,hs.y,hs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.transformDirection(e),this.setXYZ(t,hs.x,hs.y,hs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ja(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ma(e,this.array):Math.round(e*t)}},ys=class extends vs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bs=class extends vs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xs=class extends vs{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ss=new es,Cs=new H,ws=new H,Ts=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ss.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(ws)),this.expandByPoint(Cs.copy(e.center).sub(ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Es=0,Ds=new no,Os=new Ao,ks=new H,As=new es,js=new es,Ms=new H,Ns=class e extends oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Es++}),this.uuid=da(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Xi(e)?bs:ys)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ds.makeRotationFromQuaternion(e),this.applyMatrix4(Ds),this}rotateX(e){return Ds.makeRotationX(e),this.applyMatrix4(Ds),this}rotateY(e){return Ds.makeRotationY(e),this.applyMatrix4(Ds),this}rotateZ(e){return Ds.makeRotationZ(e),this.applyMatrix4(Ds),this}translate(e,t,n){return Ds.makeTranslation(e,t,n),this.applyMatrix4(Ds),this}scale(e,t,n){return Ds.makeScale(e,t,n),this.applyMatrix4(Ds),this}lookAt(e){return Os.lookAt(e),Os.updateMatrix(),this.applyMatrix4(Os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];As.setFromBufferAttribute(n),this.morphTargetsRelative?(Ms.addVectors(this.boundingBox.min,As.min),this.boundingBox.expandByPoint(Ms),Ms.addVectors(this.boundingBox.max,As.max),this.boundingBox.expandByPoint(Ms)):(this.boundingBox.expandByPoint(As.min),this.boundingBox.expandByPoint(As.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(As.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];js.setFromBufferAttribute(n),this.morphTargetsRelative?(Ms.addVectors(As.min,js.min),As.expandByPoint(Ms),Ms.addVectors(As.max,js.max),As.expandByPoint(Ms)):(As.expandByPoint(js.min),As.expandByPoint(js.max))}As.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ms.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ms));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ms.fromBufferAttribute(a,t),o&&(ks.fromBufferAttribute(e,t),Ms.add(ks)),r=Math.max(r,n.distanceToSquared(Ms))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ms.fromBufferAttribute(e,t),Ms.normalize(),e.setXYZ(t,Ms.x,Ms.y,Ms.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vs(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ps=new H,Fs=new H,Is=new U,Ls=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ps.subVectors(n,t).cross(Fs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ps),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Is.getNormalMatrix(e),r=this.coplanarPoint(Ps).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rs=0,zs=class extends oa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rs++}),this.uuid=da(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ls().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Bs=new H,Vs=new H,Hs=new H,Us=new H,Ws=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bs.copy(this.origin).addScaledVector(this.direction,t),Bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vs.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(Vs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Hs),o=Us.dot(this.direction),s=-Us.dot(Hs),c=Us.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vs).addScaledVector(Hs,d),f}intersectSphere(e,t){if(e.radius<0)return null;Bs.subVectors(e.center,this.origin);let n=Bs.dot(this.direction),r=Bs.dot(Bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Bs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*M,ce=ee-ne*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gs=class extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new po,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ks=new no,qs=new Ws,Js=new Ts,Ys=new H,Xs=new H,Zs=new H,Qs=new H,$s=new H,ec=new H,tc=new H,nc=new H,rc=class extends Ao{constructor(e=new Ns,t=new Gs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ec.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&($s.fromBufferAttribute(s,e),a?ec.addScaledVector($s,r):ec.addScaledVector($s.sub(t),r))}t.add(ec)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(i),qs.copy(e.ray).recast(e.near),Js.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Js,Ys)===null||qs.origin.distanceToSquared(Ys)>(e.far-e.near)**2)||(Ks.copy(i).invert(),qs.copy(e.ray).applyMatrix4(Ks),(n.boundingBox===null||qs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ac(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ac(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ac(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ac(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ic(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;nc.copy(s),nc.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(nc);return l<n.near||l>n.far?null:{distance:l,point:nc.clone(),object:e}}function ac(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Xs),e.getVertexPosition(c,Zs),e.getVertexPosition(l,Qs);let u=ic(e,t,n,r,Xs,Zs,Qs,tc);if(u){let e=new H;$o.getBarycoord(tc,Xs,Zs,Qs,e),i&&(u.uv=$o.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=$o.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=$o.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};$o.getNormal(Xs,Zs,Qs,t.normal),u.face=t,u.barycoord=e}return u}var oc=class extends Xa{constructor(e=null,t=1,n=1,r,i,a,o,s,c=wr,l=wr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sc=new Ts,cc=new V(.5,.5),lc=new H,uc=class{constructor(e=new Ls,t=new Ls,n=new Ls,r=new Ls,i=new Ls,a=new Ls){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sc)}intersectsSprite(e){return sc.center.set(0,0,0),sc.radius=.7071067811865476+cc.distanceTo(e.center),sc.applyMatrix4(e.matrixWorld),this.intersectsSphere(sc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(lc.x=r.normal.x>0?e.max.x:e.min.x,lc.y=r.normal.y>0?e.max.y:e.min.y,lc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dc=new no,fc=class e{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new uc),n[e].setFromProjectionMatrix(dc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new uc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},pc=class extends zs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mc=new H,hc=new H,gc=new no,_c=new Ws,vc=new Ts,yc=new H,bc=new H,xc=class extends Ao{constructor(e=new Ns,t=new pc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)mc.fromBufferAttribute(t,e-1),hc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=mc.distanceTo(hc);e.setAttribute(`lineDistance`,new xs(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(r),vc.radius+=i,e.ray.intersectsSphere(vc)===!1)return;gc.copy(r).invert(),_c.copy(e.ray).applyMatrix4(gc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Sc(this,e,_c,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Sc(this,e,_c,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Sc(this,e,_c,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Sc(this,e,_c,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(mc.fromBufferAttribute(s,i),hc.fromBufferAttribute(s,a),n.distanceSqToSegment(mc,hc,yc,bc)>r)return;yc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(yc);if(!(c<t.near||c>t.far))return{distance:c,point:bc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Cc=new H,wc=new H,Tc=class extends xc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Cc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Cc.distanceTo(wc);e.setAttribute(`lineDistance`,new xs(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ec=class extends zs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dc=new no,Oc=new Ws,kc=new Ts,Ac=new H,jc=class extends Ao{constructor(e=new Ns,t=new Ec){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(r),kc.radius+=i,e.ray.intersectsSphere(kc)===!1)return;Dc.copy(r).invert(),Oc.copy(e.ray).applyMatrix4(Dc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ac.fromBufferAttribute(l,n),Mc(Ac,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ac.fromBufferAttribute(l,a),Mc(Ac,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Mc(e,t,n,r,i,a,o){let s=Oc.distanceSqToPoint(e);if(s<n){let n=new H;Oc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Nc=class extends Xa{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends Xa{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fc=class extends Xa{constructor(e,t,n=Fr,r,i,a,o=wr,s=wr,c,l=Kr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ic=class extends Fc{constructor(e,t=Fr,n=301,r,i,a=wr,o=wr,s,c=Kr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lc=class extends Xa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rc=class e extends Ns{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xs(c,3)),this.setAttribute(`normal`,new xs(l,3)),this.setAttribute(`uv`,new xs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zc=class e extends Ns{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new xs(a,3)),this.setAttribute(`normal`,new xs(o,3)),this.setAttribute(`uv`,new xs(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bc=new H,Vc=new H,Hc=new H,Uc=new $o,Wc=class extends Ns{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(la*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Uc;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Uc.getNormal(Hc),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Uc[c[e]],o=Uc[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Hc.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Hc.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Bc.fromBufferAttribute(a,t),Vc.fromBufferAttribute(a,n),d.push(Bc.x,Bc.y,Bc.z),d.push(Vc.x,Vc.y,Vc.z)}this.setAttribute(`position`,new xs(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new no;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kc=class extends Gc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qc=class extends Kc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Jc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Yc=new H,Xc=new H,Zc=new Jc,Qc=new Jc,$c=new Jc,el=class extends Gc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Xc.subVectors(r[0],r[1]).add(r[0]),c=Xc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Yc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Yc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Zc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Qc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),$c.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Zc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Qc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),$c.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Zc.calc(s),Qc.calc(s),$c.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function nl(e,t){let n=1-e;return n*n*t}function rl(e,t){return 2*(1-e)*e*t}function il(e,t){return e*e*t}function al(e,t,n,r){return nl(e,t)+rl(e,n)+il(e,r)}function ol(e,t){let n=1-e;return n*n*n*t}function sl(e,t){let n=1-e;return 3*n*n*e*t}function cl(e,t){return 3*(1-e)*e*e*t}function ll(e,t){return e*e*e*t}function ul(e,t,n,r,i){return ol(e,t)+sl(e,n)+cl(e,r)+ll(e,i)}var dl=class extends Gc{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ul(e,r.x,i.x,a.x,o.x),ul(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Gc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ul(e,r.x,i.x,a.x,o.x),ul(e,r.y,i.y,a.y,o.y),ul(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Gc{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Gc{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Gc{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(al(e,r.x,i.x,a.x),al(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Gc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(al(e,r.x,i.x,a.x),al(e,r.y,i.y,a.y),al(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Gc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(tl(o,s.x,c.x,l.x,u.x),tl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:el,CubicBezierCurve:dl,CubicBezierCurve3:fl,EllipseCurve:Kc,LineCurve:pl,LineCurve3:ml,QuadraticBezierCurve:hl,QuadraticBezierCurve3:gl,SplineCurve:_l}),yl=class extends Gc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bl=class extends yl{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pl(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hl(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new dl(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _l([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Kc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class extends bl{constructor(e){super(e),this.uuid=da(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bl().fromJSON(n))}return this}};function Sl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cl(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Al(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tl(a,o,n,s,c,l,0),o}function Cl(e,t,n,r,i){let a;if(i===eu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Zl(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Zl(i/r|0,e[i],e[i+1],a);return a&&Ul(a,a.next)&&(Ql(a),a=a.next),a}function wl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ul(n,n.next)||Hl(n.prev,n,n.next)===0)){if(Ql(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Fl(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Dl(e,r,i,a):El(e))t.push(c.i,e.i,l.i),Ql(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ol(wl(e),t),Tl(e,t,n,r,i,a,2)):o===2&&kl(e,t,n,r,i,a):Tl(wl(e),t,n,r,i,a,1);break}}}function El(e){let t=e.prev,n=e,r=e.next;if(Hl(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Bl(i,s,a,c,o,l,m.x,m.y)&&Hl(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Dl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Hl(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ll(p,m,t,n,r),v=Ll(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Bl(s,u,c,d,l,f,y.x,y.y)&&Hl(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Bl(s,u,c,d,l,f,b.x,b.y)&&Hl(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Bl(s,u,c,d,l,f,y.x,y.y)&&Hl(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Bl(s,u,c,d,l,f,b.x,b.y)&&Hl(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ol(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ul(r,i)&&Wl(r,n,n.next,i)&&Jl(r,i)&&Jl(i,r)&&(t.push(r.i,n.i,i.i),Ql(n),Ql(n.next),n=e=i),n=n.next}while(n!==e);return wl(n)}function kl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Vl(o,e)){let s=Xl(o,e);o=wl(o,o.next),s=wl(s,s.next),Tl(o,t,n,r,i,a,0),Tl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Al(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Rl(o))}i.sort(jl);for(let e=0;e<i.length;e++)n=Ml(i[e],n);return n}function jl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ml(e,t){let n=Nl(e,t);if(!n)return t;let r=Xl(n,e);return wl(r,r.next),wl(n,n.next)}function Nl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ul(e,n))return n;do{if(Ul(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&zl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Jl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Pl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Pl(e,t){return Hl(e.prev,e,t.prev)<0&&Hl(t.next,e,e.next)<0}function Fl(e,t,n,r){let i=e;do i.z===0&&(i.z=Ll(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Il(i)}function Il(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ll(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Rl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function zl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Bl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&zl(e,t,n,r,i,a,o,s)}function Vl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ql(e,t)&&(Jl(e,t)&&Jl(t,e)&&Yl(e,t)&&(Hl(e.prev,e,t.prev)||Hl(e,t.prev,t))||Ul(e,t)&&Hl(e.prev,e,e.next)>0&&Hl(t.prev,t,t.next)>0)}function Hl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ul(e,t){return e.x===t.x&&e.y===t.y}function Wl(e,t,n,r){let i=Kl(Hl(e,t,n)),a=Kl(Hl(e,t,r)),o=Kl(Hl(n,r,e)),s=Kl(Hl(n,r,t));return!!(i!==a&&o!==s||i===0&&Gl(e,n,t)||a===0&&Gl(e,r,t)||o===0&&Gl(n,e,r)||s===0&&Gl(n,t,r))}function Gl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Kl(e){return e>0?1:e<0?-1:0}function ql(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Wl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Jl(e,t){return Hl(e.prev,e,e.next)<0?Hl(e,t,e.next)>=0&&Hl(e,e.prev,t)>=0:Hl(e,t,e.prev)<0||Hl(e,e.next,t)<0}function Yl(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Xl(e,t){let n=$l(e.i,e.x,e.y),r=$l(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Zl(e,t,n,r){let i=$l(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ql(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function $l(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function eu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var tu=class{static triangulate(e,t,n=2){return Sl(e,t,n)}},nu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ru(e),iu(n,e);let a=e.length;t.forEach(ru);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,iu(n,t[e]);let o=tu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ru(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function iu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var au=class e extends Ns{constructor(e=new xl([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new xs(r,3)),this.setAttribute(`uv`,new xs(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ou:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!nu.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];nu.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=nu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=nu.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return su(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vl[i.type]().fromJSON(i)),new e(r,t.options)}},ou={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function su(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var cu=class e extends Ns{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xs(p,3)),this.setAttribute(`normal`,new xs(m,3)),this.setAttribute(`uv`,new xs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},lu=class e extends Ns{constructor(e=new xl([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new xs(r,3)),this.setAttribute(`normal`,new xs(i,3)),this.setAttribute(`uv`,new xs(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;nu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];nu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=nu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return uu(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function uu(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function du(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pu(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fu(e){let t={};for(let n=0;n<e.length;n++){let r=du(e[n]);for(let e in r)t[e]=r[e]}return t}function pu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function hu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}var gu={clone:du,merge:fu},_u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yu=class extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_u,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=du(e.uniforms),this.uniformsGroups=mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Za().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new no().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bu=class extends yu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xu=class extends zs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new po,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Su=class extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Hi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cu=class extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wu=class extends pc{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Tu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Eu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Du=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ou=class extends Du{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zi,endingEnd:zi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bi:i=e,o=2*t-n;break;case Vi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Bi:a=e,s=2*n-t;break;case Vi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ku=class extends Du{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Au=class extends Du{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ju=class extends Du{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Pu(n,t,g,y,r);i[p]=Mu(x,o,_,b,m)}return i}};function Mu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Nu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Pu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Mu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Nu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Fu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tu(t,this.TimeBufferType),this.values=Tu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tu(e.times,Array),values:Tu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Eu(e.settings)&&(n.settings={inTangents:Tu(e.settings.inTangents,Array),outTangents:Tu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ju(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fi:t=this.InterpolantFactoryMethodDiscrete;break;case Ii:t=this.InterpolantFactoryMethodLinear;break;case Li:t=this.InterpolantFactoryMethodSmooth;break;case Ri:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fi;case this.InterpolantFactoryMethodLinear:return Ii;case this.InterpolantFactoryMethodSmooth:return Li;case this.InterpolantFactoryMethodBezier:return Ri}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Eu(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Eu(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Zi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Li,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Eu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Iu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Lu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Fu.prototype.ValueTypeName=``,Fu.prototype.TimeBufferType=Float32Array,Fu.prototype.ValueBufferType=Float32Array,Fu.prototype.DefaultInterpolation=Ii;var Ru=class extends Fu{constructor(e,t,n){super(e,t,n)}};Ru.prototype.ValueTypeName=`bool`,Ru.prototype.ValueBufferType=Array,Ru.prototype.DefaultInterpolation=Fi,Ru.prototype.InterpolantFactoryMethodLinear=void 0,Ru.prototype.InterpolantFactoryMethodSmooth=void 0;var zu=class extends Fu{constructor(e,t,n,r){super(e,t,n,r)}};zu.prototype.ValueTypeName=`color`;var Bu=class extends Fu{constructor(e,t,n,r){super(e,t,n,r)}};Bu.prototype.ValueTypeName=`number`;var Vu=class extends Du{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Pa.slerpFlat(i,0,a,c-o,a,c,s);return i}},Hu=class extends Fu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Vu(this.times,this.values,this.getValueSize(),e)}};Hu.prototype.ValueTypeName=`quaternion`,Hu.prototype.InterpolantFactoryMethodSmooth=void 0;var Uu=class extends Fu{constructor(e,t,n){super(e,t,n)}};Uu.prototype.ValueTypeName=`string`,Uu.prototype.ValueBufferType=Array,Uu.prototype.DefaultInterpolation=Fi,Uu.prototype.InterpolantFactoryMethodLinear=void 0,Uu.prototype.InterpolantFactoryMethodSmooth=void 0;var Wu=class extends Fu{constructor(e,t,n,r){super(e,t,n,r)}};Wu.prototype.ValueTypeName=`vector`;var Gu=class extends Ao{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ku=new no,qu=new H,Ju=new H,Yu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=Ar,this.map=null,this.mapPass=null,this.matrix=new no,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uc,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Za(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ku.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ku,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xu=new H,Zu=new Pa,Qu=new H,$u=class extends Ao{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new no,this.projectionMatrix=new no,this.projectionMatrixInverse=new no,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xu,Zu,Qu),Qu.x===1&&Qu.y===1&&Qu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xu,Zu,Qu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xu,Zu,Qu),Qu.x===1&&Qu.y===1&&Qu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xu,Zu,Qu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ed=new H,td=new V,nd=new V,rd=class extends $u{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ed.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ed.x,ed.y).multiplyScalar(-e/ed.z),ed.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ed.x,ed.y).multiplyScalar(-e/ed.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(la*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},id=class extends $u{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ad=class extends Yu{constructor(){super(new id(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},od=class extends Gu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ao.DEFAULT_UP),this.updateMatrix(),this.target=new Ao,this.shadow=new ad}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sd=class extends Gu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},cd=-90,ld=1,ud=class extends Ao{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rd(cd,ld,e,t);r.layers=this.layers,this.add(r);let i=new rd(cd,ld,e,t);i.layers=this.layers,this.add(i);let a=new rd(cd,ld,e,t);a.layers=this.layers,this.add(a);let o=new rd(cd,ld,e,t);o.layers=this.layers,this.add(o);let s=new rd(cd,ld,e,t);s.layers=this.layers,this.add(s);let c=new rd(cd,ld,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dd=class extends rd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fd=`\\[\\]\\.:\\/`,pd=RegExp(`[\\[\\]\\.:\\/]`,`g`),md=`[^\\[\\]\\.:\\/]`,hd=`[^`+fd.replace(`\\.`,``)+`]`,gd=`((?:WC+[\\/:])*)`.replace(`WC`,md),_d=`(WCOD+)?`.replace(`WCOD`,hd),vd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,md),yd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,md),bd=RegExp(`^`+gd+_d+vd+yd+`$`),xd=[`material`,`materials`,`bones`,`map`],Sd=class{constructor(e,t,n){let r=n||Cd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pd,``)}static parseTrackName(e){let t=bd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cd.Composite=Sd,Cd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cd.prototype.GetterByBindingType=[Cd.prototype._getValue_direct,Cd.prototype._getValue_array,Cd.prototype._getValue_arrayElement,Cd.prototype._getValue_toArray],Cd.prototype.SetterByBindingTypeAndVersioning=[[Cd.prototype._setValue_direct,Cd.prototype._setValue_direct_setNeedsUpdate,Cd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cd.prototype._setValue_array,Cd.prototype._setValue_array_setNeedsUpdate,Cd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cd.prototype._setValue_arrayElement,Cd.prototype._setValue_arrayElement_setNeedsUpdate,Cd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cd.prototype._setValue_fromArray,Cd.prototype._setValue_fromArray_setNeedsUpdate,Cd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wd=new no,Td=class{constructor(e,t,n=0,r=1/0){this.ray=new Ws(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(e,t=!0,n=[]){return Dd(e,this,n,t),n.sort(Ed),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Dd(e[r],this,n,t);return n.sort(Ed),n}};function Ed(e,t){return e.distance-t.distance}function Dd(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Dd(r[e],t,n,!0)}}var Od=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=B(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(B(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var kd=class extends Tc{constructor(e=10,t=10,n=4473924,r=8947848){n=new G(n),r=new G(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new Ns;l.setAttribute(`position`,new xs(s,3)),l.setAttribute(`color`,new xs(c,3));let u=new pc({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ad=class extends oa{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function jd(e,t,n,r){let i=Md(r);switch(n){case Ur:return e*t;case Jr:case Yr:return e*t/i.components*i.byteLength;case Xr:case Zr:return e*t*2/i.components*i.byteLength;case Wr:return e*t*3/i.components*i.byteLength;case Gr:case Qr:return e*t*4/i.components*i.byteLength;case $r:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ti:case ni:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ii:case oi:return Math.max(e,16)*Math.max(t,8)/4;case ri:case ai:return Math.max(e,8)*Math.max(t,8)/2;case si:case ci:case ui:case di:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case li:case fi:case pi:case mi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case gi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _i:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case vi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case yi:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Si:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ci:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ti:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ei:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Di:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Oi:case ki:case Ai:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ji:case Mi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ni:case Pi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Md(e){switch(e){case Ar:case jr:return{byteLength:1,components:1};case Nr:case Mr:case Lr:return{byteLength:2,components:1};case Rr:case zr:return{byteLength:2,components:4};case Fr:case Pr:case Ir:return{byteLength:4,components:1};case Vr:case Hr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Nd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Pd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Fd={basic:{uniforms:fu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:fu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:fu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:fu([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:fu([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:fu([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:fu([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:fu([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:fu([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:fu([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:fu([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:fu([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:fu([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Fd.physical={uniforms:fu([Fd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var Id={r:0,b:0,g:0},Ld=new no,Rd=new U;Rd.set(-1,0,0,0,1,0,0,0,1);function zd(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new rc(new Rc(1,1,1),new yu({name:`BackgroundCubeMaterial`,uniforms:du(Fd.backgroundCube.uniforms),vertexShader:Fd.backgroundCube.vertexShader,fragmentShader:Fd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ld.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rd),l.material.toneMapped=W.getTransfer(i.colorSpace)!==Ki,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rc(new cu(2,2),new yu({name:`BackgroundMaterial`,uniforms:du(Fd.background.uniforms),vertexShader:Fd.background.vertexShader,fragmentShader:Fd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=W.getTransfer(i.colorSpace)!==Ki,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Id,hu(e)),n.buffers.color.setClear(Id.r,Id.g,Id.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Bd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Vd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Hd(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ud(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ls,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Wd=class extends $a{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Nc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rc(5,5,5),i=new yu({name:`CubemapFromEquirect`,uniforms:du(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Dr),new ud(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Gd=256,Kd=3,qd=20,Jd=256,Yd=16,Xd=3,Zd=new H,Qd=new G,$d=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ud(1,10,null),this._boxMesh=new rc(new Rc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Zd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Qd));let h=new ud(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gd,Oa(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ef(e,!1,!1),n=Math.log2(e)-Kd;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nf(),this._integrationMaterial=rf());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Yd);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Xd)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Jd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=af());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ef(e,t,n){return new Wd(e,{minFilter:kr,generateMipmaps:t,type:Lr,colorSpace:Wi,depthBuffer:n})}function tf(e,t,n){return new yu({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function nf(){return tf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rf(){return tf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function af(){return tf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qd}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function of(){return tf(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sf(){return tf(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Wd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new $d(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new $d(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function lf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ra(`WebGLRenderer: `+e+` extension not supported.`),t}}}function uf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?bs:ys)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function df(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ff(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function pf(e,t,n){let r=new WeakMap,i=new Za;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new eo(h,p,m,u);g.type=Ir,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function mf(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var hf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gf(e,t,n,r,i,a){let o=new $a(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ns;u.setAttribute(`position`,new xs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xs([0,2,0,0,2,0],2));let d=new bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new rc(u,d),p=new id(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new $a(t,n,{type:Lr,depthBuffer:!1,stencilBuffer:!1}),c=new $a(t,n,{type:Lr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Fc(t,n),a===!0&&(l.format=qr,l.type=Br)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},W.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=hf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var _f=new Xa,vf=new Fc(1,1),yf=new Ic(1),bf=new eo,xf=new to,Sf=new Nc,Cf=[],wf=[],Tf=new Float32Array(16),Ef=new Float32Array(9),Df=new Float32Array(4);function Of(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Cf[i];if(a===void 0&&(a=new Float32Array(i),Cf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function kf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Af(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function jf(e,t){let n=wf[t];n===void 0&&(n=new Int32Array(t),wf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Mf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Nf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kf(n,t))return;e.uniform2fv(this.addr,t),Af(n,t)}}function Pf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(kf(n,t))return;e.uniform3fv(this.addr,t),Af(n,t)}}function Ff(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kf(n,t))return;e.uniform4fv(this.addr,t),Af(n,t)}}function If(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Af(n,t)}else{if(kf(n,r))return;Df.set(r),e.uniformMatrix2fv(this.addr,!1,Df),Af(n,r)}}function Lf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Af(n,t)}else{if(kf(n,r))return;Ef.set(r),e.uniformMatrix3fv(this.addr,!1,Ef),Af(n,r)}}function Rf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Af(n,t)}else{if(kf(n,r))return;Tf.set(r),e.uniformMatrix4fv(this.addr,!1,Tf),Af(n,r)}}function zf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Bf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kf(n,t))return;e.uniform2iv(this.addr,t),Af(n,t)}}function Vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(kf(n,t))return;e.uniform3iv(this.addr,t),Af(n,t)}}function Hf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kf(n,t))return;e.uniform4iv(this.addr,t),Af(n,t)}}function Uf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kf(n,t))return;e.uniform2uiv(this.addr,t),Af(n,t)}}function Gf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(kf(n,t))return;e.uniform3uiv(this.addr,t),Af(n,t)}}function Kf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kf(n,t))return;e.uniform4uiv(this.addr,t),Af(n,t)}}function qf(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Jf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?qf(vf):_f,n.setTexture2D(t||a,i)}function Yf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||xf,i)}function Xf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?qf(yf):Sf,n.setTextureCube(t||a,i)}function Zf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||bf,i)}function Qf(e){switch(e){case 5126:return Mf;case 35664:return Nf;case 35665:return Pf;case 35666:return Ff;case 35674:return If;case 35675:return Lf;case 35676:return Rf;case 5124:case 35670:return zf;case 35667:case 35671:return Bf;case 35668:case 35672:return Vf;case 35669:case 35673:return Hf;case 5125:return Uf;case 36294:return Wf;case 36295:return Gf;case 36296:return Kf;case 35678:case 36198:case 36298:case 36306:case 35682:return Jf;case 35679:case 36299:case 36307:return Yf;case 35680:case 36300:case 36308:case 36293:return Xf;case 36289:case 36303:case 36311:case 36292:return Zf}}function $f(e,t){e.uniform1fv(this.addr,t)}function ep(e,t){let n=Of(t,this.size,2);e.uniform2fv(this.addr,n)}function tp(e,t){let n=Of(t,this.size,3);e.uniform3fv(this.addr,n)}function np(e,t){let n=Of(t,this.size,4);e.uniform4fv(this.addr,n)}function rp(e,t){let n=Of(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ip(e,t){let n=Of(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ap(e,t){let n=Of(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function op(e,t){e.uniform1iv(this.addr,t)}function sp(e,t){e.uniform2iv(this.addr,t)}function cp(e,t){e.uniform3iv(this.addr,t)}function lp(e,t){e.uniform4iv(this.addr,t)}function up(e,t){e.uniform1uiv(this.addr,t)}function dp(e,t){e.uniform2uiv(this.addr,t)}function fp(e,t){e.uniform3uiv(this.addr,t)}function pp(e,t){e.uniform4uiv(this.addr,t)}function mp(e,t,n){let r=this.cache,i=t.length,a=jf(n,i);kf(r,a)||(e.uniform1iv(this.addr,a),Af(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?qf(vf):_f;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hp(e,t,n){let r=this.cache,i=t.length,a=jf(n,i);kf(r,a)||(e.uniform1iv(this.addr,a),Af(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||xf,a[e])}function gp(e,t,n){let r=this.cache,i=t.length,a=jf(n,i);kf(r,a)||(e.uniform1iv(this.addr,a),Af(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?qf(yf):Sf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _p(e,t,n){let r=this.cache,i=t.length,a=jf(n,i);kf(r,a)||(e.uniform1iv(this.addr,a),Af(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||bf,a[e])}function vp(e){switch(e){case 5126:return $f;case 35664:return ep;case 35665:return tp;case 35666:return np;case 35674:return rp;case 35675:return ip;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return sp;case 35668:case 35672:return cp;case 35669:case 35673:return lp;case 5125:return up;case 36294:return dp;case 36295:return fp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return _p}}var yp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qf(t.type)}},bp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vp(t.type)}},xp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sp=/(\w+)(\])?(\[|\.)?/g;function Cp(e,t){e.seq.push(t),e.map[t.id]=t}function wp(e,t,n){let r=e.name,i=r.length;for(Sp.lastIndex=0;;){let a=Sp.exec(r),o=Sp.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Cp(n,l===void 0?new yp(s,e,t):new bp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xp(s),Cp(n,e)),n=e}}}var Tp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wp(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ep(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Dp=37297,Op=0;function kp(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ap=new U;function jp(e){W._getMatrix(Ap,W.workingColorSpace,e);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case Gi:return[t,`LinearTransferOETF`];case Ki:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Mp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+kp(e.getShaderSource(t),r)}return i}function Np(e,t){let n=jp(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Pp={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Fp(e,t){let n=Pp[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ip=new H;function Lp(){return W.getLuminanceCoefficients(Ip),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ip.x.toFixed(4)}, ${Ip.y.toFixed(4)}, ${Ip.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Rp(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Vp).join(`
`)}function zp(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Bp(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Vp(e){return e!==``}function Hp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Up(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gp(e){return e.replace(Wp,Kp)}function Kp(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Gp(n)}var qp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(e){return e.replace(qp,Yp)}function Yp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Xp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Zp={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Qp(e){return Zp[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var $p={302:`ENVMAP_MODE_REFRACTION`};function em(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:$p[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var tm={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nm(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:tm[e.combine]||`ENVMAP_BLENDING_NONE`}function rm(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Qp(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=em(n),d=nm(n),f=Rp(n),p=zp(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vp).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vp).join(`
`),g.length>0&&(g+=`
`)):(h=[Xp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Vp).join(`
`),g=[Xp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:Fp(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Np(`linearToOutputTexel`,n.outputColorSpace),Lp(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Vp).join(`
`)),o=Gp(o),o=Hp(o,n),o=Up(o,n),s=Gp(s),s=Hp(s,n),s=Up(s,n),o=Jp(o),s=Jp(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ep(i,i.VERTEX_SHADER,v),x=Ep(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Mp(i,b,`vertex`),n=Mp(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Tp(i,m),w=Bp(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Dp)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Op++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var im=0,am=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new om(e),t.set(e,n)),n}},om=class{constructor(e){this.id=im++,this.code=e,this.usedTimes=0}};function sm(e){return e===1030||e===37490||e===36285}function cm(e,t,n,r,i,a){let o=new mo,s=new am,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Fd[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,Oe=!!i.specularColorMap,I=!!i.specularIntensityMap,L=ye&&!!i.transmissionMap,ke=ye&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:W.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Ie.length-1:null,envMapSize:re?Ie[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&sm(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:F,specularColorMap:Oe,specularIntensityMap:I,transmission:ye,transmissionMap:L,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&W.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&W.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Fd[t];n=gu.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new rm(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function lm(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function um(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fm(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||um),r.length>1&&r.sort(t||dm),i.length>1&&i.sort(t||dm)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function pm(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fm,e.set(t,[i])):n>=r.length?(i=new fm,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function mm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function hm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gm=0;function _m(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vm(e){let t=new mm,n=hm(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new no,o=new no;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_m);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gm++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ym(e){let t=new vm(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function bm(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ym(e),t.set(n,[a])):r>=i.length?(a=new ym(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cm=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],wm=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Tm=new no,Em=new H,Dm=new H;function Om(e,t,n){let r=new uc,i=new V,a=new V,o=new Za,s=new Su,c=new Cu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new yu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:xm,fragmentShader:Sm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ns;m.setAttribute(`position`,new vs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new rc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new $a(i.x,i.y,{format:Xr,type:Lr,minFilter:Dr,magFilter:Dr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Fc(i.x,i.y,Ir),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Kr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=wr,d.map.depthTexture.magFilter=wr}else l.isPointLight?(d.map=new Wd(i.x),d.map.depthTexture=new Ic(i.x,Fr)):(d.map=new $a(i.x,i.y),d.map.depthTexture=new Fc(i.x,i.y,Fr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Kr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Dr,d.map.depthTexture.magFilter=Dr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=wr,d.map.depthTexture.magFilter=wr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Em.setFromMatrixPosition(l.matrixWorld),e.position.copy(Em),Dm.copy(e.position),Dm.add(Cm[t]),e.up.copy(wm[t]),e.lookAt(Dm),e.updateMatrixWorld(),n.makeTranslation(-Em.x,-Em.y,-Em.z),Tm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Tm,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new $a(i.x,i.y,{format:Xr,type:Lr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function km(e,t){function n(){let t=!1,n=new Za,r=null,i=new Za(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=aa[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Za().fromArray(ie),se=new Za().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function P(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:F,texSubImage3D:Oe,compressedTexSubImage2D:I,compressedTexSubImage3D:L,scissor:Fe,viewport:Ie,reset:ze}}function Am(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Qi(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Gi:W.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[xr]:e.REPEAT,[Sr]:e.CLAMP_TO_EDGE,[Cr]:e.MIRRORED_REPEAT},ae={[wr]:e.NEAREST,[Tr]:e.NEAREST_MIPMAP_NEAREST,[Er]:e.NEAREST_MIPMAP_LINEAR,[Dr]:e.LINEAR,[Or]:e.LINEAR_MIPMAP_NEAREST,[kr]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===qr,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=jd(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=jd(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===qr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function jm(e,t){function n(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yu({vertexShader:Mm,fragmentShader:Nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rc(new cu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fm=class extends oa{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Pm,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new rd;T.viewport=new Za;let E=new rd;E.viewport=new Za;let D=[T,E],O=new dd,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new No,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new No,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new No,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?qr:Kr,a=_.stencil?Br:Fr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new $a(d.textureWidth,d.textureHeight,{format:Gr,type:Ar,depthTexture:new Fc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $a(f.framebufferWidth,f.framebufferHeight,{format:Gr,type:Ar,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ua*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new rd,o.layers.enable(n),o.viewport=new Za,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Lc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new Nd;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},Im=new no,Lm=new U;Lm.set(-1,0,0,0,1,0,0,0,1);function Rm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,hu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Lm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zm(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vm=null;function Hm(){return Vm===null&&(Vm=new oc(Bm,16,16,Xr,Lr),Vm.name=`DFG_LUT`,Vm.minFilter=Dr,Vm.magFilter=Dr,Vm.wrapS=Sr,Vm.wrapT=Sr,Vm.generateMipmaps=!1,Vm.needsUpdate=!0),Vm}var Um=class{constructor(e={}){let{canvas:t=$i(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ar}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Qr,Zr,Yr]),g=new Set([Ar,Fr,Nr,Br,Rr,zr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ui;let j=0,ee=0,M=null,te=-1,ne=null,N=new Za,re=new Za,ie=null,ae=new G(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Za(0,0,se,ce),pe=new Za(0,0,se,ce),me=!1,he=new uc,ge=new fc,_e=!1,ve=!1,ye=new no,be=new H,xe=new Za,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,De,F,Oe,I,L,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Je,!1),t.addEventListener(`webglcontextrestored`,Ye,!1),t.addEventListener(`webglcontextcreationerror`,Xe,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ke()}catch(e){throw t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),z(`WebGLRenderer: `+e.message),e}function Ke(){Ee=new lf(P),Ee.init(),Ue=new jm(P,Ee),De=new Hd(P,Ee,e,Ue),F=new km(P,Ee),De.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Oe=new ff(P),I=new lm,L=new Am(P,Ee,F,I,De,Ue,Oe),ke=new cf(T),Ae=new Pd(P),We=new Bd(P,Ae),je=new uf(P,Ae,Oe,We),Me=new mf(P,je,Ae,We,Oe),Be=new pf(P,De,L),Le=new Ud(I),Ne=new cm(T,ke,Ee,De,We,Le),Pe=new Rm(T,I),Fe=new pm,Ie=new bm(Ee),ze=new zd(T,ke,F,Me,p,s),Re=new Om(T,Me,De),Ge=new zm(P,Oe,De,F),Ve=new Vd(P,Ee,Oe),He=new df(P,Ee,Oe),Oe.programs=Ne.programs,T.capabilities=De,T.extensions=Ee,T.properties=I,T.renderLists=Fe,T.shadowMap=Re,T.state=F,T.info=Oe}m!==1009&&(w=new gf(m,t.width,t.height,o,r,i));let qe=new Fm(T,P);this.xr=qe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){qe.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(N.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ze.getClearColor(),r=ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),ze.dispose(),Fe.dispose(),Ie.dispose(),L.dispose(),I.dispose(),ke.dispose(),Me.dispose(),je.dispose(),We.dispose(),Ge.dispose(),Ne.dispose(),qe.dispose(),qe.removeEventListener(`sessionstart`,rt),qe.removeEventListener(`sessionend`,it),at.stop()};function Je(e){e.preventDefault(),ta(`WebGLRenderer: Context Lost.`),E=!0}function Ye(){ta(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=Re.enabled,n=Re.autoUpdate,r=Re.needsUpdate,i=Re.type;Ke(),Oe.autoReset=e,Re.enabled=t,Re.autoUpdate=n,Re.needsUpdate=r,Re.type=i}function Xe(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ze(e){let t=e.target;t.removeEventListener(`dispose`,Ze),Qe(t)}function Qe(e){$e(e),I.remove(e)}function $e(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ne.releaseProgram(e)}),e.isShaderMaterial&&Ne.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=gt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;We.setup(i,r,s,n,c);let h,g=Ve;if(c!==null&&(h=Ae.get(c),g=He,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ae.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Le.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ft(e,t,r),e.side=0,e.needsUpdate=!0,ft(e,t,r),e.side=2):ft(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ie.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),_e===!0&&Le.setGlobalState(this.clippingPlanes,t),D!==null&&Re.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];et(o,n,t,e),r.add(o)}else et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tt=null;function nt(e){tt&&tt(e)}function rt(){at.stop()}function it(){at.start()}let at=new Nd;at.setAnimationLoop(nt),typeof self<`u`&&at.setContext(self),this.setAnimationLoop=function(e){tt=e,qe.setAnimationLoop(e),e===null?at.stop():at.start()},qe.addEventListener(`sessionstart`,rt),qe.addEventListener(`sessionend`,it),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=qe.enabled===!0&&qe.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(t),t=qe.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ie.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Yi,t.reversedDepth),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),b=Fe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,qe.enabled===!0&&qe.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ot(e,t,-1/0,T.sortObjects)}ot(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Ce&&ze.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Le.beginShadows();let i=x.state.shadowsArray;if(Re.render(i,e,t),_e===!0&&Le.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ct(n,r,e,i[t]);Ce&&ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];st(b,e,n,n.viewport)}}else r.length>0&&ct(n,r,e,t),Ce&&ze.render(e),st(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),We.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&Le.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ot(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Me.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Me.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ot(i[e],t,n,r)}function st(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Le.setGlobalState(T.clippingPlanes,n),r&&F.viewport(N.copy(r)),i.length>0&&lt(i,t,n),a.length>0&&lt(a,t,n),o.length>0&&lt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new $a(1,1,{generateMipmaps:!0,type:e?Lr:Ar,minFilter:kr,samples:Math.max(4,De.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ze.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Le.setGlobalState(T.clippingPlanes,r),lt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ut(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function lt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ut(o,t,n,s,l,c)}}function ut(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ft(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ne.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ne.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ze),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ht(e,s),d}else s.uniforms=Ne.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ne.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Le.uniform),ht(e,s),r.needsLights=vt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=dt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function pt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ft(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Tp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ht(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gt(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:W.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;Le.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Le.numPlanes||v.numIntersection!==Le.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===dt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?pt(r,t,i,s,h):ft(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),De.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Be.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Hm()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&_t(j,k),a&&r.fog===!0&&Pe.refreshFogUniforms(j,a),Pe.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Tp.upload(P,mt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Tp.upload(P,mt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ge.update(n,w),Ge.bind(n,w)}}return w}function _t(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(N),F.scissor(re),F.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(N),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function yt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=De.textureFormatReadable(e.format),t.__typeReadable=De.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=yt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,Ue.convert(c),Ue.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=yt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,Ue.convert(l),Ue.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ia(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ue.convert(t.format),_=Ue.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),We.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}},Wm={type:`change`},Gm={type:`start`},Km={type:`end`},qm=new Ws,Jm=new Ls,Ym=Math.cos(70*Na.DEG2RAD),Xm=new H,Zm=2*Math.PI,Qm={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$m=1e-6,eh=class extends Ad{constructor(e,t=null){super(e,t),this.state=Qm.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:yr.ROTATE,MIDDLE:yr.DOLLY,RIGHT:yr.PAN},this.touches={ONE:br.ROTATE,TWO:br.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Pa,this._lastTargetPosition=new H,this._quat=new Pa().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Od,this._sphericalDelta=new Od,this._scale=1,this._panOffset=new H,this._rotateStart=new V,this._rotateEnd=new V,this._rotateDelta=new V,this._panStart=new V,this._panEnd=new V,this._panDelta=new V,this._dollyStart=new V,this._dollyEnd=new V,this._dollyDelta=new V,this._dollyDirection=new H,this._mouse=new V,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nh.bind(this),this._onPointerDown=th.bind(this),this._onPointerUp=rh.bind(this),this._onContextMenu=uh.bind(this),this._onMouseWheel=oh.bind(this),this._onKeyDown=sh.bind(this),this._onTouchStart=ch.bind(this),this._onTouchMove=lh.bind(this),this._onMouseDown=ih.bind(this),this._onMouseMove=ah.bind(this),this._interceptControlDown=dh.bind(this),this._interceptControlUp=fh.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Qm.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wm),this.update(),this.state=Qm.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Xm.copy(t).sub(this.target),Xm.applyQuaternion(this._quat),this._spherical.setFromVector3(Xm),this.autoRotate&&this.state===Qm.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Zm:n>Math.PI&&(n-=Zm),r<-Math.PI?r+=Zm:r>Math.PI&&(r-=Zm),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Xm.setFromSpherical(this._spherical),Xm.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xm),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Xm.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new H(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new H(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Xm.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(qm.origin.copy(this.object.position),qm.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qm.direction))<Ym?this.object.lookAt(this.target):(Jm.setFromNormalAndCoplanarPoint(this.object.up,this.target),qm.intersectPlane(Jm,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>$m||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$m||this._lastTargetPosition.distanceToSquared(this.target)>$m?(this.dispatchEvent(Wm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Zm/60/60*this.autoRotateSpeed:Zm/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xm.setFromMatrixColumn(t,0),Xm.multiplyScalar(-e),this._panOffset.add(Xm)}_panUp(e,t){this.screenSpacePanning===!0?Xm.setFromMatrixColumn(t,1):(Xm.setFromMatrixColumn(t,0),Xm.crossVectors(this.object.up,Xm)),Xm.multiplyScalar(e),this._panOffset.add(Xm)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Xm.copy(r).sub(this.target);let i=Xm.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zm*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zm*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zm*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zm*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new V,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function th(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function nh(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function rh(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Km),this.state=Qm.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ih(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case yr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Qm.DOLLY;break;case yr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Qm.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Qm.ROTATE}break;case yr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Qm.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Qm.PAN}break;default:this.state=Qm.NONE}this.state!==Qm.NONE&&this.dispatchEvent(Gm)}function ah(e){switch(this.state){case Qm.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Qm.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Qm.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function oh(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Qm.NONE&&(e.preventDefault(),this.dispatchEvent(Gm),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Km))}function sh(e){this.enabled!==!1&&this._handleKeyDown(e)}function ch(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case br.ROTATE:if(this.enableRotate===!1){this.state=Qm.NONE;break}this._handleTouchStartRotate(e),this.state=Qm.TOUCH_ROTATE;break;case br.PAN:if(this.enablePan===!1){this.state=Qm.NONE;break}this._handleTouchStartPan(e),this.state=Qm.TOUCH_PAN;break;default:this.state=Qm.NONE}break;case 2:switch(this.touches.TWO){case br.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Qm.TOUCH_DOLLY_PAN;break;case br.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Qm.TOUCH_DOLLY_ROTATE;break;default:this.state=Qm.NONE}break;default:this.state=Qm.NONE}this.state!==Qm.NONE&&this.dispatchEvent(Gm)}function lh(e){switch(this._trackPointer(e),this.state){case Qm.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Qm.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Qm.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Qm.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Qm.NONE}}function uh(e){this.enabled!==!1&&e.preventDefault()}function dh(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function fh(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function ph(e){return!!fn(e.material)?.veta&&!e.herraje}function mh(e){let t=g.map(t=>e.max[t]-e.min[t]),n=[...g].sort((e,n)=>t[n]-t[e]||e-n);return[n[0],n[1]]}function hh(e){if(!ph(e))return null;let[t,n]=mh(e);return e.veta===n?n:t}function gh(e){if(!ph(e))return``;let[t,n]=mh(e),r=t=>e.max[t]-e.min[t];return r(t)===r(n)?`largo`:hh(e)===n?`ancho`:`largo`}function _h(e){if(!ph(e))return e;let[t,n]=mh(e);return{...e,veta:hh(e)===n?t:n}}var vh=[`#d8333a`,`#2a9d3a`,`#2c5fd6`],yh={iso:[.55,-1,.75],arriba:[0,0,1],abajo:[0,0,-1],frente:[0,-1,0],atras:[0,1,0],derecha:[1,0,0],izquierda:[-1,0,0]},bh=35,xh=5e3,Sh=class{contenedor;lienzo;controles;camPersp;camOrto;camActiva;altoOrto=300;animacion=null;alDibujar=[];alCambiarProyeccion=[];renderer;escena=new zo;grupoPiezas=new jo;ayudas=new jo;guias=new jo;raycaster=new Td;materiales=new Map;materialesPlanos=new Map;bordeNormal=new pc({color:`#1d1d1d`});bordeSeleccion=new pc({color:`#1f6fd6`});materialCanto=new Gs({color:`#e07a2c`});materialAgujero=new Gs({color:`#2b2118`,side:2});materialCazoleta=new Gs({color:`#8b9098`,side:2});constructor(e){this.contenedor=e,this.renderer=new Um({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.lienzo=this.renderer.domElement,e.appendChild(this.lienzo),this.camPersp=new rd(bh,1,1,4e5),this.camOrto=new id(-1,1,1,-1,1,4e5);for(let e of[this.camPersp,this.camOrto])e.up.set(0,0,1);this.camPersp.position.set(260,-420,260),this.camActiva=this.camPersp,this.controles=new eh(this.camActiva,this.lienzo),this.controles.enableDamping=!1,this.controles.zoomToCursor=!0,this.controles.screenSpacePanning=!0,this.controles.mouseButtons={LEFT:null,MIDDLE:yr.ROTATE,RIGHT:yr.PAN},this.controles.touches={ONE:null,TWO:br.DOLLY_ROTATE},this.armarSuelo(),this.armarLuces(),this.escena.add(this.grupoPiezas,this.guias,this.ayudas),new ResizeObserver(()=>this.ajustarTamano()).observe(e),this.ajustarTamano(),this.renderer.setAnimationLoop(e=>{this.animar(e),this.renderer.render(this.escena,this.camActiva);for(let e of this.alDibujar)e()})}get camara(){return this.camActiva}cadaCuadro(e){this.alDibujar.push(e)}alCambiarLaProyeccion(e){this.alCambiarProyeccion.push(e)}ajustarTamano(){let e=this.contenedor.clientWidth||1,t=this.contenedor.clientHeight||1;this.renderer.setSize(e,t,!1),this.lienzo.style.width=`${e}px`,this.lienzo.style.height=`${t}px`,this.camPersp.aspect=e/t,this.camPersp.updateProjectionMatrix(),this.ajustarOrto()}ajustarOrto(){let e=(this.contenedor.clientWidth||1)/(this.contenedor.clientHeight||1),t=this.altoOrto/2;this.camOrto.left=-t*e,this.camOrto.right=t*e,this.camOrto.top=t,this.camOrto.bottom=-t,this.camOrto.updateProjectionMatrix()}esParalela(){return this.camActiva===this.camOrto}cambiarProyeccion(e){if(e===this.esParalela())return;let t=this.controles.target.clone(),n=this.camActiva.position.clone().sub(t).normalize(),r=Math.tan(Na.degToRad(bh/2));if(e){let e=this.camPersp.position.distanceTo(t);this.altoOrto=2*e*r,this.camOrto.zoom=1,this.camOrto.position.copy(t).addScaledVector(n,Math.max(e,xh)),this.camOrto.quaternion.copy(this.camPersp.quaternion),this.ajustarOrto(),this.camActiva=this.camOrto}else{let e=this.altoOrto/this.camOrto.zoom/2/r;this.camPersp.position.copy(t).addScaledVector(n,e),this.camPersp.quaternion.copy(this.camOrto.quaternion),this.camActiva=this.camPersp}this.controles.object=this.camActiva,this.controles.update();for(let t of this.alCambiarProyeccion)t(e)}irAVista(e,t=!0){let n=new H(...e).normalize();if(Math.abs(n.z)>.9999){let e=new V(n.x,n.y);e.lengthSq()<1e-12&&e.set(0,-1),e.normalize().multiplyScalar(.0015),n.set(e.x,e.y,Math.sign(n.z)).normalize()}let r=this.controles.target,i=this.camActiva.position.clone().sub(r),a=i.length();i.normalize();let o=new Pa().setFromUnitVectors(i,n);this.animacion={desde:i,q:o,t0:t?performance.now():-1e9,dist:a}}girarVista(e,t,n=!0,r=!1){let i=this.camActiva.position.clone().sub(this.controles.target).normalize(),a=Na.radToDeg(Math.atan2(i.y,i.x))+e,o=Na.radToDeg(Math.asin(Na.clamp(i.z,-1,1)))+t;r&&(e&&(a=Math.round(a/45)*45),t&&(o=Math.round(o/45)*45)),o=Na.clamp(o,-89.9,89.9);let s=Na.degToRad(a),c=Na.degToRad(o);this.irAVista([Math.cos(c)*Math.cos(s),Math.cos(c)*Math.sin(s),Math.sin(c)],n)}animar(e){let t=this.animacion;if(!t)return;let n=Math.min(1,(e-t.t0)/280),r=1-(1-n)**3,i=new Pa().slerp(t.q,r),a=t.desde.clone().applyQuaternion(i);this.camActiva.position.copy(this.controles.target).addScaledVector(a,t.dist),this.camActiva.lookAt(this.controles.target),n>=1&&(this.animacion=null,this.controles.update())}mundoPorPixel(e){let t=this.lienzo.clientHeight||1;return this.camActiva===this.camOrto?this.altoOrto/this.camOrto.zoom/t:2*this.camPersp.position.distanceTo(new H(...e))*Math.tan(Na.degToRad(bh/2))/t}armarSuelo(){let e=new kd(1e3,100,`#c9ced2`,`#d6dade`),t=new kd(1e3,10,`#b3b9be`,`#b3b9be`);for(let n of[e,t])n.rotation.x=Math.PI/2,n.position.z=-.08,n.material.transparent=!0,n.material.opacity=n===e?.55:.8,n.material.depthWrite=!1,this.escena.add(n);for(let e=0;e<3;e++){let t=new H;t.setComponent(e,5e4);let n=new xc(new Ns().setFromPoints([new H,t]),new pc({color:vh[e]})),r=new xc(new Ns().setFromPoints([new H,t.clone().negate()]),new wu({color:vh[e],dashSize:8,gapSize:6}));r.computeLineDistances(),this.escena.add(n,r)}}armarLuces(){this.escena.add(new sd(`#ffffff`,1.35));let e=new od(`#ffffff`,1.9);e.position.set(.45,-.9,1.3);let t=new od(`#ffffff`,.55);t.position.set(-1,.6,.4),this.escena.add(e,t)}material(e,t){let n=t?this.materialesPlanos:this.materiales,r=n.get(e);return r||(r=new xu({color:e,side:2,polygonOffset:!0,polygonOffsetFactor:t?-1:1,polygonOffsetUnits:t?-4:1}),n.set(e,r)),r}texturaMadera=null;materialesVeta=new Map;madera(){if(this.texturaMadera)return this.texturaMadera;let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.fillRect(0,0,512,512);let n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<90;e++){let e=r()*512,n=.6+r()*2.6,i=.06+r()*.16,a=2+r()*7,o=r()*Math.PI*2,s=1+Math.floor(r()*3);t.strokeStyle=`rgba(90, 55, 25, ${i})`,t.lineWidth=n,t.beginPath();for(let n=-8;n<=520;n+=8){let r=e+Math.sin(n/512*Math.PI*2*s+o)*a;n===-8?t.moveTo(n,r):t.lineTo(n,r)}t.stroke();for(let n of[-512,512]){t.beginPath();for(let r=-8;r<=520;r+=8){let i=e+n+Math.sin(r/512*Math.PI*2*s+o)*a;r===-8?t.moveTo(r,i):t.lineTo(r,i)}t.stroke()}}let i=new Pc(e);return i.wrapS=xr,i.wrapT=xr,i.colorSpace=Ui,i.anisotropy=4,this.texturaMadera=i,i}materialVeta(e){let t=this.materialesVeta.get(e);return t||(t=new xu({color:e,map:this.madera(),side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),this.materialesVeta.set(e,t)),t}sincronizar(e,t,n=[]){for(let e of[...this.grupoPiezas.children])this.grupoPiezas.remove(e),e.traverse(e=>{(e instanceof rc||e instanceof Tc)&&e.geometry.dispose()});for(let n of e){let e=tn(n),r=n.perfil?wh(n):e===null?new Rc(...en(n)):Ch(n,e),i=e===null?hh(n):null;i!==null&&Dh(r,i);let a=new rc(r,i===null?this.material(n.color,e!==null):this.materialVeta(n.color));a.position.set((n.min[0]+n.max[0])/2,(n.min[1]+n.max[1])/2,(n.min[2]+n.max[2])/2),n.giro&&a.rotateOnAxis(new H(...E(n.giro.eje)),Na.degToRad(n.giro.grados)),a.userData.id=n.id;let o=new Tc(new Wc(r,n.perfil?20:1),t.has(n.id)?this.bordeSeleccion:this.bordeNormal);if(o.raycast=()=>{},a.add(o),t.has(n.id)){let e=new rc(r,new Gs({color:`#3d7be0`,transparent:!0,opacity:.12,depthWrite:!1}));e.raycast=()=>{},a.add(e)}for(let e of n.perfil?[]:jn(n)){let t=new rc(new Rc(e.max[0]-e.min[0],e.max[1]-e.min[1],e.max[2]-e.min[2]),this.materialCanto);t.position.set((e.min[0]+e.max[0])/2-a.position.x,(e.min[1]+e.max[1])/2-a.position.y,(e.min[2]+e.max[2])/2-a.position.z),t.raycast=()=>{},a.add(t)}this.grupoPiezas.add(a)}let r=new H(0,0,1);for(let e of n){let t=new H;t.setComponent(e.normal,e.sentido);let n=new rc(new zc(e.diametro/2,e.diametro>1?28:16),e.tipo===`minifix`?this.materialCazoleta:this.materialAgujero);n.quaternion.setFromUnitVectors(r,t),n.position.set(...e.centro).addScaledVector(t,.03),n.raycast=()=>{},this.grupoPiezas.add(n)}}ndcDesdePx(e,t){let n=this.lienzo.getBoundingClientRect();return[(e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1]}rayo(e){this.raycaster.setFromCamera(new V(e[0],e[1]),this.camara);let t=this.raycaster.ray.origin,n=this.raycaster.ray.direction;return{origen:[t.x,t.y,t.z],dir:[n.x,n.y,n.z]}}tocar(e,t){let n=typeof t==`string`?new Set([t]):t??new Set;this.raycaster.setFromCamera(new V(e[0],e[1]),this.camara);let r=this.raycaster.intersectObjects(this.grupoPiezas.children,!1).filter(e=>e.face&&!n.has(e.object.userData.id));if(r.length===0)return null;let i=r[0];for(let e of r.slice(1)){if(e.distance-i.distance>.05)break;let t=e.object.geometry;(t instanceof cu||t.userData.plana)&&(i=e)}let a=i.face.normal,o=[Math.abs(a.x),Math.abs(a.y),Math.abs(a.z)],s=o.indexOf(Math.max(...o)),c=[a.x,a.y,a.z][s];return{id:i.object.userData.id,punto:[i.point.x,i.point.y,i.point.z],eje:s,lado:c>=0?1:-1}}interseccionPlano(e,t,n){let{origen:r,dir:i}=this.rayo(e);if(Math.abs(i[t])<1e-6)return null;let a=(n-r[t])/i[t];return a<0?null:[r[0]+i[0]*a,r[1]+i[1]*a,r[2]+i[2]*a]}aPantalla(e){let t=new H(...e).project(this.camara),n=this.lienzo.getBoundingClientRect();return{x:n.left+(t.x+1)/2*n.width,y:n.top+(1-t.y)/2*n.height,visible:t.z>-1&&t.z<1}}limpiarAyudas(){Th(this.ayudas)}marcador(e,t,n=11){let r=new jc(new Ns().setFromPoints([new H(...e)]),new Ec({color:t,size:n,sizeAttenuation:!1,depthTest:!1}));r.renderOrder=10,this.ayudas.add(r)}linea(e,t,n,r=!1,i=this.ayudas){let a=new xc(new Ns().setFromPoints([new H(...e),new H(...t)]),r?new wu({color:n,dashSize:3,gapSize:2,depthTest:!1,scale:1}):new pc({color:n,depthTest:!1}));r&&a.computeLineDistances(),a.renderOrder=9,i.add(a)}resaltarCara(e,t,n,r){let[i,a]=D(t),o=nn(e,t,n)+n*.05,s=Dt(e);if(s&&s.eje===t){let{puntos:e,triangulos:n}=zt(s.contorno,s.agujeros),r=[];for(let s of n){let n=[0,0,0];n[t]=o,n[i]=e[s][0],n[a]=e[s][1],r.push(...n)}this.agregarResaltado(r);return}let c=null;if(s){let[i]=D(s.eje),a=t===i?0:1,l=r?Oh(s,t,a,r):null;if(l)o=l.coord+n*.05,c=l.rango;else{let r=s.contorno.filter(r=>Math.abs(r[a]-nn(e,t,n))<1e-6).map(e=>e[1-a]);if(r.length<2)return;c=[Math.min(...r),Math.max(...r)]}}let l=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],u=t=>s&&c&&t!==s.eje?c:[e.min[t],e.max[t]],[d,f]=u(i),[p,m]=u(a),h=[[d,p],[f,p],[f,m],[d,m]];l.forEach((e,n)=>{e[t]=o,e[i]=h[n][0],e[a]=h[n][1]});let[g,_,v,y]=l;this.agregarResaltado([...g,..._,...v,...g,...v,...y])}agregarResaltado(e){let t=new Ns;t.setAttribute(`position`,new xs(e,3));let n=new rc(t,new Gs({color:`#2f6fe0`,transparent:!0,opacity:.35,side:2,depthWrite:!1}));n.renderOrder=8,this.ayudas.add(n)}agregarGuia(e,t){this.linea(e,t,`#333333`,!0,this.guias)}limpiarGuias(){Th(this.guias)}verTodo(e){let t=new es;if(e.length===0)t.set(new H(-100,-100,0),new H(200,200,150));else for(let n of e){let e=ne(n);t.expandByPoint(new H(...e.min)),t.expandByPoint(new H(...e.max))}let n=t.getCenter(new H),r=Math.max(t.getSize(new H).length()/2,20),i=r/Math.sin(Na.degToRad(bh/2))*1.05,a=this.camActiva.position.clone().sub(this.controles.target);a.lengthSq()<1e-6&&a.set(...yh.iso),a.normalize(),this.animacion=null,this.controles.target.copy(n),this.camActiva===this.camOrto?(this.altoOrto=r*2.2,this.camOrto.zoom=1,this.ajustarOrto(),this.camOrto.position.copy(n).addScaledVector(a,Math.max(i,xh))):this.camPersp.position.copy(n).addScaledVector(a,i),this.camActiva.lookAt(n),this.controles.update()}botonIzquierdo(e){this.controles.mouseButtons={...this.controles.mouseButtons,LEFT:e===`orbitar`?yr.ROTATE:e===`desplazar`?yr.PAN:null},this.controles.touches={...this.controles.touches,ONE:e===`orbitar`?br.ROTATE:e===`desplazar`?br.PAN:null}}};function Ch(e,t){let[n,r]=D(t),i=en(e),a=new cu(i[n],i[r]),o=new H().setComponent(n,1),s=new H().setComponent(r,1),c=new H().setComponent(t,1);return new H().crossVectors(o,s).dot(c)<0&&o.negate(),a.applyMatrix4(new no().makeBasis(o,s,c)),a}function wh(e){let t=e.perfil,[n,r]=D(t.eje),i=en(e),a=e=>e.map(([e,t])=>new V(e-i[n]/2,t-i[r]/2)),o=new xl(a(t.contorno));for(let e of t.agujeros??[])o.holes.push(new bl(a(e)));let s=i[t.eje],c;s>0?(c=new au(o,{depth:s,bevelEnabled:!1,curveSegments:1}),c.translate(0,0,-s/2)):(c=new lu(o,1),c.userData.plana=!0);let l=new H().setComponent(n,1),u=new H().setComponent(r,1);return c.applyMatrix4(new no().makeBasis(l,u,new H().crossVectors(l,u))),c}function Th(e){for(let t of[...e.children])e.remove(t),(t instanceof rc||t instanceof xc||t instanceof jc)&&(t.geometry.dispose(),t.material.dispose())}var Eh=45;function Dh(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=e.getAttribute(`uv`);for(let e=0;e<n.count;e++){let a=[n.getX(e),n.getY(e),n.getZ(e)],o=[Math.abs(r.getX(e)),Math.abs(r.getY(e)),Math.abs(r.getZ(e))],s=o.indexOf(Math.max(...o)),[c,l]=D(s),u=t===s?c:t,d=u===c?l:c;i.setXY(e,a[u]/Eh,a[d]/Eh)}i.needsUpdate=!0}function Oh(e,t,n,r){let[i,a]=D(e.eje),o=n===0?a:i,s=r[t],c=r[o];for(let t of[e.contorno,...e.agujeros])for(let e=0;e<t.length;e++){let r=t[e],i=t[(e+1)%t.length];if(Math.abs(r[n]-s)>.05||Math.abs(i[n]-s)>.05)continue;let a=Math.min(r[1-n],i[1-n]),o=Math.max(r[1-n],i[1-n]);if(!(c<a-.05||c>o+.05))return{coord:r[n],rango:[a,o]}}return null}var kh={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},Ah=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=Ah(e);r.appendChild(t)}),r},jh=(e,t={})=>Ah([`svg`,{...kh,...t},e]),Mh=[[`path`,{d:`M12 6v16`}],[`path`,{d:`m19 13 2-1a9 9 0 0 1-18 0l2 1`}],[`path`,{d:`M9 11h6`}],[`circle`,{cx:`12`,cy:`4`,r:`2`}]],Nh=[[`path`,{d:`m18 9-6-6-6 6`}],[`path`,{d:`M12 3v14`}],[`path`,{d:`M5 21h14`}]],Ph=[[`path`,{d:`M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z`}],[`path`,{d:`m7 16.5-4.74-2.85`}],[`path`,{d:`m7 16.5 5-3`}],[`path`,{d:`M7 16.5v5.17`}],[`path`,{d:`M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z`}],[`path`,{d:`m17 16.5-5-3`}],[`path`,{d:`m17 16.5 4.74-2.85`}],[`path`,{d:`M17 16.5v5.17`}],[`path`,{d:`M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z`}],[`path`,{d:`M12 8 7.26 5.15`}],[`path`,{d:`m12 8 4.74-2.85`}],[`path`,{d:`M12 13.5V8`}]],Fh=[[`rect`,{width:`16`,height:`20`,x:`4`,y:`2`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`6`,y2:`6`}],[`line`,{x1:`16`,x2:`16`,y1:`14`,y2:`18`}],[`path`,{d:`M16 10h.01`}],[`path`,{d:`M12 10h.01`}],[`path`,{d:`M8 10h.01`}],[`path`,{d:`M12 14h.01`}],[`path`,{d:`M8 14h.01`}],[`path`,{d:`M12 18h.01`}],[`path`,{d:`M8 18h.01`}]],Ih=[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`}],[`circle`,{cx:`12`,cy:`13`,r:`3`}]],Lh=[[`path`,{d:`m6 9 6 6 6-6`}]],Rh=[[`path`,{d:`m15 18-6-6 6-6`}]],zh=[[`path`,{d:`m9 18 6-6-6-6`}]],Bh=[[`path`,{d:`m18 15-6-6-6 6`}]],Vh=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`}],[`path`,{d:`M12 17h.01`}]],Hh=[[`circle`,{cx:`12`,cy:`12`,r:`10`}]],Uh=[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`}],[`path`,{d:`M12 11h4`}],[`path`,{d:`M12 16h4`}],[`path`,{d:`M8 11h.01`}],[`path`,{d:`M8 16h.01`}]],Wh=[[`path`,{d:`M10 2v2`}],[`path`,{d:`M14 2v2`}],[`path`,{d:`M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1`}],[`path`,{d:`M6 2v2`}]],Gh=[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`}]],Kh=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],qh=[[`path`,{d:`M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21`}],[`path`,{d:`m5.082 11.09 8.828 8.828`}]],Jh=[[`path`,{d:`m15 15 6 6`}],[`path`,{d:`m15 9 6-6`}],[`path`,{d:`M21 16v5h-5`}],[`path`,{d:`M21 8V3h-5`}],[`path`,{d:`M3 16v5h5`}],[`path`,{d:`m3 21 6-6`}],[`path`,{d:`M3 8V3h5`}],[`path`,{d:`M9 9 3 3`}]],Yh=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],Xh=[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`}],[`path`,{d:`m2 2 20 20`}]],Zh=[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],Qh=[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`}],[`path`,{d:`M9 15h6`}],[`path`,{d:`M12 18v-6`}]],$h=[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`}],[`path`,{d:`M10 9H8`}],[`path`,{d:`M16 13H8`}],[`path`,{d:`M16 17H8`}]],eg=[[`path`,{d:`m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`}]],tg=[[`path`,{d:`M3 7V5c0-1.1.9-2 2-2h2`}],[`path`,{d:`M17 3h2c1.1 0 2 .9 2 2v2`}],[`path`,{d:`M21 17v2c0 1.1-.9 2-2 2h-2`}],[`path`,{d:`M7 21H5c-1.1 0-2-.9-2-2v-2`}],[`rect`,{width:`7`,height:`5`,x:`7`,y:`7`,rx:`1`}],[`rect`,{width:`7`,height:`5`,x:`10`,y:`12`,rx:`1`}]],ng=[[`path`,{d:`M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2`}],[`path`,{d:`M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2`}],[`path`,{d:`M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8`}],[`path`,{d:`M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`}]],rg=[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],ig=[[`rect`,{width:`18`,height:`7`,x:`3`,y:`3`,rx:`1`}],[`rect`,{width:`9`,height:`7`,x:`3`,y:`14`,rx:`1`}],[`rect`,{width:`5`,height:`7`,x:`16`,y:`14`,rx:`1`}]],ag=[[`path`,{d:`m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13`}],[`path`,{d:`m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11`}],[`path`,{d:`m9 15 6-6`}]],og=[[`path`,{d:`M12 13V7`}],[`path`,{d:`m15 10-3 3-3-3`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`path`,{d:`M12 17v4`}],[`path`,{d:`M8 21h8`}]],sg=[[`path`,{d:`M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z`}]],cg=[[`path`,{d:`M12 2v20`}],[`path`,{d:`m15 19-3 3-3-3`}],[`path`,{d:`m19 9 3 3-3 3`}],[`path`,{d:`M2 12h20`}],[`path`,{d:`m5 9-3 3 3 3`}],[`path`,{d:`m9 5 3-3 3 3`}]],lg=[[`path`,{d:`M20.341 6.484A10 10 0 0 1 10.266 21.85`}],[`path`,{d:`M3.659 17.516A10 10 0 0 1 13.74 2.152`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}],[`circle`,{cx:`19`,cy:`5`,r:`2`}],[`circle`,{cx:`5`,cy:`19`,r:`2`}]],ug=[[`path`,{d:`M13 21h8`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`}]],dg=[[`rect`,{x:`2`,y:`5`,width:`20`,height:`14`,rx:`2`}]],fg=[[`path`,{d:`m15 14 5-5-5-5`}],[`path`,{d:`M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13`}]],pg=[[`path`,{d:`M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}]],mg=[[`path`,{d:`M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z`}],[`path`,{d:`m14.5 12.5 2-2`}],[`path`,{d:`m11.5 9.5 2-2`}],[`path`,{d:`m8.5 6.5 2-2`}],[`path`,{d:`m17.5 15.5 2-2`}]],hg=[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`}]],gg=[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}]],_g=[[`path`,{d:`M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z`}],[`path`,{d:`M20.7 3.3 9.34 14.66`}]],vg=[[`path`,{d:`M12 2v13`}],[`path`,{d:`m16 6-4-4-4 4`}],[`path`,{d:`M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8`}]],yg=[[`path`,{d:`M10 5H3`}],[`path`,{d:`M12 19H3`}],[`path`,{d:`M14 3v4`}],[`path`,{d:`M16 17v4`}],[`path`,{d:`M21 12h-9`}],[`path`,{d:`M21 19h-5`}],[`path`,{d:`M21 5h-7`}],[`path`,{d:`M8 10v4`}],[`path`,{d:`M8 12H3`}]],bg=[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`}],[`path`,{d:`M20 2v4`}],[`path`,{d:`M22 4h-4`}],[`circle`,{cx:`4`,cy:`20`,r:`2`}]],xg=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}]],Sg=[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11`}]],Cg=[[`rect`,{x:`11`,y:`14`,width:`10`,height:`7`,rx:`2`}],[`rect`,{x:`3`,y:`3`,width:`10`,height:`7`,rx:`2`}]],wg=104,Tg=45,Eg=.6,Dg=[{clase:`arriba`,icono:Bh,titulo:`Girar hacia arriba (ver más desde abajo)`,az:0,el:-45},{clase:`abajo`,icono:Lh,titulo:`Girar hacia abajo (ver más desde arriba)`,az:0,el:Tg},{clase:`izquierda`,icono:Rh,titulo:`Girar a la izquierda`,az:Tg,el:0},{clase:`derecha`,icono:zh,titulo:`Girar a la derecha`,az:-45,el:0}],Og=.17,kg=[{texto:`ARRIBA`,normal:[0,0,1],arriba:[0,1,0]},{texto:`ABAJO`,normal:[0,0,-1],arriba:[0,1,0]},{texto:`FRENTE`,normal:[0,-1,0],arriba:[0,0,1]},{texto:`ATRÁS`,normal:[0,1,0],arriba:[0,0,1]},{texto:`DERECHA`,normal:[1,0,0],arriba:[0,0,1]},{texto:`IZQUIERDA`,normal:[-1,0,0],arriba:[0,0,1]}];function Ag(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#f6f4ef`,n.fillRect(0,0,256,256),n.strokeStyle=`#c9c3b8`,n.lineWidth=6,n.strokeRect(3,3,250,250),n.fillStyle=`#3b3732`,n.font=`600 ${e.length>7?34:42}px system-ui, "Segoe UI", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,128,132);let r=new Pc(t);return r.colorSpace=Ui,r.anisotropy=4,r}var jg=class{principal;elemento;renderer;escena=new zo;camara=new rd(28,1,.1,20);caras=[];resaltado;raycaster=new Td;apretado=null;constructor(e,t){this.principal=t,this.renderer=new Um({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(wg,wg),this.elemento=this.renderer.domElement,this.elemento.className=`cubo-lienzo`,this.elemento.title=`Clic en una cara, arista o esquina · arrastrá para girar`;let n=document.createElement(`div`);n.className=`cubo-vistas`,n.appendChild(this.elemento);for(let e of Dg)n.appendChild(Mg(`cubo-flecha ${e.clase}`,e.icono,e.titulo,()=>t.girarVista(e.az,e.el,!0,!0)));n.appendChild(Mg(`cubo-casa`,rg,`Vista isométrica`,()=>t.irAVista([.55,-1,.75]))),e.appendChild(n);for(let e of kg){let t=new H(...e.normal),n=new H(...e.arriba),r=new H().crossVectors(n,t),i=new cu(1,1);i.applyMatrix4(new no().makeBasis(r,n,t)),i.translate(t.x*.5,t.y*.5,t.z*.5);let a=new rc(i,new Gs({map:Ag(xe(e.texto))}));this.caras.push(a),this.escena.add(a)}let r=new Tc(new Wc(new Rc(1,1,1)),new pc({color:`#8d867b`}));this.escena.add(r);let i=new H(-.5,-.5,-.5);for(let e=0;e<3;e++){let t=i.clone();t.setComponent(e,t.getComponent(e)+1.25),this.escena.add(new xc(new Ns().setFromPoints([i,t]),new pc({color:vh[e]})))}this.resaltado=new rc(new Ns,new Gs({color:`#e07a2c`,transparent:!0,opacity:.45,depthTest:!1,side:2})),this.resaltado.renderOrder=5,this.resaltado.visible=!1,this.escena.add(this.resaltado),this.elemento.addEventListener(`pointermove`,e=>{let n=this.apretado;n?(!n.arrastro&&Math.hypot(e.clientX-n.x0,e.clientY-n.y0)>4&&(n.arrastro=!0),n.arrastro&&(t.girarVista(-(e.clientX-n.x)*Eg,(e.clientY-n.y)*Eg,!1),this.resaltado.visible=!1,this.elemento.style.cursor=`grabbing`),n.x=e.clientX,n.y=e.clientY):this.alMover(e)}),this.elemento.addEventListener(`pointerleave`,()=>{this.resaltado.visible=!1}),this.elemento.addEventListener(`pointerdown`,e=>{e.button===0&&(this.elemento.setPointerCapture(e.pointerId),this.apretado={x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,arrastro:!1})}),this.elemento.addEventListener(`pointerup`,e=>{let t=this.apretado;if(this.apretado=null,!t)return;if(t.arrastro){this.alMover(e);return}let n=this.direccionBajo(e);n&&this.principal.irAVista(n)}),t.cadaCuadro(()=>this.dibujar())}dibujar(){let e=this.principal.camara.quaternion;this.camara.quaternion.copy(e),this.camara.position.set(0,0,3.15).applyQuaternion(e),this.renderer.render(this.escena,this.camara)}direccionBajo(e){let t=this.elemento.getBoundingClientRect(),n=new V((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);this.raycaster.setFromCamera(n,this.camara);let r=this.raycaster.intersectObjects(this.caras,!1)[0];if(!r)return null;let i=r.point,a=[0,0,0];for(let e=0;e<3;e++){let t=i.getComponent(e);Math.abs(t)>.32999999999999996&&(a[e]=Math.sign(t))}return a}alMover(e){let t=this.direccionBajo(e);t?(this.elemento.style.cursor=`pointer`,this.resaltado.geometry.dispose(),this.resaltado.geometry=Ng(t),this.resaltado.visible=!0):(this.resaltado.visible=!1,this.elemento.style.cursor=`default`)}};function Mg(e,t,n,r){let i=document.createElement(`button`);return i.className=e,i.title=n,i.setAttribute(`aria-label`,n),i.appendChild(jh(t)),i.addEventListener(`click`,r),i}function Ng(e){let t=[],n=[];for(let r=0;r<3;r++)e[r]===0?(t.push(1-2*Og),n.push(0)):(t.push(.19),n.push(e[r]*.425));let r=new Rc(t[0],t[1],t[2]);return r.translate(n[0],n[1],n[2]),r}function Pg(e){return e.filter(e=>e.anclada)}function Fg(e,t){return e.map(e=>{let n={...e};return t?n.anclada=!0:delete n.anclada,n})}function Ig(e){let t=Pg(e);if(t.length===0)return``;let n=t[0].mueble;return n&&t.every(e=>e.mueble===n)?`«${n}» está anclado: soltalo con «Soltar» en el panel.`:t.length===1?`«${t[0].nombre}» está anclada: soltala con «Soltar» en el panel.`:`${t.length} piezas están ancladas: soltalas con «Soltar» en el panel.`}var Lg={Origen:`#e07a2c`,Extremo:`#14a014`,"Punto medio":`#10a5c4`,"En cara":`#2554d8`,"En el suelo":`#6b6b6b`,"En el plano":`#6b6b6b`,"En eje rojo":vh[0],"En eje verde":vh[1],"En eje azul":vh[2]},Rg=12,zg=22,Bg=[0,0,0],Vg=14,Hg=7,Ug=()=>l();function Wg(e,t){let n=[...e];for(let e of g)e!==t&&(n[e]=v(n[e],Ug()));return n}function Gg(e){return[`En eje rojo`,`En eje verde`,`En eje azul`][e]}function Kg(e,t,n,r){let i=e.escena.mundoPorPixel(n)*100,a=e.escena.aPantalla(n),o=e.escena.aPantalla(y(n,x(E(r),i)));if(!a.visible||!o.visible)return null;let s=o.x-a.x,c=o.y-a.y,l=Math.hypot(s,c);return l<8?null:Math.abs((t.x-a.x)*c-(t.y-a.y)*s)/l}function qg(e,t,n={}){let{plano:r=null,ignorar:i,proyectar:a=!0,desde:o,alinear:s=!0}=n,c=typeof i==`string`?new Set([i]):i??new Set,l=e.doc.visibles().filter(e=>!c.has(e.id)),u=t.tactil?zg:Rg,d=null,f=[[[Bg],`Origen`,-2]];for(let e of l)f.push([on(e),`Extremo`,0],[cn(e),`Punto medio`,3]);for(let[n,r,i]of f)for(let a of n){let n=e.escena.aPantalla(a);if(!n.visible)continue;let o=Math.hypot(n.x-t.x,n.y-t.y)+i;o<=u+i&&(!d||o<d.d)&&(d={p:a,d:o,tipo:r})}if(d){let e=[...d.p];r&&a&&(e[r.eje]=r.valor);let t=[];if(o){let n=O(b(e,o));n!==null&&t.push({a:o,b:e,color:vh[n]})}return{punto:e,tipo:d.tipo,plano:r,toque:null,guias:t,alineado:!1}}if(o){let i=n.ejes??(r?D(r.eje):g),a=null;for(let n of i){let r=Kg(e,t,o,n);r!==null&&r<=Vg&&(!a||r<a.d)&&(a={eje:n,d:r})}if(a){let{origen:n,dir:i}=e.escena.rayo(t.ndc),c=k(o,E(a.eje),n,i);if(c!==null){let t={punto:y(o,x(E(a.eje),v(c,Ug()))),tipo:Gg(a.eje),plano:r,toque:null,guias:[],alineado:!1};return s&&Jg(e,t,l,[a.eje],o),t.guias.unshift({a:o,b:t.punto,color:vh[a.eje]}),t}}}let p=null;if(r){let n=e.escena.interseccionPlano(t.ndc,r.eje,r.valor);if(!n)return null;let i=Wg(n,r.eje);i[r.eje]=r.valor,p={punto:i,tipo:`En el plano`,plano:r,toque:null,guias:[],alineado:!1}}else{let n=e.escena.tocar(t.ndc,i),r=n&&!e.doc.visibles().find(e=>e.id===n.id)?.giro?n:null;if(r){let t=e.doc.visibles().find(e=>e.id===r.id),n=t?nn(t,r.eje,r.lado):r.punto[r.eje],i=Wg(r.punto,r.eje);i[r.eje]=n,p={punto:i,tipo:`En cara`,plano:{eje:r.eje,valor:n},toque:r,guias:[],alineado:!1}}else{let n=e.escena.interseccionPlano(t.ndc,2,0);if(!n)return null;let r=Wg(n,2);r[2]=0,p={punto:r,tipo:`En el suelo`,plano:{eje:2,valor:0},toque:null,guias:[],alineado:!1}}}return s&&p.plano&&Jg(e,p,l,D(p.plano.eje),o),p}function Jg(e,t,n,r,i){let a=e.escena.mundoPorPixel(t.punto)*Hg,o=[Bg,...n.flatMap(on)];for(let e of r){let n=null;for(let r of o){if(i&&r[e]===i[e])continue;let o=Math.abs(r[e]-t.punto[e]);if(o>a)continue;let s=Math.hypot(...b(r,t.punto));(!n||o<n.d-1e-6||Math.abs(o-n.d)<1e-6&&s<n.distPunto)&&(n={v:r,d:o,distPunto:s})}n&&(t.punto[e]=n.v[e],t.alineado=!0,t.guias.push({a:n.v,b:t.punto,color:``}))}for(let e of t.guias){if(e.color)continue;let t=O(b(e.b,e.a));e.color=t===null?`#6d4fc4`:vh[t]}}function Yg(e,t,n,r=``){for(let n of t.guias)e.escena.linea(n.a,n.b,n.color,!0);e.escena.marcador(t.punto,Lg[t.tipo]);let i=[t.tipo!==`En el suelo`&&t.tipo!==`En el plano`?t.tipo:``,t.alineado?`Alineado`:``,r].filter(Boolean).join(` · `);e.globo(i||null,n)}function Xg(e){return Lg[e]}function Zg(e){return D(e.eje)}var Qg=`Clic: elegir · Shift+clic: sumar o sacar · arrastrar: recuadro (→ enteras, ← las que toca) · doble clic en un mueble: editar sus piezas · Ctrl+G: hacer mueble.`,$g=null,e_=null,t_=null;function n_(){return e_||(e_=document.createElement(`div`),e_.className=`recuadro-seleccion`,document.body.appendChild(e_)),e_}function r_(){e_&&(e_.hidden=!0)}function i_(e,t,n,r){let i=new Set(e.seleccion());if(n){let e=t.every(e=>i.has(e));for(let n of t)e?i.delete(n):i.add(n)}else if(r)for(let e of t)i.add(e);else{i.clear();for(let e of t)i.add(e)}e.seleccionar([...i])}function a_(e,t,n){let r=Math.min(t.x,n.x),i=Math.max(t.x,n.x),a=Math.min(t.y,n.y),o=Math.max(t.y,n.y),s=n.x<t.x,c=[];for(let t of e.doc.todas()){if(t.oculta)continue;let n=on(t).map(t=>e.escena.aPantalla(t));if(n.some(e=>!e.visible))continue;let l=Math.min(...n.map(e=>e.x)),u=Math.max(...n.map(e=>e.x)),d=Math.min(...n.map(e=>e.y)),f=Math.max(...n.map(e=>e.y));(s?u>=r&&l<=i&&f>=a&&d<=o:l>=r&&u<=i&&d>=a&&f<=o)&&c.push(t.id)}return c}var o_={id:`seleccionar`,nombre:`Seleccionar`,atajo:` `,ayuda:Qg,etiquetaMedidas:`Medidas`,abajo(e,t){$g={x:t.x,y:t.y,shift:t.shift,ctrl:t.ctrl}},mover(e,t){if(!$g||Math.hypot(t.x-$g.x,t.y-$g.y)<5)return;let n=n_();n.hidden=!1,n.classList.toggle(`cruce`,t.x<$g.x),n.style.left=`${Math.min(t.x,$g.x)}px`,n.style.top=`${Math.min(t.y,$g.y)}px`,n.style.width=`${Math.abs(t.x-$g.x)}px`,n.style.height=`${Math.abs(t.y-$g.y)}px`,e.globo(t.x<$g.x?`Las que toca`:`Las que quedan adentro`,t)},arriba(e,t){if(!$g)return;let n=$g;if($g=null,e.globo(null),Math.hypot(t.x-n.x,t.y-n.y)>=5){r_(),i_(e,[...new Set(a_(e,n,t).flatMap(t=>e.elegibles(t)))],n.shift,n.ctrl);return}let r=e.escena.tocar(t.ndc),i=performance.now(),a=!!r&&t_?.id===r.id&&i-t_.t<400;if(t_=r?{id:r.id,t:i}:null,r){let t=e.doc.buscar(r.id);if(a&&t?.mueble&&e.editando()!==t.mueble){e.editarMueble(t.mueble),e.seleccionar([r.id]);return}e.editando()&&t?.mueble!==e.editando()&&e.editarMueble(null),i_(e,e.elegibles(r.id),n.shift,n.ctrl)}else!n.shift&&!n.ctrl&&(e.editando()&&e.editarMueble(null),e.seleccionar([]))},tecla(e,t){if((t.key===`Delete`||t.key===`Backspace`)&&e.seleccion().length){let t=e.seleccion().map(t=>e.doc.buscar(t)).filter(e=>!!e);return Pg(t).length?(e.ayuda(Ig(t)),!0):(e.doc.quitar(...e.seleccion()),e.seleccionar([]),!0)}return!1},cancelar(){$g=null,r_()}},s_={id:`rotar`,nombre:`Rotar 90°`,atajo:`q`,ayuda:`Clic en una cara: la pieza gira 90° alrededor de esa cara (Shift+clic: al revés). Si está elegida con otras, giran todas juntas.`,etiquetaMedidas:`Ángulo`,mover(e,t){e.escena.limpiarAyudas();let n=e.escena.tocar(t.ndc),r=n&&e.doc.buscar(n.id);if(!n||!r){e.globo(null);return}e.escena.resaltarCara(r,n.eje,n.lado);let i=e.seleccion().includes(r.id)&&e.seleccion().length>1;e.globo(`Girar 90° sobre el eje ${_[n.eje]}${i?` · ${e.seleccion().length} piezas`:``}${t.shift?` · al revés`:``}`,t)},abajo(e,t){let n=e.escena.tocar(t.ndc),r=n&&e.doc.buscar(n.id);if(!n||!r)return;let i=e.seleccion().includes(r.id)?[...e.seleccion()]:e.elegibles(r.id),a=i.map(t=>e.doc.buscar(t)).filter(e=>!!e);if(Pg(a).length)return e.ayuda(Ig(a));let o=n.lado*(t.shift?-1:1);e.doc.reemplazar(...yn(a,n.eje,o)),e.seleccionar(i),e.medidas(`Ángulo`,t.shift?`-90`:`90`)},desactivar(e){e.escena.limpiarAyudas()}},c_={id:`borrar`,nombre:`Borrar`,atajo:`e`,ayuda:`Hacé clic en la pieza que querés borrar.`,etiquetaMedidas:`Medidas`,mover(e,t){e.escena.limpiarAyudas();let n=e.escena.tocar(t.ndc),r=n&&e.doc.buscar(n.id);n&&r&&e.escena.resaltarCara(r,n.eje,n.lado);let i=r?.mueble&&r.mueble!==e.editando()?r.mueble:null;e.globo(r?`Borrar «${i??r.nombre}»${i?` (mueble entero)`:``}`:null,t)},abajo(e,t){let n=e.escena.tocar(t.ndc);if(!n)return;let r=e.elegibles(n.id),i=r.map(t=>e.doc.buscar(t)).filter(e=>!!e);if(Pg(i).length)return e.ayuda(Ig(i));e.doc.quitar(...r),e.seleccionar(e.seleccion().filter(e=>!r.includes(e))),e.escena.limpiarAyudas()}},l_={id:`orbitar`,nombre:`Orbitar`,atajo:`o`,ayuda:`Arrastrá para girar la vista. (También con el botón del medio del mouse en cualquier herramienta.)`,etiquetaMedidas:`Medidas`,activar:e=>e.escena.botonIzquierdo(`orbitar`),desactivar:e=>e.escena.botonIzquierdo(`nada`)},u_={id:`desplazar`,nombre:`Desplazar`,atajo:`h`,ayuda:`Arrastrá para mover la vista. (También con el botón derecho, o Shift + botón del medio.)`,etiquetaMedidas:`Medidas`,activar:e=>e.escena.botonIzquierdo(`desplazar`),desactivar:e=>e.escena.botonIzquierdo(`nada`)},d_=null,f_={id:`cinta`,nombre:`Cinta métrica`,atajo:`t`,ayuda:`Clic en un punto y clic en otro para medir. Las esquinas imantan. Esc borra las mediciones.`,etiquetaMedidas:`Longitud`,mover(e,t){e.escena.limpiarAyudas();let n=qg(e,t,d_?{desde:d_,alinear:!1}:{});if(n){if(d_){let r=w(d_,n.punto);e.escena.linea(d_,n.punto,`#222222`,!0),e.medidas(`Longitud`,f(r,!1)),Yg(e,n,t,f(r))}else Yg(e,n,t)}},abajo(e,t){let n=qg(e,t,d_?{desde:d_,alinear:!1}:{});n&&(d_?(e.escena.agregarGuia(d_,n.punto),e.medidas(`Longitud`,f(w(d_,n.punto),!1)),d_=null,e.ayuda(f_.ayuda)):(d_=n.punto,e.ayuda(`Ahora hacé clic en el segundo punto.`)))},cancelar(e){d_=null,e.escena.limpiarGuias(),e.escena.limpiarAyudas()},desactivar(e){d_=null,e.escena.limpiarAyudas()}};function p_(e,t,n){let[r,i]=Zg(n);return[t[r]<e[r]?-1:1,t[i]<e[i]?-1:1]}function m_(e,t,n,r){let[i,a]=Zg(t),o=[...e];return o[i]=e[i]+r[0]*n[0],o[a]=e[a]+r[1]*n[1],o}function h_(e,t,n){let[r,i]=Zg(n);return`${f(Math.abs(t[r]-e[r]),!1)}; ${f(Math.abs(t[i]-e[i]),!1)}`}function g_(e){let t=null,n=null,r=1,i=null,o=null,s=null,l=()=>{t=null,i=null,n=null,o=null},u=(t,n,r,i,a,o)=>{if(!e.placa)return Qt(n,r,o);let s=fn(t.materialActual()),c=[...r];return s&&(c[i.eje]=n[i.eje]+a*s.espesor),Qt(n,c,o,s?.color,s?.id)},d=(i,a)=>{if(!t||!n)return;let[o,c]=Zg(n);if(a[o]===t[o]||a[c]===t[c])return;let d=u(i,t,a,n,r,i.doc.siguienteNombre());i.doc.agregar(d),s={id:d.id,p1:t,plano:n,lado:r,signos:p_(t,a,n)},i.medidas(`Dimensiones`,h_(t,a,n)),l(),i.escena.limpiarAyudas(),i.globo(null),i.ayuda(e.placa?`Placa lista. Escribí otras medidas y Enter para corregirla, o seguí dibujando.`:`Listo. Usá Empujar/Tirar (P) para darle espesor, o escribí otras medidas y Enter para corregirlo.`)};return{id:e.id,nombre:e.nombre,atajo:e.atajo,ayuda:e.ayuda,etiquetaMedidas:`Dimensiones`,activar(t){if(e.placa){let n=fn(t.materialActual());t.ayuda(`${e.ayuda} Material: ${n?n.nombre:`ninguno`} (se cambia arriba).`)}},mover(e,o){if(e.escena.limpiarAyudas(),!t||!n){let t=qg(e,o);t&&Yg(e,t,o);return}let s=qg(e,o,{plano:n,desde:t,ejes:[]});if(!s)return;i=s.punto;let l={...u(e,t,i,n,r,`vista previa`),id:`tmp-rect`};e.doc.temporalesNuevas([l]),e.medidas(`Dimensiones`,h_(t,i,n)),Yg(e,s,o,h_(t,i,n).replace(`; `,` × `)+(a()===`in`?`″`:` ${c()}`))},abajo(e,a){if(t)i&&d(e,i);else{let i=qg(e,a);if(!i)return;t=i.punto,n=i.plano??{eje:2,valor:t[2]},r=i.toque&&i.toque.eje===n.eje?i.toque.lado:1,o={x:a.x,y:a.y},e.ayuda(`Clic en la esquina opuesta (o arrastrá y soltá), o escribí ancho;largo (por ejemplo 60;40) y Enter. Esc cancela.`)}},arriba(e,n){let r=o;o=null,r&&t&&i&&Math.hypot(n.x-r.x,n.y-r.y)>6&&d(e,i)},escribir(r,a){let o=h(a);if(!o)return;let c=[Math.abs(o[0]),Math.abs(o[1]??o[0])];if(t&&n){let e=i?p_(t,i,n):[1,1];d(r,m_(t,n,c,e))}else if(s){let t=r.doc.buscar(s.id);if(!t)return;let n=m_(s.p1,s.plano,c,s.signos);if(e.placa){let e=t.max[s.plano.eje]-t.min[s.plano.eje];n[s.plano.eje]=s.p1[s.plano.eje]+s.lado*e}let i=Qt(s.p1,n,t.nombre,t.color,t.material);r.doc.reemplazar({...i,id:t.id}),r.medidas(`Dimensiones`,h_(s.p1,n,s.plano))}},cancelar(t){l(),t.doc.limpiarTemporal(),t.escena.limpiarAyudas(),t.ayuda(e.ayuda)},desactivar(e){l(),s=null,e.doc.limpiarTemporal(),e.escena.limpiarAyudas()}}}var __=g_({id:`rectangulo`,nombre:`Rectángulo`,atajo:`r`,ayuda:`Clic en una esquina (en el suelo o sobre una cara). Después clic en la esquina opuesta, o escribí ancho;largo y Enter.`,placa:!1}),v_=g_({id:`placa`,nombre:`Placa`,atajo:`l`,ayuda:`Como Rectángulo, pero sale con el espesor del material: dos clics y la placa está lista (sobre una cara crece hacia afuera).`,placa:!0});function y_(e,t){let[n,r]=D(t.eje);return e.map(e=>[v(e[n]),v(e[r])])}function b_(e,t){let[n,r]=D(t.eje),i=[0,0,0];return i[n]=e[0],i[r]=e[1],i[t.eje]=t.valor,i}var x_=1e-6;function S_(e,t,n){let r=(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);return Math.abs(r)<x_?0:Math.sign(r)}function C_(e,t,n){return Math.min(e[0],n[0])-x_<=t[0]&&t[0]<=Math.max(e[0],n[0])+x_&&Math.min(e[1],n[1])-x_<=t[1]&&t[1]<=Math.max(e[1],n[1])+x_}function w_(e,t,n,r){let i=S_(e,t,n),a=S_(e,t,r),o=S_(n,r,e),s=S_(n,r,t);return!!(i!==a&&o!==s||i===0&&C_(e,n,t)||a===0&&C_(e,r,t)||o===0&&C_(n,e,r)||s===0&&C_(n,t,r))}function T_(e){let t=e.length;if(t<4)return!1;for(let n=0;n<t;n++)for(let r=n+1;r<t;r++)if(!(r===n+1||n===0&&r===t-1)&&w_(e[n],e[(n+1)%t],e[r],e[(r+1)%t]))return!0;return!1}function E_(e,t,n=!1){let r=e.length;if(r<2)return!1;let i=e[r-1];for(let a=+!!n;a<r-2;a++)if(w_(e[a],e[a+1],i,t))return!0;return!1}function D_(e,t){let n=t.length;for(let r=0;r<n;r++){let i=t[r],a=t[(r+1)%n];if(S_(i,a,e)===0&&C_(i,e,a))return!1}let r=!1;for(let i=0,a=n-1;i<n;a=i++){let[n,o]=t[i],[s,c]=t[a];o>e[1]!=c>e[1]&&e[0]<(s-n)*(e[1]-o)/(c-o)+n&&(r=!r)}return r}function O_(e,t){for(let n=0;n<e.length;n++)for(let r=0;r<t.length;r++)if(w_(e[n],e[(n+1)%e.length],t[r],t[(r+1)%t.length]))return!0;return!1}function k_(e,t){return e.every(e=>D_(e,t))&&!O_(e,t)}function A_(e,t){return O_(e,t)||D_(e[0],t)||D_(t[0],e)}function j_(e){let t=wt(e);return t.length<3||Math.abs(Ct(t))<.01||T_(t)?null:t}function M_(e,t,n){let r=j_(t);return r?kt(e,n.eje,r,[],n.valor,n.valor):null}var N_=.1;function P_(e,t,n){let r=j_(t);if(!r)return null;let i=Vt(e);if(i!==n.eje||e.max[i]-e.min[i]<=0)return null;let a=v(n.valor);if(a!==v(e.min[i])&&a!==v(e.max[i]))return null;let{contorno:o,agujeros:s}=Ht(e);if(!k_(r,o)||I_(r,o)<N_)return null;for(let e of s)if(A_(r,e)||I_(r,e)<N_)return null;return kt(e,i,o,[...s,r],e.min[i],e.max[i])}function F_(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=r*r+i*i,o=a===0?0:Math.max(0,Math.min(1,((e[0]-t[0])*r+(e[1]-t[1])*i)/a));return Math.hypot(e[0]-(t[0]+o*r),e[1]-(t[1]+o*i))}function I_(e,t){let n=1/0;for(let r of e)for(let e=0;e<t.length;e++)n=Math.min(n,F_(r,t[e],t[(e+1)%t.length]));for(let r of t)for(let t=0;t<e.length;t++)n=Math.min(n,F_(r,e[t],e[(t+1)%e.length]));return n}function L_(e,t,n){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],i=Math.hypot(...r);return i<x_||n<=0?null:[0,1,2].map(t=>v(e[t]+r[t]/i*n))}function R_(e,t,n,r){let i=r?[...e.filter(e=>e.id===r),...e.filter(e=>e.id!==r)]:e;for(let e of i){if(e.giro)continue;let r=P_(e,t,n);if(r)return{pieza:e,nueva:r}}return null}var z_=`#e07a2c`,B_=`#14a014`,V_=12,H_=22,U_=e=>f(e,!1)+(a()===`in`?`″`:` ${c()}`);function W_(e,t,n,r=z_){for(let n=0;n+1<t.length;n++)e.escena.linea(t[n],t[n+1],r);n&&t.length>2&&e.escena.linea(t[t.length-1],t[0],r)}function G_(e,t,n,r,i){if(!j_(t))return`Esa forma no sirve: tiene que encerrar algo y no cruzarse con sí misma.`;let a=R_(e.doc.visibles(),t,n,r??void 0);if(a)return e.doc.reemplazar(a.nueva),e.seleccionar([a.nueva.id]),`Agujero pasante en ${a.pieza.nombre}. Si querías una pieza aparte, Ctrl+Z y dibujala fuera de la placa.`;let o=M_(Qt([0,0,0],[1,1,1],e.doc.siguienteNombre()),t,n);return o?(e.doc.agregar(o),e.seleccionar([o.id]),`${i} lista. Usá Empujar/Tirar (P) para darle espesor, o seguí dibujando.`):`Esa forma no sirve: tiene que encerrar algo y no cruzarse con sí misma.`}function K_(e,t,n){let r=e.escena.aPantalla(n);return r.visible&&Math.hypot(r.x-t.x,r.y-t.y)<=(t.tactil?H_:V_)}var q_=`Clic para cada punto (en el suelo o sobre una cara) y clic en el primero para cerrar, o Enter. Escribí el largo del lado y Enter para una medida exacta. Adentro de una placa hace un agujero.`;function J_(){let e=[],t=null,n=null,r=null,i=!1,a=()=>{e=[],t=null,n=null,r=null,i=!1},o=r=>{if(!t||e.length<3)return;let i=G_(r,y_(e,t),t,n,`Forma`);a(),r.escena.limpiarAyudas(),r.globo(null),i&&r.ayuda(i)},s=(n,r)=>{if(!t)return;let i=e[e.length-1];i&&i.every((e,t)=>Math.abs(e-r[t])<1e-6)||(E_(y_(e,t),y_([r],t)[0])?n.ayuda(`Ese lado cruza otro: elegí otro punto.`):(e.push(r),n.ayuda(e.length>=3?`Seguí, o clic en el primer punto (o Enter) para cerrar. Retroceso borra el último punto. Esc cancela.`:`Clic en el próximo punto, o escribí el largo y Enter. Esc cancela.`)))},c=t=>{W_(t,r&&!i?[...e,r]:e,i,i?B_:z_),i&&t.escena.marcador(e[0],B_,14)};return{id:`linea`,nombre:`Línea`,atajo:`a`,ayuda:q_,etiquetaMedidas:`Largo`,mover(n,a){if(n.escena.limpiarAyudas(),!t||e.length===0){let e=qg(n,a);e&&Yg(n,e,a);return}if(i=e.length>=3&&K_(n,a,e[0])){r=e[0],c(n),n.globo(`Cerrar la forma`,a);return}let o=e[e.length-1],s=qg(n,a,{plano:t,desde:o});if(!s)return;r=s.punto,c(n);let l=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]);n.medidas(`Largo`,f(l,!1)),Yg(n,s,a,U_(l))},abajo(a,c){if(!t||e.length===0){let r=qg(a,c);if(!r)return;t=r.plano??{eje:2,valor:r.punto[2]},n=r.toque?.id??null,e=[],s(a,r.punto)}else{if(i||e.length>=3&&K_(a,c,e[0]))return o(a);r&&s(a,r)}},tecla(t,n){return n.key===`Enter`&&e.length>=3?(o(t),!0):n.key===`Backspace`&&e.length>0&&(e.pop(),e.length===0&&a(),t.escena.limpiarAyudas(),e.length&&c(t),!0)},escribir(n,i){if(!t||e.length===0)return;let a=h(i);if(!a)return;let o=e[e.length-1],l=null;if(a.length>=2){let[e,n]=D(t.eje);l=[...o],l[e]+=a[0],l[n]+=a[1]}else r&&(l=L_(o,r,Math.abs(a[0])));if(!l)return n.ayuda(`Mové el mouse hacia donde va el lado y después escribí el largo.`);s(n,l),r=null,n.escena.limpiarAyudas(),c(n)},cancelar(e){a(),e.escena.limpiarAyudas(),e.globo(null),e.ayuda(q_)},desactivar(e){a(),e.escena.limpiarAyudas()}}}var Y_=`Clic en el centro (en el suelo o sobre una cara) y clic para el radio, o escribí el radio y Enter. Adentro de una placa hace un agujero redondo.`;function X_(){let e=null,t=null,n=null,r=0,i=null,a=()=>{e=null,t=null,n=null,r=0,i=null},o=()=>y_([e],t)[0],s=(r,i)=>{if(!e||!t||i<=0)return;let s=G_(r,Et(o(),i),t,n,`Círculo`);a(),r.escena.limpiarAyudas(),r.globo(null),s&&r.ayuda(s)};return{id:`circulo`,nombre:`Círculo`,atajo:`c`,ayuda:Y_,etiquetaMedidas:`Radio`,mover(n,i){if(n.escena.limpiarAyudas(),!e||!t){let e=qg(n,i);e&&Yg(n,e,i);return}let a=qg(n,i,{plano:t,desde:e});if(!a)return;let[s,c]=D(t.eje);if(r=Math.hypot(a.punto[s]-e[s],a.punto[c]-e[c]),r>0){let i=t;W_(n,Et(o(),r).map(e=>b_(e,i)),!0),n.escena.linea(e,a.punto,z_,!0)}n.medidas(`Radio`,f(r,!1)),Yg(n,a,i,`Radio `+U_(r))},abajo(a,o){if(e)r>0&&s(a,r);else{let r=qg(a,o);if(!r)return;e=r.punto,t=r.plano??{eje:2,valor:e[2]},n=r.toque?.id??null,i={x:o.x,y:o.y},a.ayuda(`Clic para el radio (o arrastrá y soltá), o escribí el radio y Enter. Esc cancela.`)}},arriba(t,n){let a=i;i=null,a&&e&&r>0&&Math.hypot(n.x-a.x,n.y-a.y)>6&&s(t,r)},escribir(t,n){let r=h(n);r&&e&&s(t,Math.abs(r[0]))},cancelar(e){a(),e.escena.limpiarAyudas(),e.globo(null),e.ayuda(Y_)},desactivar(e){a(),e.escena.limpiarAyudas()}}}var Z_=J_(),Q_=X_();function $_(e){return e.replace(/\s*\(\d+\)$/,``)}function e1(e){let t=new Map;for(let n of e){let[e,r,i]=[...en(n)].sort((e,t)=>t-e);if(i===0||n.herraje)continue;let a=pn(n.material),{largos:o,cortos:s}=On(n),c=gh(n),l=`${a}|${e}|${r}|${i}|${o}|${s}|${c}|${n.perfil?`${n.perfil.contorno.length}:${Math.abs(Ct(n.perfil.contorno)).toFixed(2)}:${n.perfil.agujeros?.length??0}`:``}`,u=t.get(l),d=$_(n.nombre)+(n.perfil?` (con forma)`:``);u?(u.cantidad++,u.nombres.includes(d)||u.nombres.push(d)):t.set(l,{nombres:[d],largo:e,ancho:r,espesor:i,material:a,cantidad:1,cantosLargos:o,cantosCortos:s,veta:c})}return[...t.values()].sort((e,t)=>e.material.localeCompare(t.material)||t.largo-e.largo||t.ancho-e.ancho)}function t1(e){return(e.cantosLargos*e.largo+e.cantosCortos*e.ancho)*e.cantidad/100}function n1(e){let t=new Map;for(let n of e){let e=t.get(n.material)??{material:n.material,piezas:0,m2:0,canto:0};e.piezas+=n.cantidad,e.m2+=n.largo*n.ancho*n.cantidad/1e4,e.canto+=t1(n),t.set(n.material,e)}return[...t.values()].map(e=>({...e,m2:Math.round(e.m2*100)/100,canto:Math.round(e.canto*100)/100}))}function r1(e){let t=e=>/[;"\n]/.test(e)?`"${e.replace(/"/g,`""`)}"`:e,n=c(),r=[`Pieza;Cantidad;Largo (${n});Ancho (${n});Espesor (${n});Material;Canto L;Canto C;Veta`];for(let n of e)r.push([n.nombres.join(`, `),String(n.cantidad),f(n.largo,!1),f(n.ancho,!1),f(n.espesor,!1),n.material,String(n.cantosLargos),String(n.cantosCortos),n.veta?`a lo ${n.veta}`:``].map(t).join(`;`));return r.join(`\r
`)+`\r
`}var i1=`https://victorbenitez012.github.io/optimizador-placas/`,a1=e=>Math.round(e*100)/10;function o1(e,t=`Taller CAD`){return{formato:`taller-cad-cortes`,version:1,nombre:t,piezas:e.map(e=>{let t=e.veta===`ancho`;return{n:e.nombres.join(`, `).slice(0,80),l:a1(t?e.ancho:e.largo),a:a1(t?e.largo:e.ancho),q:e.cantidad,mat:e.material,cl:t?e.cantosCortos:e.cantosLargos,cc:t?e.cantosLargos:e.cantosCortos,...e.veta?{v:1}:{}}})}}function s1(e){let t=new TextEncoder().encode(e),n=``;for(let e of t)n+=String.fromCharCode(e);return btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function c1(e,t,n=i1){return`${n}#importar=${s1(JSON.stringify(o1(e,t)))}`}var l1=`modelo`,u1=20971520;function d1(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function f1(e){let t=atob(e.replace(/-/g,`+`).replace(/_/g,`/`));return Uint8Array.from(t,e=>e.charCodeAt(0))}async function p1(e){let t=e.getReader(),n=[],r=0;for(;;){let{done:e,value:i}=await t.read();if(e)break;if(r+=i.length,r>u1)throw await t.cancel(),Error(`modelo demasiado grande`);n.push(i)}let i=new Uint8Array(r),a=0;for(let e of n)i.set(e,a),a+=e.length;return i}var m1=()=>typeof CompressionStream==`function`&&typeof DecompressionStream==`function`;async function h1(e,t=m1()){let n=new TextEncoder().encode(JSON.stringify(JSON.parse(e)));return t?`z`+d1(await p1(new Blob([n]).stream().pipeThrough(new CompressionStream(`deflate-raw`)))):`j`+d1(n)}async function g1(e){try{let t=e[0],n=f1(e.slice(1)),r;if(t===`j`)r=new TextDecoder().decode(n);else if(t===`z`&&m1()){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream(`deflate-raw`));r=new TextDecoder().decode(await p1(e))}else return null;return vr(r)?r:null}catch{return null}}async function _1(e,t){return`${t.split(`#`)[0]}#${l1}=${await h1(e)}`}function v1(e){let t=RegExp(`(?:^#|&)${l1}=([A-Za-z0-9_-]+)`).exec(e);return t?t[1]:null}function y1(e,t,n){let r=e.find(e=>e.id===t);return r?!r.mueble||r.mueble===n?[t]:e.filter(e=>e.mueble===r.mueble).map(e=>e.id):[]}function b1(e){return new Set(e.map(e=>e.mueble).filter(e=>!!e))}function x1(e,t=`Mueble`){let n=b1(e);for(let e=1;;e++)if(!n.has(`${t} ${e}`))return`${t} ${e}`}function S1(e,t,n){let r=new Set(t);return e.filter(e=>r.has(e.id)).map(e=>({...e,mueble:n}))}function C1(e){return e.map(e=>{let t={...e};return delete t.mueble,delete t.plantilla,t})}function w1(e,t,n){let r=n.trim().slice(0,80);return!r||r!==t&&b1(e).has(r)?null:e.filter(e=>e.mueble===t).map(e=>({...e,mueble:r}))}function T1(e,t){if(t.length===0)return null;let n=e.filter(e=>t.includes(e.id)),r=n[0]?.mueble;return!r||n.length!==t.length||n.some(e=>e.mueble!==r)?null:e.filter(e=>e.mueble===r).length===t.length?r:null}function E1(e){let t=[],n=new Map;for(let r of e){if(!r.mueble){t.push({mueble:null,piezas:[r]});continue}let e=n.get(r.mueble);e||(e=[],n.set(r.mueble,e),t.push({mueble:r.mueble,piezas:e})),e.push(r)}return t}var D1=`receta`,O1=2e3,k1=1e3,A1=1e4,j1=10;function M1(e){if(!e.inclinar||typeof e.inclinar!=`object`)return null;let{eje:t,grados:n}=e.inclinar,r=P1[String(t??``).toLowerCase()];return r===void 0||typeof n!=`number`||!Number.isFinite(n)?null:{eje:r,grados:n}}function N1(e,t){let n=M1(t);return n?te(e,n.eje,n.grados):e}var P1={x:0,y:1,z:2,0:0,1:1,2:2};function F1(e){if(e&&typeof e==`object`&&!Array.isArray(e)){let t=e.circulo;return Array.isArray(t)&&t.length===3&&t.every(L1)&&t[2]>0&&t[2]<=k1?Et([t[0],t[1]],t[2]):null}if(!Array.isArray(e)||e.length<3||e.length>2e3)return null;let t=[];for(let n of e){if(!Array.isArray(n)||n.length!==2||!n.every(L1)||n.some(e=>Math.abs(e)>k1))return null;t.push([n[0],n[1]])}return t}var I1=e=>typeof e==`object`&&!!e&&!Array.isArray(e),L1=e=>typeof e==`number`&&Number.isFinite(e);function R1(e,t){return!Array.isArray(e)||e.length!==3||!e.every(L1)||e.some(e=>Math.abs(e)>t)?null:[e[0],e[1],e[2]]}function z1(e){let t=e.trim(),n=/```(?:json)?\s*([\s\S]*?)```/i.exec(t);n&&(t=n[1].trim());let r=t.search(/[[{]/),i=Math.max(t.lastIndexOf(`}`),t.lastIndexOf(`]`));if(r<0||i<r)return null;let a;try{a=JSON.parse(t.slice(r,i+1))}catch{return null}let o=(Array.isArray(a)?a:I1(a)&&Array.isArray(a.muebles)?a.muebles:I1(a)?[a]:[]).filter(I1).filter(e=>typeof e.plantilla==`string`||Array.isArray(e.piezas));return o.length?{muebles:o}:null}function B1(e){let t={},n=I1(e.valores)?e.valores:e;for(let[e,r]of Object.entries(n))(L1(r)||typeof r==`string`)&&(t[e]=r);return t}function V1(e,t){let n=[],r=[],i=[],a=t.length?v(gn(t).max[0]+j1):0;return e.muebles.forEach((e,o)=>{let s=typeof e.nombre==`string`&&e.nombre.trim()?e.nombre.trim().slice(0,60):``,c=s||`Mueble ${o+1} de la receta`,l=[...t,...n],u=[],d=``;if(typeof e.plantilla==`string`){let t=er(e.plantilla.toLowerCase().replace(/[\s_-]/g,``));if(!t){i.push(`${c}: no hay plantilla «${e.plantilla}».`);return}let n=nr(t,B1(e)),r=rr(t,n);if(r){i.push(`${c}: ${r}`);return}d=U1(l,s,t.nombre),u=ur(t.id,n,[0,0,0],d)}else if(d=U1(l,s,`Mueble`),(e.piezas??[]).filter(I1).forEach((e,t)=>{if(e.contorno!==void 0){let n=H1(e,t,d,i);n&&u.push(N1(n,e));return}let n=R1(e.medidas,k1),r=e.posicion===void 0?[0,0,0]:R1(e.posicion,A1),a=typeof e.nombre==`string`&&e.nombre.trim()?e.nombre.trim().slice(0,60):`Pieza ${t+1}`;if(!n||!r||n.some(e=>e<0)||n.filter(e=>e>0).length<2){i.push(`${d}, ${a}: medidas o posición que no se entienden.`);return}let o=fn(typeof e.material==`string`?e.material:void 0);e.material!==void 0&&!o&&i.push(`${d}, ${a}: no hay material «${String(e.material)}», quedó sin material.`);let s=Qt(r,[r[0]+n[0],r[1]+n[1],r[2]+n[2]],a,o?.color,o?.id),c=hn(s);c&&i.push(`${d}, ${a}: ${c}`),u.push(N1({...s,mueble:d},e))}),!u.length){i.push(`${c}: no trae piezas que se puedan armar.`);return}if(n.length+u.length>O1){i.push(`${d}: la receta pasa de ${O1} piezas, se cortó ahí.`);return}let f=e.posicion===void 0?null:R1(e.posicion,A1);e.posicion!==void 0&&!f&&i.push(`${d}: la posición no se entiende, va en fila.`);let p=f??[v(a-gn(u).min[0]),0,0],m=u.map(e=>an(e,p));f||(a=v(gn(m).max[0]+j1)),n.push(...m),r.push(d)}),{piezas:n,muebles:r,avisos:i}}function H1(e,t,n,r){let i=typeof e.nombre==`string`&&e.nombre.trim()?e.nombre.trim().slice(0,60):`Pieza ${t+1}`,a=e.posicion===void 0?[0,0,0]:R1(e.posicion,A1),o=F1(e.contorno),s=P1[String(e.eje??`z`).toLowerCase()],c=fn(typeof e.material==`string`?e.material:void 0),l=L1(e.espesor)&&e.espesor>=0&&e.espesor<=k1?e.espesor:c?.espesor??1.8;if(!a||!o||s===void 0)return r.push(`${n}, ${i}: el contorno, el eje o la posición no se entienden.`),null;e.material!==void 0&&!c&&r.push(`${n}, ${i}: no hay material «${String(e.material)}», quedó sin material.`),L1(e.redondeo)&&e.redondeo>0&&(o=Ut(o,Math.min(e.redondeo,k1)));let[u,d]=[0,1,2].filter(e=>e!==s),f=e=>e.map(([e,t])=>[a[u]+e,a[d]+t]),p=(Array.isArray(e.agujeros)?e.agujeros:[]).map(F1).filter(e=>!!e).map(f),m=kt(Qt([0,0,0],[1,1,1],i,c?.color,c?.id),s,f(o),p,a[s],a[s]+l);if(!m)return r.push(`${n}, ${i}: el contorno no tiene superficie.`),null;let h=hn(m);return h&&r.push(`${n}, ${i}: ${h}`),{...m,mueble:n}}function U1(e,t,n){return t?e.some(e=>e.mueble===t)?x1(e,t):t:x1(e,n)}function W1(e){let t=RegExp(`^#${D1}=(.+)$`,`s`).exec(e);if(!t)return null;try{return decodeURIComponent(t[1])}catch{return t[1]}}function G1(e){let t=$n.map(e=>{let t=e.parametros.filter(e=>e.tipo!==`material`).map(e=>{let t=e.nombre.toLowerCase(),n=[...t===e.id?[]:[t],e.tipo===`medida`?`cm`:`entero`,...e.min===void 0?[]:[`${e.min} a ${e.max}`]];return`${e.id} (${n.join(`, `)})`}).join(`, `);return`- "${e.id}": ${e.descripcion} Valores: ${t}, material.`}).join(`
`),n=dn.map(e=>`- "${e.id}": ${e.nombre}`).join(`
`);return`Armame un mueble para Taller CAD (programa de muebles de placa). Lo que quiero:
${e.trim()||`(describí acá el mueble)`}

Respondé SOLO con un bloque \`\`\`json con esta forma:
{"muebles": [ ... ]}

Cada mueble puede ser de PLANTILLA (preferí esto si alguna sirve):
{"plantilla": "alacena", "nombre": "Alacena cocina", "ancho": 80, "alto": 70, "prof": 30, "estantes": 1, "puertas": 2, "material": "mel18"}

O A MEDIDA, con sus placas:
{"nombre": "Mesa de luz", "piezas": [
  {"nombre": "Lateral izquierdo", "material": "mel18", "posicion": [0, 0, 0], "medidas": [1.8, 35, 50]}
]}

Reglas:
- Todo en centímetros. X = ancho (izquierda a derecha), Y = profundidad (el frente en y = 0, el fondo hacia +Y), Z = alto (el piso en z = 0).
- "posicion" = esquina izquierda, de adelante y de abajo de la placa; "medidas" = [ancho X, profundidad Y, alto Z].
- Una de las tres medidas de cada placa es el espesor del material (18 mm = 1.8). Las placas no se pisan entre sí.
- Usá nombres de taller: Lateral, Techo, Piso, Estante, Fondo, División, Puerta, Frente de cajón, Zócalo, Travesaño.
- Sin "posicion" en el mueble, Taller CAD los pone en fila. Con "posicion": [x, y, z] va ahí.
- Placas que no son rectángulos (en L, redondas, con agujeros): en vez de "medidas", "contorno" con los puntos [u, v] en cm en el plano de la placa, relativos a "posicion", más "eje" del espesor ("z" = acostada, "x" = parada de costado, "y" = parada de frente; u y v son los otros dos ejes en orden x, y, z). Un círculo: "contorno": {"circulo": [cx, cy, radio]}. "agujeros": lista de contornos o círculos. "redondeo": radio para redondear las esquinas. Ejemplo, tapa redonda de Ø80 con un agujero para el cable:
  {"nombre": "Tapa", "material": "mel18", "posicion": [0, 0, 72], "eje": "z", "contorno": {"circulo": [40, 40, 40]}, "agujeros": [{"circulo": [40, 70, 3]}]}
- Una pieza inclinada (pata abierta, techo a dos aguas): armala derecha con "posicion" y "medidas" y agregale "inclinar": {"eje": "y", "grados": 10}. Gira sobre su centro; en la lista de cortes sigue derecha.

Plantillas:
${t}

Materiales:
${n}`}var K1=[{id:`minifix`,nombre:`Minifix y tarugos`},{id:`tarugos`,nombre:`Solo tarugos`},{id:`ninguna`,nombre:`No calcular`}],q1=.05,J1=1.2;function Y1(e){let t=g.map(t=>e.max[t]-e.min[t]);return t.indexOf(Math.min(...t))}function X1(e){return Math.min(...g.map(t=>e.max[t]-e.min[t]))}function Z1(e){return!e.herraje&&!e.perfil&&!e.giro&&X1(e)>=J1&&!/^estante/i.test(e.nombre)}function Q1(e,t){if(t===`ninguna`||e<3)return[];let n=t===`minifix`?`minifix`:`tarugo`;if(e<12)return[{tipo:`tarugo`,pos:v(e/2)}];let r=e-5,i=[{tipo:n,pos:5}],a=Math.max(1,Math.ceil((r-5)/32)),o=a===1&&t===`minifix`?1:a-1;for(let e=1;e<=o;e++)i.push({tipo:`tarugo`,pos:v(5+(r-5)*e/(o+1))});return i.push({tipo:n,pos:v(r)}),i}function $1(e,t){if(t===`ninguna`)return[];let n=e.filter(Z1),r=[];for(let e of n){let i=Y1(e);for(let a of D(i))for(let o of[-1,1]){let s=o>0?e.max[a]:e.min[a];for(let c of n){if(c===e||Y1(c)!==a)continue;let n=o>0?c.min[a]:c.max[a];if(Math.abs(n-s)>q1||c.min[i]>e.min[i]+q1||c.max[i]<e.max[i]-q1)continue;let l=g.find(e=>e!==a&&e!==i),u=Math.max(c.min[l],e.min[l]),d=Math.min(c.max[l],e.max[l]);if(d-u<3)continue;let f=Q1(v(d-u),t).map(t=>({...t,pos:v(t.pos+u-e.min[l])}));f.length&&r.push({cara:c,canto:e,eje:l,perforaciones:f})}}}return r}function e0(e){let t=0,n=0;for(let r of e)for(let e of r.perforaciones)e.tipo===`minifix`?t++:n++;let r=[];return t&&r.push({clave:`minifix`,nombre:`Minifix 15 mm (con perno)`,cantidad:t,unidad:`unidad`}),n&&r.push({clave:`tarugo`,nombre:`Tarugo 8 × 30 mm`,cantidad:n,unidad:`unidad`}),r}function t0(e){return e===0?`desde la izquierda`:e===1?`desde el frente`:`desde abajo`}function n0(e){let t=new Map;for(let n of e){let e=e=>n.perforaciones.filter(t=>t.tipo===e).map(e=>f(e.pos)),r=e=>e.length>1?`${e.slice(0,-1).join(`, `)} y ${e[e.length-1]}`:e[0],i=[],a=e(`minifix`),o=e(`tarugo`);a.length&&i.push(`minifix a ${r(a)}`),o.length&&i.push(`${o.length>1?`tarugos`:`tarugo`} a ${r(o)}`);let s=`${n.canto.nombre} → ${n.cara.nombre}: ${i.join(`; `)} ${t0(n.eje)}`;t.set(s,(t.get(s)??0)+1)}return[...t].map(([e,t])=>t>1?e.replace(`:`,` (×${t}):`):e)}var r0=`Minifix 15: Ø15 × 12,5 mm en la cara de la placa que entra de canto, a 34 mm del canto; Ø8 × 34 mm en su canto; Ø5 × 11 mm en la otra placa. Tarugo 8 × 30: Ø8 × 12 mm en la cara y Ø8 × 20 mm en el canto.`;function i0(e){let t=[];for(let n of e){let e=n.cara,r=n.canto,i=Y1(e),a=Y1(r),o=n.eje,s=Math.abs(r.min[i]-e.max[i])<=q1,c=s?e.max[i]:e.min[i],l=s?1:-1,u=(r.min[a]+r.max[a])/2,d=(e.min[a]+e.max[a])/2>=u?1:-1;for(let s of n.perforaciones){let n=[0,0,0];n[o]=r.min[o]+s.pos,n[a]=u,n[i]=c;let f=s.tipo===`minifix`;if(t.push({pieza:e.id,tipo:f?`perno`:`tarugo`,centro:[...n],normal:i,sentido:l,diametro:f?.5:.8}),t.push({pieza:r.id,tipo:f?`perno`:`tarugo`,centro:[...n],normal:i,sentido:-l,diametro:.8}),f){let e=[...n];e[i]=c+l*Math.min(3.4,(r.max[i]-r.min[i])/2),e[a]=d>0?r.max[a]:r.min[a],t.push({pieza:r.id,tipo:`minifix`,centro:e,normal:a,sentido:d,diametro:1.5})}}}return t}var a0={largo:260,ancho:183},o0=.4,s0={materiales:{},canto:0,otros:0,manoDeObra:0,herrajes:{}};function c0(e,t,n=o0){let r=t.largo,i=t.ancho,a=[],o=0;for(let t of e){let e=null;t.l<=r&&t.a<=i?e={l:t.l,a:t.a}:t.a<=r&&t.l<=i&&(e={l:t.a,a:t.l});for(let n=0;n<t.q;n++)e?a.push(e):o++}a.sort((e,t)=>t.a-e.a||t.l-e.l);let s=[];for(let e of a){let t=!1;for(let a of s){for(let i of a.franjas)if(e.a<=i.alto&&i.usado+e.l<=r+1e-9){i.usado+=e.l+n,t=!0;break}if(t)break;if(a.altoUsado+e.a<=i+1e-9){a.franjas.push({alto:e.a,usado:e.l+n}),a.altoUsado+=e.a+n,t=!0;break}}t||s.push({franjas:[{alto:e.a,usado:e.l+n}],altoUsado:e.a+n})}return{placas:s.length,noEntran:o}}var l0=e=>Math.round(e*100)/100;function u0(e,t,n=[]){let r=new Map;for(let t of e){let e=r.get(t.material)??[];e.push(t),r.set(t.material,e)}let i=[],a=[],o=0;for(let[e,n]of r){let r=t.materiales[e],s=r&&r.largo>0&&r.ancho>0?{largo:r.largo,ancho:r.ancho}:a0,{placas:c,noEntran:l}=c0(n.map(e=>({l:e.largo,a:e.ancho,q:e.cantidad})),s),u=r?.precio??0;u||a.push(e);let d=n.reduce((e,t)=>e+t.largo*t.ancho*t.cantidad/1e4,0);i.push({material:e,m2:l0(d),placas:c,noEntran:l,precioPlaca:u,subtotal:l0(c*u),placa:s}),o+=n.reduce((e,t)=>e+t1(t),0)}let s=l0(o*1.1),c=l0(s*t.canto),l=n.map(e=>{let n=t.herrajes[e.clave]??0;return n||a.push(e.nombre),{...e,precio:n,subtotal:l0(n*e.cantidad)}}),u=l0(i.reduce((e,t)=>e+t.subtotal,0)+l.reduce((e,t)=>e+t.subtotal,0)+c+t.otros),d=l0(u*t.manoDeObra/100);return{materiales:i,herrajes:l,metrosCanto:s,canto:c,otros:t.otros,totalMateriales:u,manoDeObra:d,total:l0(u+d),sinPrecio:a}}function d0(e){return`$ ${Math.round(e).toLocaleString(`es-AR`)}`}function f0(e,t=`Presupuesto`){let n=e=>String(e).replace(`.`,`,`),r=[t,``];for(let t of e.materiales)r.push(`${t.material}: ${t.placas} placa${t.placas===1?``:`s`} × ${d0(t.precioPlaca)} = ${d0(t.subtotal)}`);for(let t of e.herrajes)r.push(`${t.nombre}: ${t.cantidad} ${t.unidad===`par`?t.cantidad===1?`par`:`pares`:`u.`} × ${d0(t.precio)} = ${d0(t.subtotal)}`);return e.metrosCanto&&r.push(`Tapacanto: ${n(e.metrosCanto)} m = ${d0(e.canto)}`),e.otros&&r.push(`Otros (herrajes, tornillos): ${d0(e.otros)}`),r.push(`Materiales: ${d0(e.totalMateriales)}`),e.manoDeObra&&r.push(`Mano de obra: ${d0(e.manoDeObra)}`),r.push(`TOTAL: ${d0(e.total)}`),r.join(`
`)}function p0(e){try{let t=JSON.parse(e??``),n=e=>typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0,r={};if(t&&typeof t.materiales==`object`)for(let[e,i]of Object.entries(t.materiales))i&&typeof i==`object`&&(r[e.slice(0,80)]={largo:n(i.largo)||a0.largo,ancho:n(i.ancho)||a0.ancho,precio:n(i.precio)});let i={};if(t&&typeof t.herrajes==`object`)for(let[e,r]of Object.entries(t.herrajes))n(r)&&(i[e.slice(0,40)]=n(r));return{materiales:r,canto:n(t?.canto),otros:n(t?.otros),manoDeObra:n(t?.manoDeObra),herrajes:i}}catch{return{...s0,materiales:{},herrajes:{}}}}function m0(e){let t=e.trim().replace(/\$/g,``).replace(/\s/g,``),n=/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)?t.replace(/\./g,``).replace(`,`,`.`):t.replace(`,`,`.`),r=Number(n);return Number.isFinite(r)&&r>=0?r:0}var h0={frente:`Frente`,planta:`Planta (desde arriba)`,lateral:`Lateral (desde la izquierda)`};function g0(e){return e===`frente`?{h:0,v:2,hInvertido:!1}:e===`planta`?{h:0,v:1,hInvertido:!1}:{h:1,v:2,hInvertido:!0}}function _0(e,t,n){let{h:r,v:i,hInvertido:a}=g0(t);return e.map(e=>{let o=t===`frente`?-e.min[1]:t===`planta`?e.max[2]:-e.min[0],s={h0:a?-e.max[r]:e.min[r],h1:a?-e.min[r]:e.max[r],v0:e.min[i],v1:e.max[i],cerca:o,herraje:!!e.herraje};n?.has(e.id)&&(s.frente=!0);let c=Dt(e);if(e.giro){let t=ae(on(e).map(e=>[a?-e[r]:e[r],e[i]]));s.contornos=[t],s.h0=Math.min(...t.map(e=>e[0])),s.h1=Math.max(...t.map(e=>e[0])),s.v0=Math.min(...t.map(e=>e[1])),s.v1=Math.max(...t.map(e=>e[1]))}else if(c&&c.eje!==r&&c.eje!==i){let[e]=D(c.eje);s.contornos=[c.contorno,...c.agujeros].map(t=>t.map(t=>{let n=e===r?t[0]:t[1],i=e===r?t[1]:t[0];return[a?-n:n,i]}))}return s}).sort((e,t)=>e.cerca-t.cerca)}function v0(e){let t=g.map(t=>e.max[t]-e.min[t]);return t.indexOf(Math.min(...t))}function y0(e){let t=new Map;for(let n of e){if(n.herraje)continue;let e=n.mueble??``;t.has(e)||t.set(e,[]),t.get(e).push(n)}return[...t.values()]}function b0(e){let t=new Set;for(let n of y0(e)){let e=n.filter(e=>v0(e)!==1);if(!e.length)continue;let r=Math.min(...e.map(e=>e.min[1]));for(let e of n)v0(e)===1&&e.max[1]<=r+.05&&t.add(e.id)}return t}var x0=.3;function S0(e){let t=[...e].sort((e,t)=>e[0]-t[0]),n=[];for(let e of t){let t=n[n.length-1];t&&e[0]<=t[1]+.05?t[1]=Math.max(t[1],e[1]):n.push([e[0],e[1]])}return n}function C0(e){let t=[];for(let n of y0(e)){let e=Math.min(...n.map(e=>e.min[2])),r=Math.max(...n.map(e=>e.max[2])),i=S0(n.filter(t=>v0(t)===0&&t.max[2]-t.min[2]>=.4*(r-e)).map(e=>[e.min[0],e.max[0]]));for(let e=1;e<i.length;e++){let r=i[e-1][1],a=i[e][0];if(a-r<1)continue;let o=S0(n.filter(e=>v0(e)===2&&e.min[0]<=r+x0&&e.max[0]>=a-x0).map(e=>[e.min[2],e.max[2]])),s=[];for(let e=1;e<o.length;e++){let t=o[e-1][1],n=o[e][0];n-t>=.5&&s.push([v(t),v(n)])}t.push({x0:v(r),x1:v(a),luces:s})}}return t}function w0(e){return{h0:Math.min(...e.map(e=>e.h0)),h1:Math.max(...e.map(e=>e.h1)),v0:Math.min(...e.map(e=>e.v0)),v1:Math.max(...e.map(e=>e.v1))}}var T0=[1,2,5,10,20,25,50,100,200],E0={ancho:297,alto:210,margen:10,rotulo:18},D0=22;function O0(e,t,n){let r=E0.ancho-2*E0.margen-66,i=E0.alto-2*E0.margen-E0.rotulo-66;for(let a of T0){let o=10/a;if((e+t)*o<=r&&(n+t)*o<=i)return a}return T0[T0.length-1]}function k0(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var J=e=>String(Math.round(e*100)/100);function A0(e,t,n,r,i){let a=1.2;return[`<line x1="${J(e)}" y1="${J(r)}" x2="${J(e)}" y2="${J(n+1.5)}" class="aux"/>`,`<line x1="${J(t)}" y1="${J(r)}" x2="${J(t)}" y2="${J(n+1.5)}" class="aux"/>`,`<line x1="${J(e)}" y1="${J(n)}" x2="${J(t)}" y2="${J(n)}" class="cota"/>`,`<line x1="${J(e-a)}" y1="${J(n+a)}" x2="${J(e+a)}" y2="${J(n-a)}" class="cota"/>`,`<line x1="${J(t-a)}" y1="${J(n+a)}" x2="${J(t+a)}" y2="${J(n-a)}" class="cota"/>`,`<text x="${J((e+t)/2)}" y="${J(n-1.2)}" class="num">${k0(i)}</text>`].join(``)}function j0(e,t,n,r,i){let a=1.2,o=(e+t)/2;return[`<line x1="${J(r)}" y1="${J(e)}" x2="${J(n-1.5)}" y2="${J(e)}" class="aux"/>`,`<line x1="${J(r)}" y1="${J(t)}" x2="${J(n-1.5)}" y2="${J(t)}" class="aux"/>`,`<line x1="${J(n)}" y1="${J(e)}" x2="${J(n)}" y2="${J(t)}" class="cota"/>`,`<line x1="${J(n-a)}" y1="${J(e+a)}" x2="${J(n+a)}" y2="${J(e-a)}" class="cota"/>`,`<line x1="${J(n-a)}" y1="${J(t+a)}" x2="${J(n+a)}" y2="${J(t-a)}" class="cota"/>`,`<text x="${J(n-1.2)}" y="${J(o)}" class="num" transform="rotate(-90 ${J(n-1.2)} ${J(o)})">${k0(i)}</text>`].join(``)}function M0(e,t,n,r,i,a,o,s=[]){let c=e=>r+(e-t.h0)*a,l=e=>i-(e-t.v0)*a,u=[];for(let t of e){let e=Math.max((t.h1-t.h0)*a,.1),n=Math.max((t.v1-t.v0)*a,.1),r=t.herraje?`herraje`:t.frente?`frente`:`pieza`;if(t.contornos){let e=t.contornos.map(e=>`M`+e.map(([e,t])=>`${J(c(e))} ${J(l(t))}`).join(`L`)+`Z`).join(``);u.push(`<path d="${e}" fill-rule="evenodd" class="${r}"/>`)}else u.push(`<rect x="${J(c(t.h0))}" y="${J(l(t.v1))}" width="${J(e)}" height="${J(n)}" class="${r}"/>`)}let d=t.h1-t.h0,p=t.v1-t.v0,m=s.length?i+12:i+9;if(s.length)for(let e of s){let t=c(e.x0),n=c(e.x1);n-t>=6&&u.push(A0(t,n,i+5,i+1.5,f(v(e.x1-e.x0),!1)));let r=t+Math.min(6,(n-t)/3);for(let[t,n]of e.luces)(n-t)*a<5||u.push(j0(l(t),l(n),r,r,f(v(n-t),!1)).replace(/class="aux"/g,`class="aux nada"`))}u.push(A0(c(t.h0),c(t.h1),m,i+1.5,f(v(d),!1))),u.push(j0(l(t.v0),l(t.v1),r-9,r-1.5,f(v(p),!1)));let h=l(t.v1)-4;if(o&&o.length>1){let e=l(t.v1)-6;for(let[n,r]of o)u.push(A0(c(n),c(r),e,l(t.v1)-1.5,f(v(r-n),!1)));h=e-6}return u.push(`<text x="${J(c(t.h0))}" y="${J(h)}" class="titulo-vista">${k0(h0[n])}</text>`),u.join(``)}function N0(e){let t=new Map;for(let n of e){if(!n.mueble)return;let e=t.get(n.mueble);t.set(n.mueble,e?[Math.min(e[0],n.min[0]),Math.max(e[1],n.max[0])]:[n.min[0],n.max[0]])}let n=[...t.values()].sort((e,t)=>e[0]-t[0]);for(let e=1;e<n.length;e++)if(n[e][0]<n[e-1][1]-.01)return;return n}function P0(e){let{ancho:t,alto:n,margen:r,rotulo:i}=E0,a=e.piezas.filter(e=>g.every(t=>Number.isFinite(e.min[t])&&Number.isFinite(e.max[t]))),o=[];o.push(`<rect x="${r}" y="${r}" width="${t-2*r}" height="${n-2*r}" class="marco"/>`);let s=1;if(a.length){let e=_0(a,`frente`,b0(a)),c=_0(a,`planta`),l=_0(a,`lateral`),u=w0(e),d=w0(c),f=w0(l),p=u.h1-u.h0,m=u.v1-u.v0,h=d.v1-d.v0;s=O0(p,h,m);let g=10/s,_=(p+h)*g+D0,v=(m+h)*g+D0,y=r+D0+(t-2*r-D0-_)/2,b=r+D0+(n-2*r-i-D0-v)/2+m*g;o.push(M0(e,u,`frente`,y,b,g,N0(a),C0(a))),o.push(M0(c,d,`planta`,y,b+D0+h*g,g)),o.push(M0(l,f,`lateral`,y+p*g+D0,b,g))}else o.push(`<text x="${t/2}" y="${n/2}" class="num">No hay piezas para dibujar.</text>`);let l=n-r-i;return o.push(`<line x1="${r}" y1="${l}" x2="${t-r}" y2="${l}" class="marco"/>`),o.push(`<line x1="${t-r-70}" y1="${l}" x2="${t-r-70}" y2="${n-r}" class="marco"/>`),o.push(`<text x="${r+4}" y="${l+8}" class="rotulo-titulo">${k0(e.titulo)}</text>`),o.push(`<text x="${r+4}" y="${l+14}" class="rotulo">Medidas en ${k0(c()===`cm`?`centímetros`:c()===`mm`?`milímetros`:c()===`m`?`metros`:`pulgadas`)} · Sistema europeo (ISO E) · Hecho con Taller CAD</text>`),o.push(`<text x="${t-r-66}" y="${l+8}" class="rotulo">Escala 1:${s}</text>`),o.push(`<text x="${t-r-66}" y="${l+14}" class="rotulo">Fecha ${k0(e.fecha)} · Hoja 1</text>`),`<svg xmlns="http://www.w3.org/2000/svg" width="${t}mm" height="${n}mm" viewBox="0 0 ${t} ${n}">${o.join(``)}</svg>`}function F0(e){let t=e=>k0(f(e,!1)),n=e.cortes.map(e=>`<tr><td>${k0(e.nombres.join(`, `))}</td><td class="n">${e.cantidad}</td><td class="n">${t(e.largo)}</td><td class="n">${t(e.ancho)}</td><td class="n">${t(e.espesor)}</td><td>${k0(e.material+(e.veta===`ancho`?` · veta a lo ancho`:``))}</td><td>${k0(An(e.cantosLargos,e.cantosCortos))}</td></tr>`).join(``),r=k0(c()),i=[`<h2>Lista de cortes</h2>`];i.push(e.cortes.length?`<table><thead><tr><th>Pieza</th><th>Cant.</th><th>Largo (${r})</th><th>Ancho (${r})</th><th>Esp. (${r})</th><th>Material</th><th>Canto</th></tr></thead><tbody>${n}</tbody></table>`:`<p>No hay piezas con espesor.</p>`);let a=n1(e.cortes);if(a.length){let e=e=>String(e).replace(`.`,`,`);i.push(`<p class="suave">${a.map(t=>k0(`${t.material}: ${t.piezas} piezas, ${e(t.m2)} m²${t.canto?`, ${e(t.canto)} m de tapacanto`:``}`)).join(` · `)}</p>`)}e.herrajes.length&&i.push(`<h2>Herrajes</h2><ul>${e.herrajes.map(e=>`<li>${k0(e.nombre)}: ${e.cantidad} ${e.unidad===`par`?e.cantidad===1?`par`:`pares`:`u.`}</li>`).join(``)}</ul>`),e.uniones?.length&&(i.push(`<h2>Perforaciones</h2><ul>${e.uniones.map(e=>`<li>${k0(e)}</li>`).join(``)}</ul>`),e.notaUniones&&i.push(`<p class="suave">${k0(e.notaUniones)}</p>`));let o=e.presupuesto;if(o&&o.total>0){let e=[];for(let t of o.materiales)t.precioPlaca&&e.push([`${t.material}: ${t.placas} placa${t.placas===1?``:`s`} × ${d0(t.precioPlaca)}`,d0(t.subtotal)]);for(let t of o.herrajes)t.precio&&e.push([`${t.nombre}: ${t.cantidad} ${t.unidad===`par`?t.cantidad===1?`par`:`pares`:`u.`} × ${d0(t.precio)}`,d0(t.subtotal)]);o.metrosCanto&&e.push([`Tapacanto: ${String(o.metrosCanto).replace(`.`,`,`)} m`,d0(o.canto)]),o.otros&&e.push([`Otros (tornillos, pegamento…)`,d0(o.otros)]),o.manoDeObra&&(e.push([`Materiales`,d0(o.totalMateriales)]),e.push([`Mano de obra`,d0(o.manoDeObra)])),i.push(`<h2>Presupuesto</h2><table class="presu"><tbody>${e.map(([e,t])=>`<tr><td>${k0(e)}</td><td class="n">${k0(t)}</td></tr>`).join(``)}<tr class="total"><td>TOTAL</td><td class="n">${k0(d0(o.total))}</td></tr></tbody></table>`),o.sinPrecio.length&&i.push(`<p class="suave">Sin precio cargado (no suman): ${k0(o.sinPrecio.join(`, `))}.</p>`)}return i.join(``)}var I0=`
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, Arial, sans-serif; color: #111; background: #ddd; }
.hoja { width: 297mm; height: 210mm; background: #fff; margin: 8mm auto; page-break-after: always; position: relative; overflow: hidden; }
.hoja:last-child { page-break-after: auto; }
.hoja.listas { height: auto; min-height: 210mm; overflow: visible; padding: 12mm 14mm; font-size: 10pt; }
.listas h1 { font-size: 15pt; margin: 0 0 2mm; }
.listas h2 { font-size: 12pt; margin: 5mm 0 2mm; }
table { border-collapse: collapse; width: 100%; }
th, td { border: 0.3mm solid #999; padding: 1mm 2mm; text-align: left; }
th { background: #eee; }
td.n, th.n { text-align: right; white-space: nowrap; }
table.presu { width: auto; min-width: 110mm; }
tr.total td { font-weight: 700; border-top: 0.6mm solid #111; }
.suave { color: #555; }
.barra { text-align: center; padding: 4mm; font-size: 11pt; }
.barra button { font: inherit; padding: 2mm 5mm; cursor: pointer; }
svg .pieza { fill: #fff; stroke: #111; stroke-width: 0.25; }
svg .frente { fill: none; stroke: #111; stroke-width: 0.2; stroke-dasharray: 1.6 0.9; }
svg .nada { display: none; }
svg .herraje { fill: #c8ccd0; stroke: #555; stroke-width: 0.15; }
svg .marco { fill: none; stroke: #111; stroke-width: 0.5; }
svg .cota { stroke: #1a56c4; stroke-width: 0.18; }
svg .aux { stroke: #1a56c4; stroke-width: 0.12; }
svg .num { fill: #1a56c4; font-size: 3px; text-anchor: middle; font-family: system-ui, Arial, sans-serif; }
svg .titulo-vista { font-size: 3.6px; font-weight: 700; font-family: system-ui, Arial, sans-serif; }
svg .rotulo-titulo { font-size: 6px; font-weight: 700; font-family: system-ui, Arial, sans-serif; }
svg .rotulo { font-size: 3.4px; font-family: system-ui, Arial, sans-serif; }
@media print { body { background: #fff; } .hoja { margin: 0; } .barra { display: none; } }
`;function L0(e){return`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${k0(e.titulo)}: planos</title><style>${I0}</style></head><body>
<div class="barra"><button onclick="print()">Imprimir o guardar como PDF</button> <span class="suave">En la ventana de imprimir elegí «Guardar como PDF», hoja A4 horizontal.</span></div>
<div class="hoja">${P0(e)}</div>
<div class="hoja listas"><h1>${k0(e.titulo)}</h1><p class="suave">${k0(e.fecha)} · Hoja 2</p>${F0(e)}</div>
<script>setTimeout(function(){print()},400)<\/script>
</body></html>`}var R0=`Clic en una cara y mové el mouse para darle espesor; clic para terminar, o escribí la distancia y Enter.`,z0=null,B0=null;function V0(e,t,n,r){return e.perfil&&e.perfil.eje!==t?v(r[t]):nn(e,t,n)}var H0={id:`empujar`,nombre:`Empujar/Tirar`,atajo:`p`,ayuda:R0,etiquetaMedidas:`Distancia`,mover(e,t){if(e.escena.limpiarAyudas(),!z0){let n=e.escena.tocar(t.ndc),r=n&&e.doc.buscar(n.id);n&&r&&!r.giro&&e.escena.resaltarCara(r,n.eje,n.lado,n.punto),e.globo(null);return}let n=z0,{origen:r,dir:i}=e.escena.rayo(t.ndc),a=k(n.punto,E(n.eje,n.lado),r,i);if(a===null)return;let o=V0(n.orig,n.eje,n.lado,n.punto),s=o+n.lado*Math.round(a),c=!1,l=e.escena.mundoPorPixel(n.punto)*10;for(let t of un(e.doc.visibles(),n.eje,n.orig.id)){let e=Math.abs(o+n.lado*a-t);e<l&&(l=e,s=t,c=!0)}n.delta=(s-o)*n.lado,U0(e,n,t,c?`En cara`:``)},abajo(e,t){if(z0){W0(e,z0.delta);return}let n=e.escena.tocar(t.ndc),r=n&&e.doc.buscar(n.id);if(n&&r){if(r.anclada)return e.ayuda(Ig([r]));if(r.giro)return e.ayuda(`${r.nombre} está inclinada: cambiá sus medidas en el panel, o ponela derecha (Inclinar 0°) para empujar sus caras.`);z0={orig:r,eje:n.eje,lado:n.lado,punto:n.punto,delta:0,inicio:{x:t.x,y:t.y},apretado:!0},e.ayuda(`Mové el mouse y hacé clic, o escribí la distancia y Enter. Esc cancela.`)}},arriba(e,t){z0&&z0.apretado&&(z0.apretado=!1,Math.hypot(t.x-z0.inicio.x,t.y-z0.inicio.y)>6&&W0(e,z0.delta))},escribir(e,t){let n=h(t);if(!n)return;let r=n[0];if(z0){let t=z0.delta<0?-1:1;W0(e,r<0?r:r*t)}else if(B0){let t=B0.delta<0?-1:1,n=r<0?r:r*t;e.doc.reemplazar(rn(B0.orig,B0.eje,B0.lado,n,B0.punto)),B0.delta=n,e.medidas(`Distancia`,f(Math.abs(n),!1))}},cancelar(e){z0=null,e.doc.limpiarTemporal(),e.escena.limpiarAyudas(),e.ayuda(R0)},desactivar(e){z0=null,B0=null,e.doc.limpiarTemporal(),e.escena.limpiarAyudas()}};function U0(e,t,n,r){let i=rn(t.orig,t.eje,t.lado,t.delta,t.punto);e.doc.temporal(i);let a=y(t.punto,x(E(t.eje,t.lado),t.delta));e.escena.linea(t.punto,a,vh[t.eje],!0),e.escena.marcador(a,vh[t.eje],9),e.medidas(`Distancia`,f(Math.abs(t.delta),!1)),e.globo([f(Math.abs(t.delta)),r].filter(Boolean).join(` · `),n)}function W0(e,t){if(!z0)return;let n=z0;if(z0=null,e.escena.limpiarAyudas(),e.globo(null),t===0){e.doc.limpiarTemporal(),e.ayuda(R0);return}let r=rn(n.orig,n.eje,n.lado,t,n.punto);r===n.orig?(e.doc.limpiarTemporal(),e.ayuda(`Esa cara no se puede empujar tanto: se cruzaría con otra parte de la forma.`)):(e.doc.reemplazar(r),B0={orig:n.orig,eje:n.eje,lado:n.lado,punto:n.punto,delta:t},e.medidas(`Distancia`,f(Math.abs(t),!1)),e.ayuda(`Listo. Escribí otra distancia y Enter para corregirla, o empujá otra cara.`))}var G0=`Clic en una pieza (mejor en una esquina), después clic donde va. Flechas: fijar eje · Ctrl: copiar · escribí la distancia y Enter.`,K0=null,q0=null,J0=null,Y0={valor:null};function X0(e,t){return Y0.valor=Y0.valor===t?null:t,K0&&(K0.bloqueo=Y0.valor,J0&&ev(e,K0,J0)),Y0.valor}var Z0={id:`mover`,nombre:`Mover / Copiar`,atajo:`m`,ayuda:G0,etiquetaMedidas:`Distancia`,mover(e,t){if(J0=t,e.escena.limpiarAyudas(),!K0){let n=qg(e,t);n&&n.tipo!==`En el suelo`?Yg(e,n,t):e.globo(null)}else ev(e,K0,t)},abajo(e,t){if(K0){tv(e,K0.delta);return}let n=e.escena.tocar(t.ndc),r=qg(e,t),i=n?.id??(r&&r.tipo!==`En el suelo`?$0(e,r.punto):null),a=i?e.doc.buscar(i):void 0;if(!a)return;let o=e.seleccion(),s=o.includes(a.id)?[...o]:e.elegibles(a.id),c=s.map(t=>e.doc.buscar(t)).filter(e=>!!e);!t.ctrl&&Pg(c).length?e.ayuda(`${Ig(c)} (Con Ctrl o «Copiar» sí se puede hacer una copia.)`):(K0={origs:c,base:r?r.punto:n.punto,bloqueo:Y0.valor,copia:t.ctrl,pegando:!1,delta:[0,0,0],inicio:{x:t.x,y:t.y},apretado:!0},e.seleccionar(s),e.ayuda(`Clic donde va. Flechas: fijar eje · Ctrl: copiar · escribí la distancia y Enter · Esc cancela.`))},arriba(e,t){K0&&K0.apretado&&(K0.apretado=!1,Math.hypot(t.x-K0.inicio.x,t.y-K0.inicio.y)>6&&tv(e,K0.delta))},tecla(e,t){if(!K0)return!1;let n={ArrowRight:0,ArrowLeft:1,ArrowUp:2,ArrowDown:null};if(t.key in n){let r=n[t.key];return K0.bloqueo=K0.bloqueo===r?null:r,J0&&ev(e,K0,J0),!0}return t.key===`Control`&&!t.repeat&&!K0.pegando&&(K0.copia=!K0.copia,J0&&ev(e,K0,J0),!0)},escribir(e,t){let n=t.trim(),r=/^[x*]\s*(\d+)$/i.exec(n);if(r&&q0&&q0.copia&&!K0){let t=Math.min(parseInt(r[1],10),100),n=e.doc.nombresUsados(),i=[],a={todas:e.doc.todas(),usados:e.doc.mueblesUsados()};for(let e=2;e<=t;e++)i.push(...Sn(q0.origs,x(q0.delta,e),n,a));i.length&&e.doc.agregar(...i),e.ayuda(`Listo: ${t} copias en fila.`);return}let i=h(n);if(!i)return;let a=i[0],o=(e,t)=>C(e)>1e-6?x(e,1/C(e)):t===null?null:E(t);if(K0){let t=o(K0.delta,K0.bloqueo);t&&tv(e,T(x(t,a)))}else if(q0){let t=o(q0.delta,null);if(!t)return;let n=T(x(t,a)),r=q0.origs.map((t,r)=>{let i=e.doc.buscar(q0.idsResultado[r]);return{...an(t,n),id:q0.idsResultado[r],nombre:i?.nombre??t.nombre}});e.doc.reemplazar(...r),q0.delta=n,e.medidas(`Distancia`,f(Math.abs(a),!1))}},cancelar(e){K0=null,e.doc.limpiarTemporal(),e.escena.limpiarAyudas(),e.globo(null),e.ayuda(G0)},desactivar(e){K0=null,q0=null,e.doc.limpiarTemporal(),e.escena.limpiarAyudas()}};function Q0(e,t){t.length!==0&&(K0={origs:t,base:gn(t).min,bloqueo:Y0.valor,copia:!0,pegando:!0,delta:[0,0,0],inicio:{x:-1e6,y:-1e6},apretado:!1},e.ayuda(`Mové el mouse y hacé clic donde va lo pegado (se apoya en caras y en el suelo). Esc cancela.`),J0&&ev(e,K0,J0))}function $0(e,t){for(let n of e.doc.todas())if(!n.oculta&&[0,1,2].every(e=>t[e]>=n.min[e]-1e-6&&t[e]<=n.max[e]+1e-6))return n.id;return null}function ev(e,t,n){e.escena.limpiarAyudas();let r=new Set(t.copia?[]:t.origs.map(e=>e.id)),i=null,a=``,o=!1;if(t.bloqueo!==null){let{origen:r,dir:o}=e.escena.rayo(n.ndc),s=k(t.base,E(t.bloqueo),r,o);if(s===null)return;i=y(t.base,x(E(t.bloqueo),v(s,1))),a=`Eje ${_[t.bloqueo]} (fijo)`}else if(t.pegando){let t=qg(e,n,{proyectar:!1});if(!t)return;i=t.punto,a=t.tipo===`En el suelo`?``:t.tipo;for(let n of t.guias)e.escena.linea(n.a,n.b,n.color,!0);e.escena.marcador(i,Xg(t.tipo)),o=!0}else{let s=qg(e,n,{plano:{eje:2,valor:t.base[2]},ignorar:r,proyectar:!1,desde:t.base,ejes:[0,1,2]});if(!s)return;i=s.punto,a=[s.tipo!==`En el plano`&&s.tipo!==`En el suelo`&&s.tipo!==`En cara`?s.tipo:``,s.alineado?`Alineado`:``].filter(Boolean).join(` · `);for(let t of s.guias)e.escena.linea(t.a,t.b,t.color,!0);o=s.guias.some(e=>e.a===t.base),e.escena.marcador(i,Xg(s.tipo))}t.delta=T(b(i,t.base));let s=t.origs.map(e=>an(e,t.delta));e.doc.limpiarTemporal(!1),t.copia?e.doc.temporalesNuevas(s.map((e,t)=>({...e,id:`tmp-copia-${t}`}))):e.doc.temporal(...s);let c=O(t.delta);c!==null&&!a&&(a=`En eje ${_[c]}`),o||e.escena.linea(t.base,i,c===null?`#333333`:vh[c],!0),e.medidas(`Distancia`,f(C(t.delta),!1));let l=t.origs.length>1?`${t.origs.length} piezas`:``,u=t.pegando?`Pegar`:t.copia?`+ copia`:``;e.globo([t.pegando?``:f(C(t.delta)),a,l,u].filter(Boolean).join(` · `),n)}function tv(e,t){if(!K0)return;let n=K0;if(K0=null,e.escena.limpiarAyudas(),e.globo(null),e.doc.limpiarTemporal(!1),C(t)===0&&!n.pegando)e.doc.limpiarTemporal(),e.ayuda(G0);else if(!n.copia&&Pg(n.origs).length)e.doc.limpiarTemporal(),e.ayuda(Ig(n.origs));else{if(n.copia){let r=Sn(n.origs,t,e.doc.nombresUsados(),{todas:e.doc.todas(),usados:e.doc.mueblesUsados()});e.doc.agregar(...r),q0=n.pegando?null:{origs:n.origs,idsResultado:r.map(e=>e.id),copia:!0,delta:t},e.seleccionar(r.map(e=>e.id)),e.ayuda(n.pegando?`Pegado.`:`Copiado. Escribí x3 y Enter para hacer 3 copias en fila, o una distancia para corregir.`)}else e.doc.reemplazar(...n.origs.map(e=>an(e,t))),q0={origs:n.origs,idsResultado:n.origs.map(e=>e.id),copia:!1,delta:t},e.ayuda(`Movido. Escribí otra distancia y Enter para corregir.`);e.medidas(`Distancia`,f(C(t),!1))}}function nv(e,t){return e.map(e=>{let n={...e};return t?n.oculta=!0:delete n.oculta,n})}function rv(e){return e.filter(e=>e.oculta)}var iv=10,av=e=>Math.round(v(e)*iv*10)/10,ov=e=>String(Math.round(e*iv*100)/100);function sv(e){return e.filter(e=>g.every(t=>e.max[t]-e.min[t]>0))}function cv(e){return e.giro?lv(e).map(({v:t})=>{let n=t.map(t=>M(e,t));return{normal:uv(...n),v:n}}):lv(e)}function lv(e){if(e.perfil)return Bt(e).map(([e,t,n])=>({normal:uv(e,t,n),v:[e,t,n]}));let[t,n,r]=e.min,[i,a,o]=e.max,s=e=>[e&1?i:t,e&2?a:n,e&4?o:r],c=[[[-1,0,0],[0,4,6,2]],[[1,0,0],[1,3,7,5]],[[0,-1,0],[0,1,5,4]],[[0,1,0],[2,6,7,3]],[[0,0,-1],[0,2,3,1]],[[0,0,1],[4,5,7,6]]],l=[];for(let[e,[t,n,r,i]]of c)l.push({normal:e,v:[s(t),s(n),s(r)]}),l.push({normal:e,v:[s(t),s(r),s(i)]});return l}function uv(e,t,n){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],a=[r[1]*i[2]-r[2]*i[1],r[2]*i[0]-r[0]*i[2],r[0]*i[1]-r[1]*i[0]],o=Math.hypot(...a)||1;return a.map(e=>Math.round(e/o*1e6)/1e6)}function dv(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[^A-Za-z0-9_-]+/g,`_`).replace(/^_+|_+$/g,``)||`pieza`}function fv(e,t=`modelo`){let n=dv(t),r=[`solid ${n}`];for(let t of sv(e))for(let e of cv(t)){r.push(`facet normal ${e.normal.join(` `)}`,`outer loop`);for(let t of e.v)r.push(`vertex ${ov(t[0])} ${ov(t[1])} ${ov(t[2])}`);r.push(`endloop`,`endfacet`)}return r.push(`endsolid ${n}`),r.join(`
`)+`
`}function pv(e){let t=[`# Taller CAD · medidas en mm`],n=1,r=new Map;for(let i of sv(e)){let e=dv(i.mueble?`${i.mueble}_${i.nombre}`:i.nombre),a=r.get(e)??0;if(r.set(e,a+1),a&&(e+=`_${a+1}`),t.push(`o ${e}`),i.perfil||i.giro)for(let e of cv(i).map(e=>e.v)){for(let[n,r,i]of e)t.push(`v ${ov(n)} ${ov(i)} ${ov(-r)}`);t.push(`f ${n} ${n+1} ${n+2}`),n+=3}else{for(let e=0;e<8;e++){let n=e&1?i.max[0]:i.min[0],r=e&2?i.max[1]:i.min[1],a=e&4?i.max[2]:i.min[2];t.push(`v ${ov(n)} ${ov(a)} ${ov(-r)}`)}for(let e of[[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3],[0,2,3,1],[4,5,7,6]])t.push(`f ${e.map(e=>e+n).join(` `)}`);n+=8}}return t.join(`
`)+`
`}function mv(e,t,n){if(!e.perfil)return;let r=en(e),i=e.perfil.eje;if(Math.abs(r[i]*iv-n)>.05)return;let[a]=g.filter(e=>e!==i),o=Math.abs(r[a]*iv-t)>.05,s=e=>e.map(([e,t])=>o?[av(t),av(r[a]-e)]:[av(e),av(t)]);return[e.perfil.contorno,...e.perfil.agujeros??[]].map(s)}function hv(e){let t=sv(e).filter(e=>!e.herraje).map(e=>{let[t,n,r]=[...en(e)].sort((e,t)=>t-e),i=mv(e,av(t),av(r));return{nombre:e.nombre,material:pn(e.material),largo:av(t),ancho:av(n),espesor:av(r),x:0,y:0,...i?{contornos:i}:{}}}).sort((e,t)=>e.material.localeCompare(t.material)||t.ancho-e.ancho||t.largo-e.largo),n=0,r=0,i=0,a=``;for(let e of t){let t=a!==``&&e.material!==a;(t||n>0&&n+e.largo>2750)&&(n=0,r+=i+20+(t?100:0),i=0),a=e.material,e.x=n,e.y=r,n+=e.largo+20,i=Math.max(i,e.ancho)}return t}function gv(e){let t=[],n=(e,n)=>t.push(String(e),String(n)),r=(e,t,r)=>{n(0,`LINE`),n(8,e),n(10,t[0]),n(20,t[1]),n(30,0),n(11,r[0]),n(21,r[1]),n(31,0)};n(0,`SECTION`),n(2,`HEADER`),n(9,`$INSUNITS`),n(70,4),n(0,`ENDSEC`),n(0,`SECTION`),n(2,`ENTITIES`);for(let t of hv(e)){let e=dv(t.material).toUpperCase().slice(0,31),[i,a,o,s]=[t.x,t.y,t.x+t.largo,t.y+t.ancho].map(e=>Math.round(e*100)/100);if(t.contornos){let n=e=>Math.round(e*100)/100;for(let o of t.contornos)for(let t=0;t<o.length;t++){let s=o[t],c=o[(t+1)%o.length];r(e,[n(i+s[0]),n(a+s[1])],[n(i+c[0]),n(a+c[1])])}}else r(e,[i,a],[o,a]),r(e,[o,a],[o,s]),r(e,[o,s],[i,s]),r(e,[i,s],[i,a]);let c=Math.max(4,Math.min(25,t.ancho/6));n(0,`TEXT`),n(8,`TEXTOS`),n(10,i+c*.6),n(20,a+c*.6),n(30,0),n(40,c),n(1,`${t.nombre} ${t.largo}x${t.ancho}x${t.espesor}`.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``))}return n(0,`ENDSEC`),n(0,`EOF`),t.join(`
`)+`
`}var _v={es:`es-AR`,en:`en-US`,pt:`pt-BR`};document.documentElement.lang=me(),document.title=xe(document.title),Ee(document.documentElement),De(document.documentElement);{let e=document.querySelector(`#idioma`);if(e){for(let t of ce)e.add(new Option(t.nombre,t.id));e.value=me(),e.addEventListener(`change`,()=>{let t=ce.find(t=>t.id===e.value);t&&t.id!==me()&&(he(t.id),location.reload())})}}function vv(e){if(me()===`es`)return e;let t=new DOMParser().parseFromString(e,`text/html`);return t.documentElement.lang=me(),Ee(t.documentElement),`<!doctype html>
`+t.documentElement.outerHTML}var Y=e=>document.querySelector(e),yv=`taller-cad:modelo`,bv=`taller-cad:material`,xv=`taller-cad:unidad`;{let e=localStorage.getItem(xv);s(e)&&o(e)}function Sv(){let e=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,t=document.documentElement;if(!e)return Cv();let n=window.innerHeight>window.innerWidth,r=n?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height),i=window.innerHeight>=r-40,a=window.innerHeight>=r-2;t.style.setProperty(`--arriba`,i&&n?`54px`:`0px`),t.style.setProperty(`--abajo`,a?n?`78px`:`24px`:`0px`),Cv()}function Cv(){if(!/[?&]diag=1/.test(location.search))return;let e=document.getElementById(`diag`);e||(e=document.createElement(`div`),e.id=`diag`,document.body.appendChild(e));let t=getComputedStyle(document.body),n=window.visualViewport;e.textContent=[`pantalla ${screen.width}×${screen.height}`,`ventana ${window.innerWidth}×${window.innerHeight}`,`visible ${n?`${Math.round(n.width)}×${Math.round(n.height)} zoom ${n.scale.toFixed(2)}`:`-`}`,`ancho doc ${document.documentElement.scrollWidth} / ${document.documentElement.clientWidth}`,`relleno arriba ${t.paddingTop} abajo ${t.paddingBottom}`].join(`
`)}Sv(),window.addEventListener(`resize`,Sv),window.visualViewport?.addEventListener(`resize`,Sv);var wv={seleccionar:sg,rectangulo:xg,linea:ug,circulo:Hh,placa:dg,empujar:Nh,mover:cg,rotar:pg,cinta:mg,borrar:qh,orbitar:lg,desplazar:ng,vertodo:gg,nuevo:Qh,abrir:eg,guardar:hg,deshacer:Sg,rehacer:fg,camara:Ih,mueble:Ph,cortes:Uh,agrupar:tg,desagrupar:Cg,copiarcortes:Gh,csv:Kh,plantillas:ig,optimizador:Yh,presupuesto:Fh,planos:$h,anclar:Mh,exportar:vg,compartir:ag,instalar:og,conclaude:bg,copiarpedido:Gh,abrirclaude:Yh,armarreceta:Ph,copiarlink:Gh,mandarlink:_g,ver:Zh,oculto:Xh,cafe:Wh,bienvenida:Vh,despiece:Jh,copiarpresupuesto:Gh,editarplantilla:yg};function Tv(e){let t=jh(wv[e]);return t.setAttribute(`aria-hidden`,`true`),t}var Ev=0,Dv=0,Ov=0;function kv(){document.querySelector(`[data-accion=despiece]`)?.setAttribute(`aria-pressed`,String(Dv>0))}function Av(e){Dv=e?.8:0,kv(),e&&(Kv(o_),Q.ayuda(`Despiece: clic en una pieza para ver su nombre y medidas. Despiece otra vez (o cualquier cambio) lo vuelve a armar.`)),cancelAnimationFrame(Ov);let t=Ev,n=performance.now(),r=e=>{let i=Math.min(1,(e-n)/450),a=1-(1-i)**3;Ev=t+(Dv-t)*a,Hv(),i<1&&(Ov=requestAnimationFrame(r))};Ov=requestAnimationFrame(r)}function jv(){cancelAnimationFrame(Ov),Ev=0,Dv=0,kv()}var X=new gr,Mv=new Sh(Y(`#vista`)),Z=[],Nv=null,Pv=localStorage.getItem(yv);Pv&&X.cargarJSON(Pv,!1);var Fv=Y(`#globo`),Iv=Y(`#unidad`);for(let t of e)Iv.add(new Option(t.nombre,t.id));Iv.value=a();function Lv(){for(let e of document.querySelectorAll(`.unidad`))e.textContent=c()}Iv.addEventListener(`change`,()=>{s(Iv.value)&&(o(Iv.value),localStorage.setItem(xv,Iv.value),Lv(),Vv.value=``,Hv(),Q.ayuda(`Medidas en ${e.find(e=>e.id===a()).nombre.toLowerCase()}. Igual podés escribir 18mm, 1,8cm, 0,6m o 3/4" con su unidad.`))});function Rv(e,t){t&&e.add(new Option(`Sin material`,``));for(let t of dn)e.add(new Option(t.nombre,t.id))}var zv=Y(`#material-actual`);Rv(zv,!1),zv.value=fn(localStorage.getItem(bv)??void 0)?.id??`mel18`,zv.addEventListener(`change`,()=>{localStorage.setItem(bv,zv.value),Wv.activar?.(Q)});var Bv=Y(`#material-pieza`);Rv(Bv,!0),Bv.addEventListener(`change`,()=>{let e=fn(Bv.value),t=Z.map(e=>X.buscar(e)).filter(e=>!!e);t.length!==0&&X.reemplazar(...t.map(t=>{let n={...t,color:e?e.color:t.color};return e?n.material=e.id:delete n.material,n}))});var Vv=Y(`#medidas`),Q={doc:X,escena:Mv,seleccion:()=>Z,materialActual:()=>zv.value,editando:()=>Nv,editarMueble(e){Nv=e;let t=Y(`#editando`);t.hidden=!e,e&&(t.querySelector(`b`).textContent=e),Hv()},elegibles:e=>y1(X.todas(),e,Nv),seleccionar(e){Z=[...new Set(e)],Hv()},ayuda:e=>Y(`#ayuda`).textContent=e,medidas(e,t){Y(`#etiqueta-medidas`).textContent=e,document.activeElement!==Vv&&(Vv.value=t)},globo(e,t){!e||!t?Fv.hidden=!0:(Fv.textContent=e,Fv.style.left=`${t.x+(t.tactil?-20:16)}px`,Fv.style.top=`${t.y+(t.tactil?-64:18)}px`,Fv.hidden=!1)}};function Hv(){Z=Z.filter(e=>X.buscar(e)&&!X.buscar(e).oculta),Nv&&!X.todas().some(e=>e.mueble===Nv)&&Q.editarMueble(null);let e=X.visibles(),t=Ev>0?Cn(e,Ev):e;Mv.sincronizar(t,new Set(Z),c2(e,t)),dy()}X.alCambiar(()=>{Ev>0&&jv(),Hv(),localStorage.setItem(yv,X.aJSON()),Y(`[data-accion=deshacer]`).disabled=!X.puedeDeshacer(),Y(`[data-accion=rehacer]`).disabled=!X.puedeRehacer()});var Uv=[o_,__,v_,Z_,Q_,H0,Z0,s_,f_,c_,`div`,l_,u_],Wv=o_,Gv=Y(`#herramientas`);for(let e of Uv){if(e===`div`){Gv.insertAdjacentHTML(`beforeend`,`<div class="div"></div>`);continue}let t=document.createElement(`button`);t.dataset.herramienta=e.id;let n=e.atajo===` `?`Espacio`:e.atajo.toUpperCase();t.title=`${e.nombre} (${n})`,t.setAttribute(`aria-label`,e.nombre),t.appendChild(Tv(e.id)),t.addEventListener(`click`,()=>Kv(e)),Gv.appendChild(t)}{let e=document.createElement(`button`);e.title=`Ver todo (Shift+Z)`,e.className=`ver-todo`,e.setAttribute(`aria-label`,`Ver todo`),e.appendChild(Tv(`vertodo`)),e.addEventListener(`click`,()=>Mv.verTodo(X.todas())),Gv.appendChild(e)}function Kv(e){if(Wv!==e){Ev>0&&![`seleccionar`,`orbitar`,`desplazar`].includes(e.id)&&Av(!1),Wv.cancelar?.(Q),Wv.desactivar?.(Q),Wv=e,Y(`#ejes-tactil`).hidden=e.id!==`mover`,Q.ayuda(e.ayuda),Wv.activar?.(Q),Q.medidas(e.etiquetaMedidas,``),Q.globo(null),Mv.limpiarAyudas();for(let t of Gv.querySelectorAll(`button[data-herramienta]`))t.classList.toggle(`activa`,t.dataset.herramienta===e.id);Mv.lienzo.style.cursor=e.id===`desplazar`?`grab`:e.id===`seleccionar`||e.id===`orbitar`?`default`:`crosshair`}}var qv={shift:!1,ctrl:!1};function Jv(e,t=e.clientX,n=e.clientY){return{x:t,y:n,ndc:Mv.ndcDesdePx(t,n),shift:e.shiftKey||qv.shift,ctrl:e.ctrlKey||e.metaKey||qv.ctrl,tactil:e.pointerType===`touch`}}Mv.lienzo.addEventListener(`pointerdown`,e=>{if(e.pointerType===`touch`)return ey(e);e.button===0&&(document.activeElement instanceof HTMLInputElement&&document.activeElement.blur(),Mv.lienzo.setPointerCapture(e.pointerId),Wv.abajo?.(Q,Jv(e)))}),Mv.lienzo.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return ty(e);e.buttons&6||Wv.mover?.(Q,Jv(e))}),Mv.lienzo.addEventListener(`pointerup`,e=>{if(e.pointerType===`touch`)return ny(e);e.button===0&&Wv.arriba?.(Q,Jv(e))}),Mv.lienzo.addEventListener(`pointercancel`,e=>{e.pointerType===`touch`&&ny(e,!0)}),Mv.lienzo.addEventListener(`pointerleave`,e=>{e.pointerType!==`touch`&&Q.globo(null)});var Yv=new Map,$=null,Xv=160,Zv={rectangulo:`Con el dedo: arrastrá de una esquina a la otra (tocar solo no dibuja).`,placa:`Con el dedo: arrastrá de una esquina a la otra (tocar solo no dibuja).`,empujar:`Con el dedo: apoyá en una cara y arrastrá (tocar solo no hace nada).`,mover:`Con el dedo: apoyá en la pieza y arrastrala (tocar solo no la mueve). «Copiar» deja una copia.`},Qv=10;function $v(){if(!$||$.enviado||$.gesto)return;clearTimeout($.espera),$.enviado=!0,document.activeElement instanceof HTMLInputElement&&document.activeElement.blur();let e=$.ultimo;Wv.mover?.(Q,Jv(e,$.x0,$.y0)),Wv.abajo?.(Q,Jv(e,$.x0,$.y0)),(e.clientX!==$.x0||e.clientY!==$.y0)&&Wv.mover?.(Q,Jv(e))}function ey(e){Yv.set(e.pointerId,{x:e.clientX,y:e.clientY}),Yv.size===1?($={id:e.pointerId,x0:e.clientX,y0:e.clientY,t0:performance.now(),enviado:!1,gesto:!1,espera:0,ultimo:e},Zv[Wv.id]||($.espera=window.setTimeout($v,Xv))):($&&!$.gesto&&(clearTimeout($.espera),$.enviado&&Wv.cancelar?.(Q),$.gesto=!0),Q.globo(null))}function ty(e){Yv.has(e.pointerId)&&(Yv.set(e.pointerId,{x:e.clientX,y:e.clientY}),$&&!$.gesto&&e.pointerId===$.id&&($.ultimo=e,$.enviado?Wv.mover?.(Q,Jv(e)):Math.hypot(e.clientX-$.x0,e.clientY-$.y0)>Qv&&$v()))}function ny(e,t=!1){Yv.delete(e.pointerId),$&&e.pointerId===$.id&&!$.gesto&&!t&&!$.enviado&&Zv[Wv.id]?Q.ayuda(Zv[Wv.id]):$&&e.pointerId===$.id&&!$.gesto&&!t&&($.ultimo=e,$v(),Wv.mover?.(Q,Jv(e)),Wv.arriba?.(Q,Jv(e))),Yv.size===0&&($&&clearTimeout($.espera),$=null)}for(let e of document.querySelectorAll(`#tactil [data-tecla]`))e.addEventListener(`click`,()=>{let t=e.dataset.tecla;t===`esc`?window.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`})):(qv[t]=!qv[t],e.setAttribute(`aria-pressed`,String(qv[t])))});var ry=[...document.querySelectorAll(`#ejes-tactil [data-eje-tactil]`)];for(let e of ry)e.addEventListener(`click`,()=>{let t=X0(Q,Number(e.dataset.ejeTactil));for(let e of ry)e.setAttribute(`aria-pressed`,String(t!==null&&Number(e.dataset.ejeTactil)===t));Q.ayuda(t===null?`Eje suelto: se mueve libre.`:`Se mueve solo por el eje ${[`rojo`,`verde`,`azul`][t]}. Tocalo de nuevo para soltarlo.`)});Mv.lienzo.addEventListener(`contextmenu`,e=>e.preventDefault());var iy=new Map(Uv.filter(e=>e!==`div`).map(e=>[e.atajo,e]));window.addEventListener(`keydown`,e=>{if(document.querySelector(`dialog[open]`))return;let t=e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement,n=e.ctrlKey||e.metaKey;if(e.target===Vv){e.key===`Enter`?(Wv.escribir?.(Q,Vv.value),Vv.value=``,Vv.blur(),e.preventDefault()):e.key===`Escape`&&(Vv.value=``,Vv.blur());return}if(n&&e.key.toLowerCase()===`s`){e.preventDefault(),My();return}if(t)return;if(n&&!e.shiftKey&&e.key.toLowerCase()===`z`){e.preventDefault(),Wv.cancelar?.(Q),X.deshacer();return}if(n&&(e.key.toLowerCase()===`y`||e.shiftKey&&e.key.toLowerCase()===`z`)){e.preventDefault(),Wv.cancelar?.(Q),X.rehacer();return}if(Wv.tecla?.(Q,e)){e.preventDefault();return}if(e.key===`Escape`){if(Wv.cancelar?.(Q),Wv===o_){if(Nv){let e=Nv;Q.editarMueble(null),Q.seleccionar(X.todas().filter(t=>t.mueble===e).map(e=>e.id))}else Q.seleccionar([])}return}if(n&&!e.altKey){let t=e.key.toLowerCase();if(t===`g`){e.preventDefault(),(e.shiftKey?Ay:ky)();return}let n={c:Ey,v:Dy,d:Oy,a:()=>Q.seleccionar(X.todas().filter(e=>!e.oculta).map(e=>e.id))};n[t]&&(e.preventDefault(),n[t]());return}if(e.altKey)return;if(e.shiftKey&&e.key.toLowerCase()===`z`){Mv.verTodo(X.todas());return}if(/^[0-9.,\-xX;*]$/.test(e.key)&&Wv.escribir){e.preventDefault(),Vv.focus(),Vv.value=e.key;return}let r=iy.get(e.key.toLowerCase());r&&(e.preventDefault(),Kv(r))});var ay=`taller-cad:anclar-primera`,oy=Y(`#anclar-primera`);X.anclarPrimera=localStorage.getItem(ay)!==`no`,oy.checked=X.anclarPrimera,oy.addEventListener(`change`,()=>{X.anclarPrimera=oy.checked,localStorage.setItem(ay,X.anclarPrimera?`si`:`no`),Q.ayuda(X.anclarPrimera?`Lo primero que dibujes o armes en un modelo vacío va a quedar anclado.`:`Lo primero que dibujes queda suelto, como en SketchUp.`)});{let e=X.todas().length;X.alCambiar(()=>{let t=X.todas();e===0&&t.length>0&&t.every(e=>e.anclada)&&X.anclarPrimera&&setTimeout(()=>Q.ayuda(`La primera pieza quedó anclada (fija), como en Inventor: armá el resto desde ella. «Soltar» en el panel la libera.`),0),e=t.length})}var sy=Y(`#info`),cy=Y(`#panel`),ly=Y(`#asa`);ly.addEventListener(`click`,()=>{let e=cy.classList.toggle(`abierto`);ly.setAttribute(`aria-expanded`,String(e)),e&&(cy.scrollTop=0)});function uy(){return Z.length===1?X.buscar(Z[0]):void 0}function dy(){let e=uy();sy.hidden=!e;let t=Y(`#info-vacia`);if(t.hidden=!!e,Y(`.opcion-anclar`).hidden=Z.length>0,Z.length>1){let e=gn(Z.map(e=>X.buscar(e)).filter(e=>!!e)),n=[0,1,2].map(t=>f(e.max[t]-e.min[t],!1));t.textContent=`${Z.length} piezas elegidas · el conjunto mide ${n[0]} × ${n[1]} × ${n[2]} cm. Moverlas, copiarlas o girarlas las afecta a todas.`}else t.textContent=`Elegí una pieza con Seleccionar (Espacio) para ver y cambiar sus medidas. Shift+clic o un recuadro eligen varias.`;Y(`#girar`).hidden=Z.length===0;{let t=Z.map(e=>X.buscar(e)).filter(e=>!!e),n=t.length>0&&t.every(e=>e.anclada),r=Y(`[data-accion=anclar]`);r.lastChild.textContent=n?`Soltar`:`Anclar`,r.setAttribute(`aria-pressed`,String(n));for(let t of sy.querySelectorAll(`fieldset`))t.disabled=!!e?.anclada}let n=T1(X.todas(),Z);Y(`#asa-texto`).textContent=Z.length===0?`Pieza y lista de piezas`:n?`Mueble: ${n}`:e?`Pieza: ${e.nombre}`:`${Z.length} piezas elegidas`;let r=Z.map(e=>X.buscar(e)).filter(e=>!!e),i=new Set(r.map(e=>e.material??``));document.activeElement!==Bv&&(Bv.value=i.size===1?[...i][0]:``);let o=r.map(e=>hn(e)).filter(e=>!!e),s=Y(`#aviso-espesor`);if(s.hidden=o.length===0,s.textContent=r.length===1?o[0]??``:`${o.length} piezas no tienen el espesor de su material.`,e){let t=en(e),n={nombre:e.nombre,m0:f(t[0],!1),m1:f(t[1],!1),m2:f(t[2],!1),p0:f(e.min[0],!1),p1:f(e.min[1],!1),p2:f(e.min[2],!1),color:e.color};for(let[e,t]of Object.entries(n)){let n=sy.elements.namedItem(e);document.activeElement!==n&&(n.value=t)}let r=a()===`in`?`mm`:`in`;Y(`#equivalencia`).textContent=`En ${r===`in`?`pulgadas`:`milímetros`}: ${t.map(e=>f(e,!1,r)).join(` × `)}${r===`in`?`″`:` mm`}`}let c=T1(X.todas(),Z),l=Y(`#nombre-mueble`);Y(`#fila-nombre-mueble`).hidden=!c,c&&document.activeElement!==l&&(l.value=c),Y(`[data-accion=agrupar]`).hidden=!!c||Z.length===0,Y(`[data-accion=desagrupar]`).hidden=!Ty().some(e=>e.mueble),Y(`[data-accion=editarplantilla]`).hidden=!(c&&fr(X.todas(),c)),c&&(Y(`#info-vacia`).hidden=!1),xy(r),by(r),my(r),hy(r);let u=Y(`#lista`);u.innerHTML=``;let d=e=>{let t=e.every(e=>e.oculta),n=document.createElement(`button`);return n.type=`button`,n.className=`ojito`,n.title=t?`Mostrar`:`Ocultar (sigue contando en cortes y planos)`,n.setAttribute(`aria-label`,n.title),n.append(Tv(t?`oculto`:`ver`)),n.addEventListener(`click`,n=>{n.stopPropagation();let r=new Set(e.map(e=>e.id));X.reemplazar(...nv(X.todas().filter(e=>r.has(e.id)),!t))}),n.addEventListener(`dblclick`,e=>e.stopPropagation()),n},p=rv(X.todas()).length;Y(`[data-accion=mostrartodo]`).hidden=p===0;let m=(e,t)=>{let n=document.createElement(`li`);n.className=[Z.includes(e.id)?`sel`:``,t?`hija`:``,e.oculta?`oculta`:``].filter(Boolean).join(` `);let r=en(e).map(e=>f(e,!1)),i=document.createElement(`span`);i.append(d([e]),document.createTextNode(e.nombre)),e.anclada&&i.append(` `,Tv(`anclar`));let a=document.createElement(`span`);a.textContent=`${r[0]} × ${r[1]} × ${r[2]}`,n.append(i,a),n.addEventListener(`click`,t=>{e.oculta?Q.ayuda(`«${e.nombre}» está oculta: tocá el ojito para verla.`):(e.mueble&&Nv!==e.mueble?Q.editarMueble(e.mueble):!e.mueble&&Nv&&Q.editarMueble(null),t.shiftKey||t.ctrlKey?Q.seleccionar(Z.includes(e.id)?Z.filter(t=>t!==e.id):[...Z,e.id]):Q.seleccionar([e.id]))}),u.appendChild(n)};for(let e of E1(X.todas())){if(!e.mueble){m(e.piezas[0],!1);continue}let t=e.mueble,n=e.piezas.map(e=>e.id),r=document.createElement(`li`),i=e.piezas.every(e=>e.oculta);r.className=[`mueble`,n.length&&n.every(e=>Z.includes(e))?`sel`:``,Nv===t?`en-edicion`:``,i?`oculta`:``].filter(Boolean).join(` `);let a=document.createElement(`span`);a.append(d(e.piezas),Tv(`mueble`),document.createTextNode(t)),e.piezas.every(e=>e.anclada)&&a.append(` `,Tv(`anclar`));let o=document.createElement(`span`);o.textContent=`${n.length} piezas`,r.append(a,o),r.title=`Clic: elegir el mueble · doble clic: editar sus piezas`,r.addEventListener(`click`,()=>{Nv&&Q.editarMueble(null),Q.seleccionar(e.piezas.filter(e=>!e.oculta).map(e=>e.id))}),r.addEventListener(`dblclick`,()=>{Q.editarMueble(t),Q.seleccionar([])}),u.appendChild(r);for(let t of e.piezas)m(t,!0)}Y(`#cuenta`).textContent=X.todas().length?`(${X.todas().length})`:``}sy.addEventListener(`submit`,e=>e.preventDefault()),sy.addEventListener(`change`,e=>{let t=e.target,n=uy();if(!n)return;let r={...n,min:[...n.min],max:[...n.max]};if(t.name===`nombre`)r.nombre=t.value.trim().slice(0,80)||n.nombre;else if(t.name===`color`)r.color=t.value;else{let e=h(t.value),i=Number(t.name[1]);if(!e){dy();return}let a=v(e[0]);if(t.name[0]===`m`&&n.perfil&&i!==n.perfil.eje){let e=a>0?Gt(r,i,a):null;e?X.reemplazar(e):dy();return}if(t.name[0]===`m`)r.max[i]=r.min[i]+Math.max(0,a);else{let e=n.max[i]-n.min[i];r.min[i]=a,r.max[i]=a+e}}X.reemplazar(Zt(r))});var fy=Y(`#tapacanto`),py=[...fy.querySelectorAll(`[data-canto]`)];function my(e){let t=e.filter(e=>!e.herraje&&Math.min(...en(e))>0);Y(`#forma`).hidden=t.length===0;let n=t.filter(e=>e.perfil).length;Y(`#texto-forma`).textContent=n?t.length===1?`con forma`:`${n} con forma`:`rectángulo`,Y(`[data-accion=quitarforma]`).hidden=n===0}function hy(e){let t=e.filter(e=>!e.herraje);Y(`#inclinar`).hidden=t.length===0;let n=t.filter(e=>e.giro),r=t.length===1?t[0].giro:void 0;Y(`#texto-inclinar`).textContent=r?`${gy(r.grados)}° en ${[`rojo`,`verde`,`azul`][r.eje]}`:n.length?`${n.length} inclinadas`:`derecha`,r&&(Y(`#eje-inclinar`).value=String(r.eje))}function gy(e){return String(Math.round(e*100)/100).replace(`.`,`,`)}function _y(){let e=Y(`#grados-inclinar`).value.trim().replace(`,`,`.`),t=e===``?NaN:Number(e);if(!Number.isFinite(t))return Q.ayuda(`Escribí los grados (por ejemplo 15, o -10 para el otro lado; 0 la pone derecha).`);let n=Number(Y(`#eje-inclinar`).value),r=Ty().filter(e=>!e.herraje);if(r.length){if(r.some(e=>e.anclada))return Q.ayuda(Ig(r.filter(e=>e.anclada)));X.reemplazar(...r.map(e=>te(e,n,t))),Q.ayuda(j(t)===0?`Derecha otra vez.`:`Inclinada sobre su centro. En Cortes sigue igual (la placa se corta derecha y después se coloca inclinada). Para empujar sus caras, ponela en 0°.`)}}function vy(){let e=h(Y(`#radio-forma`).value||`5`),t=e?v(e[0]):0;if(t<=0)return Q.ayuda(`Escribí el radio de las esquinas (por ejemplo 5).`);let n=Ty().filter(e=>!e.herraje&&Math.min(...en(e))>0);if(n.some(e=>e.anclada))return Q.ayuda(Ig(n.filter(e=>e.anclada)));let r=n.map(e=>Wt(e,t)).filter(e=>!!e);r.length&&(X.reemplazar(...r),Q.ayuda(`Esquinas redondeadas (radio ${f(t)}). En Cortes figuran «con forma»: se cortan de la caja y se recortan; el contorno sale en el DXF.`))}function yy(){let e=Ty().filter(e=>e.perfil);if(e.some(e=>e.anclada))return Q.ayuda(Ig(e.filter(e=>e.anclada)));e.length&&X.reemplazar(...e.map(e=>{let t={...e};return delete t.perfil,t}))}function by(e){let t=e.filter(ph);if(Y(`#fila-veta`).hidden=t.length===0,!t.length)return;let n=new Set(t.map(gh));Y(`#texto-veta`).textContent=n.size>1?`mezclada`:`a lo ${[...n][0]}`}function xy(e){let t=e.filter(e=>Math.min(...en(e))>0&&!e.herraje);if(fy.hidden=t.length===0,fy.hidden)return;py.forEach((e,n)=>{let r=t.filter(e=>Dn(e)[n]).length;e.checked=r===t.length,e.indeterminate=r>0&&r<t.length});let n=t.length===1?t[0]:null,r=n?En(n):null;py.forEach((e,t)=>{let i=[`Largo 1`,`Largo 2`,`Corto 1`,`Corto 2`][t],a=n&&r?en(n)[t<2?r.largo:r.ancho]:null;e.nextElementSibling.textContent=a===null?i:`${i} (${f(a)})`});let i=t.reduce((e,t)=>e+kn(t),0);Y(`#metros-canto`).textContent=i?`· ${String(Math.round(i*100)/100).replace(`.`,`,`)} m`:``}function Sy(e){let t=Ty().filter(e=>Math.min(...en(e))>0&&!e.herraje);t.length!==0&&X.reemplazar(...t.map(t=>{let n=e([...Dn(t)]),r={...t};return n.some(Boolean)?r.tapacanto=n:delete r.tapacanto,r}))}py.forEach((e,t)=>e.addEventListener(`change`,()=>Sy(n=>(n[t]=e.checked,n)))),fy.querySelector(`[data-cantos=todos]`).addEventListener(`click`,()=>Sy(()=>[...Tn])),fy.querySelector(`[data-cantos=ninguno]`).addEventListener(`click`,()=>Sy(()=>[...wn]));var Cy=Y(`#agregar-herraje`);for(let e of Fn)Cy.add(new Option(e.nombre,e.id));Cy.addEventListener(`change`,()=>{let e=Cy.value;if(Cy.value=``,Cy.blur(),!e)return;let t=Ty().length?Ty():[...X.todas()],n=t.length?gn(t):{min:[0,0,0],max:[-2,0,0]},r=Ln(e,[v(n.max[0]+2),n.min[1],n.min[2]]),i=Nv&&!fr(X.todas(),Nv)?{...r,mueble:Nv}:r;X.agregar(i),Q.seleccionar([i.id]),Q.ayuda(`«${i.nombre}» agregado. Movelo con Mover (M); suma al presupuesto y no va a la lista de cortes.`)});var wy=[];function Ty(){return Z.map(e=>X.buscar(e)).filter(e=>!!e)}function Ey(){let e=Ty();e.length!==0&&(wy=e.map(e=>({...e,min:[...e.min],max:[...e.max]})),Q.ayuda(`Copiado${e.length>1?`: ${e.length} piezas`:` «${e[0].nombre}»`}. Ctrl+V para pegar.`))}function Dy(){wy.length===0?Q.ayuda(`No hay nada copiado. Elegí piezas y Ctrl+C.`):(Kv(Z0),Q0(Q,wy))}function Oy(){let e=Ty();if(e.length===0)return;let t=gn(e),n=Sn(e,[t.max[0]-t.min[0],0,0],X.nombresUsados(),{todas:X.todas(),usados:X.mueblesUsados()});X.agregar(...n),Q.seleccionar(n.map(e=>e.id)),Q.ayuda(`Duplicado al lado. Ctrl+D otra vez para seguir.`)}function ky(){if(Z.length===0){Q.ayuda(`Elegí las piezas del mueble (Shift+clic o recuadro) y después Ctrl+G.`);return}let e=x1(X.todas());X.reemplazar(...S1(X.todas(),Z,e)),Q.editarMueble(null),Q.ayuda(`Listo: «${e}». Cambiale el nombre en el panel. Doble clic para editar sus piezas.`)}Y(`#nombre-mueble`).addEventListener(`change`,e=>{let t=e.target,n=T1(X.todas(),Z);if(!n)return;let r=w1(X.todas(),n,t.value);r?X.reemplazar(...r):(Q.ayuda(t.value.trim()?`Ya hay un mueble que se llama «${t.value.trim()}».`:`El mueble necesita un nombre.`),t.value=n)});function Ay(){let e=Ty().filter(e=>e.mueble);e.length!==0&&(X.reemplazar(...C1(e)),Q.editarMueble(null),Q.ayuda(`Mueble desarmado: las piezas quedaron sueltas.`))}function jy(e,t){let n=Ty();n.length&&X.reemplazar(...yn(n,e,t))}for(let e of document.querySelectorAll(`#girar [data-eje]`))e.addEventListener(`click`,t=>jy(Number(e.dataset.eje),t.shiftKey?-1:1));function My(){let e=new Blob([X.aJSON()],{type:`application/json`}),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`modelo.tcad`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3),Q.ayuda(`Guardado en tu carpeta de Descargas como modelo.tcad.`)}var Ny=Y(`#menu-exportar`),Py=Y(`[data-accion=exportar]`);function Fy(e){Ny.hidden=!e,Py.setAttribute(`aria-expanded`,String(e))}Py.addEventListener(`click`,()=>Fy(Ny.hidden===!0)),document.addEventListener(`pointerdown`,e=>{!Ny.hidden&&!e.target.closest(`.menu`)&&Fy(!1)});for(let e of Ny.querySelectorAll(`[data-exportar]`))e.addEventListener(`click`,()=>{Fy(!1);let t=Ty(),n=t.length?t:[...X.todas()];if(!n.length){Q.ayuda(`No hay nada para exportar todavía.`);return}let r=dv(T1(X.todas(),Z)??(t.length===1?t[0].nombre:`modelo`)),i=e.dataset.exportar,a=i===`stl`?fv(n,r):i===`obj`?pv(n):gv(n),o=new Blob([a],{type:i===`dxf`?`application/dxf`:`model/`+i}),s=document.createElement(`a`);s.href=URL.createObjectURL(o),s.download=`${r}.${i}`,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),1e3),Q.ayuda(`Guardado en Descargas como ${r}.${i} (medidas en mm${t.length?`, solo lo elegido`:``}).`)});var Iy=Y(`#archivo`);Iy.addEventListener(`change`,async()=>{let e=Iy.files?.[0];Iy.value=``,e&&(X.cargarJSON(await e.text())?(Z=[],Mv.verTodo(X.todas()),Q.ayuda(`Abierto: ${e.name}`)):Q.ayuda(`Ese archivo no es un modelo de Taller CAD.`))});var Ly=Y(`#dialogo-compartir`),Ry=Y(`#compartir-link`),zy=Y(`#compartir-estado`),By=()=>location.origin+location.pathname,Vy=e=>`${e} ${e===1?`pieza`:`piezas`}`;async function Hy(){let e=X.todas().length;if(!e){Q.ayuda(`No hay nada para compartir todavía.`);return}let t=await _1(X.aJSON(),By());Ry.value=t,Y(`#compartir-info`).textContent=`Todo el modelo (${Vy(e)}), link de ${t.length.toLocaleString(`es-AR`)} letras.`+(t.length>3e4?` Es largo: algunos programas de mensajes lo cortan. Si al abrirlo no anda, mandá el archivo de Guardar.`:``),zy.textContent=``,Y(`#boton-mandar`).hidden=typeof navigator.share!=`function`,Ly.open||Ly.showModal(),Ry.select()}async function Uy(){let e=v1(location.hash);if(!e)return!1;history.replaceState(null,``,location.pathname+location.search);let t=await g1(e),n=t?vr(t):null;if(!t||!n)return Q.ayuda(`Ese link no trae un modelo de Taller CAD que se pueda abrir. ¿Se cortó al copiarlo?`),!0;let r=X.todas().length;return r&&!confirm(xe(`Este link trae un modelo de ${Vy(n.length)}. ¿Abrirlo en lugar del tuyo (${Vy(r)})?\n\nSi querés conservar el tuyo, cancelá y tocá Guardar primero. Deshacer lo trae de vuelta solo mientras no cierres la página.`))?(Q.ayuda(`No se abrió el modelo del link: seguís con el tuyo.`),!0):(Wv.cancelar?.(Q),X.cargarJSON(t),Z=[],Mv.limpiarGuias(),Mv.verTodo(X.todas()),v2.open&&v2.close(),Q.ayuda(`Abierto desde el link: ${Vy(n.length)}. Es tu copia: lo que cambies no le llega a quien te lo mandó.`),!0)}window.addEventListener(`hashchange`,()=>void Zy());var Wy=Y(`#dialogo-claude`),Gy=Y(`#claude-que`),Ky=Y(`#claude-respuesta`),qy=Y(`#claude-estado`);function Jy(e){let t=typeof e==`string`?z1(e):e;if(!t)return{muebles:[],avisos:[],texto:`No encontré una receta en eso. Pegá el bloque json que respondió Claude.`};Wv.cancelar?.(Q);let n=V1(t,X.todas());n.piezas.length&&(X.agregar(...n.piezas),Q.seleccionar(n.piezas.map(e=>e.id)),Mv.verTodo(X.todas()));let r=n.muebles.length?`Armado: ${n.muebles.join(`, `)} (${Vy(n.piezas.length)}). Deshacer lo saca.`:`No se armó nada.`,i=n.avisos.length?` Ojo: ${n.avisos.slice(0,4).join(` `)}${n.avisos.length>4?` (y ${n.avisos.length-4} avisos más)`:``}`:``;return{muebles:n.muebles,avisos:n.avisos,texto:r+i}}function Yy(){qy.textContent=``,Wy.showModal(),Gy.focus()}function Xy(){let e=W1(location.hash);if(e===null)return!1;history.replaceState(null,``,location.pathname+location.search);let t=z1(e);return t?X.todas().length&&!confirm(xe(`Este link trae ${t.muebles.length===1?`un mueble`:`${t.muebles.length} muebles`} para armar. ¿Sumarlo al lado de tu modelo? (Deshacer lo saca.)`))?(Q.ayuda(`No se armó el mueble del link: seguís con lo tuyo.`),!0):(v2.open&&v2.close(),Q.ayuda(Jy(t).texto),!0):(Q.ayuda(`Ese link no trae una receta de mueble que se pueda armar. ¿Se cortó al copiarlo?`),!0)}async function Zy(){return Xy()||await Uy()}var Qy={nuevo:()=>{Wv.cancelar?.(Q),X.cambiar(()=>[]),Mv.limpiarGuias(),Mv.verTodo([]),Q.ayuda(`Modelo nuevo. Si te equivocaste, Deshacer lo trae de vuelta.`)},abrir:()=>Iy.click(),guardar:My,compartir:()=>void Hy(),instalar:()=>void P2(),redondear:vy,quitarforma:yy,inclinar:_y,conclaude:Yy,copiarpedido:()=>{let e=G1(Gy.value);navigator.clipboard.writeText(e).then(()=>qy.textContent=`Pedido copiado: pegalo en Claude y traé acá lo que te responda.`,()=>{Ky.value=e,Ky.select(),qy.textContent=`No se pudo copiar solo: el pedido quedó abajo marcado, copialo con Ctrl+C (y después borralo para pegar la respuesta).`})},armarreceta:()=>{let e=Jy(Ky.value);qy.textContent=e.texto,e.muebles.length&&(Q.ayuda(e.texto),e.avisos.length||Wy.close())},cerrarclaude:()=>Wy.close(),copiarlink:()=>{navigator.clipboard.writeText(Ry.value).then(()=>zy.textContent=`Copiado: pegalo en WhatsApp o en un mail.`,()=>{Ry.select(),zy.textContent=`No se pudo copiar solo: está marcado, copialo con Ctrl+C.`})},mandarlink:()=>{navigator.share?.({title:`${t2()} (Taller CAD)`,url:Ry.value}).catch(()=>void 0)},cerrarcompartir:()=>Ly.close(),deshacer:()=>{Wv.cancelar?.(Q),X.deshacer()},rehacer:()=>{Wv.cancelar?.(Q),X.rehacer()},vertodo:()=>Mv.verTodo(X.todas()),girarveta:()=>{let e=Ty().filter(ph);e.some(e=>e.anclada)?Q.ayuda(`Hay piezas ancladas: soltalas para cambiar la veta.`):e.length&&X.reemplazar(...e.map(_h))},mostrartodo:()=>{let e=rv(X.todas());e.length&&X.reemplazar(...nv(e,!1))},camara:()=>k2(D2.hidden===!0),cortes:e2,copiarcortes:()=>{let e=r1(e1(X.todas())).replace(/;/g,`	`);navigator.clipboard.writeText(e).then(()=>Y(`#cortes-estado`).textContent=`Copiada: pegala en una planilla o en un mensaje.`,()=>Y(`#cortes-estado`).textContent=`No se pudo copiar; usá Descargar.`)},csv:()=>{let e=new Blob([`﻿`+r1(e1(X.todas()))],{type:`text/csv;charset=utf-8`}),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`lista-de-cortes.csv`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3),Y(`#cortes-estado`).textContent=`Descargada como lista-de-cortes.csv (abre con OnlyOffice o Excel).`},optimizador:()=>{let e=e1(X.todas());if(e.length===0)return;let t=t2(),n=localStorage.getItem(`taller-cad:optimizador`)||`https://victorbenitez012.github.io/optimizador-placas/`;window.open(c1(e,t,n),`_blank`,`noopener`),Y(`#cortes-estado`).textContent=`Abierto en otra pestaña como proyecto nuevo del optimizador.`},cerrarcortes:()=>$y.close(),presupuesto:g2,planos:d2,despiece:()=>Av(Dv===0),bienvenida:()=>v2.showModal(),cerrarbienvenida:()=>v2.close(),cerrarpresupuesto:()=>p2.close(),copiarpresupuesto:()=>{let e=u0(e1(X.todas()),m2,i2(X.todas()));navigator.clipboard.writeText(xe(f0(e,`Presupuesto: ${t2()}`))).then(()=>Y(`#presu-estado`).textContent=`Copiado: pegalo en WhatsApp o en un mail.`,()=>Y(`#presu-estado`).textContent=`No se pudo copiar.`)},plantillas:()=>E2(null),editarplantilla:()=>{let e=T1(X.todas(),Z);e&&E2(e)},cerrarplantilla:()=>y2.close(),agrupar:ky,anclar:()=>{let e=Z.map(e=>X.buscar(e)).filter(e=>!!e);if(!e.length)return;let t=e.every(e=>e.anclada);X.reemplazar(...Fg(e,!t)),Q.ayuda(t?`Suelto: ya se puede mover, girar y borrar.`:`Anclado: no se mueve, no se gira ni se borra hasta que toques «Soltar». Copiarlo sí se puede.`)},desagrupar:Ay},$y=Y(`#dialogo-cortes`);function e2(){let e=e1(X.todas()),t=Y(`#cortes-filas`);t.innerHTML=``;for(let n of e){let e=document.createElement(`tr`);for(let t of[n.nombres.join(`, `),String(n.cantidad),f(n.largo,!1),f(n.ancho,!1),f(n.espesor,!1),n.material+(n.veta===`ancho`?` · veta a lo ancho`:``),An(n.cantosLargos,n.cantosCortos)]){let n=document.createElement(`td`);n.textContent=t,e.appendChild(n)}t.appendChild(e)}let n=n1(e);Y(`#cortes-totales`).textContent=e.length?n.map(e=>`${e.material}: ${e.piezas} piezas, ${String(e.m2).replace(`.`,`,`)} m²${e.canto?`, ${String(e.canto).replace(`.`,`,`)} m de tapacanto`:``}`).join(` · `):`Todavía no hay piezas con espesor. Dibujá placas (L) o empujá rectángulos (P).`;let r=i2(X.todas()),i=Y(`#cortes-herrajes`);i.hidden=r.length===0,i.textContent=`Herrajes: ${Bn(r)}`;let a=n0($1(X.todas(),r2)),o=Y(`#cortes-uniones`);o.innerHTML=``;for(let e of a){let t=document.createElement(`li`);t.textContent=e,o.appendChild(t)}Y(`#cortes-sin-uniones`).hidden=a.length>0||r2===`ninguna`,Y(`#cortes-nota-uniones`).textContent=a.length?r0:``,Y(`#cortes-estado`).textContent=``,$y.open||$y.showModal()}function t2(){let e=[...new Set(X.todas().map(e=>e.mueble).filter(e=>!!e))];return e.length===1?e[0]:`Taller CAD`}var n2=`taller-cad:uniones`,r2=K1.find(e=>e.id===localStorage.getItem(n2))?.id??`minifix`;function i2(e){return[...zn(e),...e0($1(e,r2))]}var a2=`taller-cad:ver-agujeros`,o2=localStorage.getItem(a2)!==`no`,s2=null;function c2(e,t){if(!o2)return[];let n=X.todas();s2&&s2.piezas===n&&s2.modo===r2||(s2={piezas:n,modo:r2,marcas:i0($1(n,r2))});let r=new Set(e.filter(e=>X.buscar(e.id)===e).map(e=>e.id)),i=new Map;return e.forEach((e,n)=>i.set(e.id,t[n])),s2.marcas.filter(e=>r.has(e.pieza)).map(e=>{let t=X.buscar(e.pieza),n=i.get(e.pieza)??t;return{...e,centro:[0,1,2].map(r=>e.centro[r]+n.min[r]-t.min[r])}})}var l2=Y(`#ver-agujeros`);l2.checked=o2,l2.addEventListener(`change`,()=>{o2=l2.checked,localStorage.setItem(a2,o2?`si`:`no`),Hv()});var u2=Y(`#modo-uniones`);for(let e of K1)u2.add(new Option(e.nombre,e.id));u2.value=r2,u2.addEventListener(`change`,()=>{r2=u2.value,localStorage.setItem(n2,r2),e2(),Hv()});function d2(){let e=Z.map(e=>X.buscar(e)).filter(e=>!!e),t=e.length?e:X.todas();if(t.length===0){Q.ayuda(`Todavía no hay nada para dibujar en el plano.`);return}let n=[...new Set(t.map(e=>e.mueble).filter(e=>!!e))],r=n.length===1?n[0]:n.length>1?n.join(` + `):`Taller CAD`,i=e1(t),a=i2(t),o=u0(i,m2,a),s=n0($1(t,r2)),c=L0({titulo:r,fecha:new Date().toLocaleDateString(_v[me()]),piezas:t,cortes:i,herrajes:a,presupuesto:o,uniones:s,notaUniones:r0}),l=URL.createObjectURL(new Blob([vv(c)],{type:`text/html;charset=utf-8`})),u=window.open(l,`_blank`);setTimeout(()=>URL.revokeObjectURL(l),6e4),Q.ayuda(u?`Planos de «${r}» abiertos en otra pestaña: elegí «Guardar como PDF» al imprimir.`:`El navegador bloqueó la pestaña nueva: permití ventanas emergentes para esta página.`)}var f2=`taller-cad:precios`,p2=Y(`#dialogo-presupuesto`),m2=p0(localStorage.getItem(f2)),h2=e=>e?String(e).replace(`.`,`,`):``;function g2(){let e=e1(X.todas()),t=Y(`#presu-filas`);t.innerHTML=``;for(let n of[...new Set(e.map(e=>e.material))]){let e=m2.materiales[n]??{...a0,precio:0},r=document.createElement(`tr`);r.dataset.material=n;let i=e=>{let t=document.createElement(`td`);return t.append(e),r.appendChild(t),t},a=(e,t,r)=>{let i=document.createElement(`input`);return i.inputMode=`decimal`,i.dataset.campo=e,i.value=h2(t),r&&(i.className=`chico`),i.setAttribute(`aria-label`,`${e} de ${n}`),i};i(n),i(a(`largo`,e.largo,!0)).append(` × `,a(`ancho`,e.ancho,!0)),i(a(`precio`,e.precio,!1));for(let e of[`m2`,`placas`,`subtotal`])i(``).dataset.calc=e;t.appendChild(r)}let n=Y(`#presu-herrajes`);n.innerHTML=``;let r=i2(X.todas());n.hidden=r.length===0;for(let e of r){let t=document.createElement(`label`);t.textContent=`${e.nombre} × ${e.cantidad}${e.unidad===`par`?e.cantidad===1?` par`:` pares`:``} · $ ${e.unidad===`par`?`el par`:`c/u`}`;let r=document.createElement(`input`);r.inputMode=`decimal`,r.dataset.herraje=e.clave,r.value=h2(m2.herrajes[e.clave]??0),t.appendChild(r);let i=document.createElement(`span`);i.dataset.clave=e.clave,n.append(t,i)}Y(`#presu-canto`).value=h2(m2.canto),Y(`#presu-otros`).value=h2(m2.otros),Y(`#presu-mano`).value=h2(m2.manoDeObra),Y(`#presu-estado`).textContent=``,_2(),p2.showModal()}function _2(){let e=u0(e1(X.todas()),m2,i2(X.todas()));for(let t of e.herrajes){let e=document.querySelector(`#presu-herrajes span[data-clave="${CSS.escape(t.clave)}"]`);e&&(e.textContent=t.precio?d0(t.subtotal):`—`)}for(let t of e.materiales){let e=[...document.querySelectorAll(`#presu-filas tr`)].find(e=>e.dataset.material===t.material);e&&(e.querySelector(`[data-calc=m2]`).textContent=h2(t.m2)||`0`,e.querySelector(`[data-calc=placas]`).textContent=String(t.placas)+(t.noEntran?` (+${t.noEntran} no entran)`:``),e.querySelector(`[data-calc=subtotal]`).textContent=t.precioPlaca?d0(t.subtotal):`—`)}Y(`#presu-canto-total`).textContent=`${h2(e.metrosCanto)||`0`} m = ${d0(e.canto)}`,Y(`#presu-otros-total`).textContent=d0(e.otros),Y(`#presu-mano-total`).textContent=d0(e.manoDeObra),Y(`#presu-total`).textContent=d0(e.total),Y(`#presu-materiales`).textContent=e.manoDeObra?`(materiales ${d0(e.totalMateriales)})`:``;let t=[];e.materiales.length===0&&t.push(`Todavía no hay piezas con espesor. Dibujá placas (L) o armá un mueble con Plantillas.`),e.sinPrecio.length&&t.push(`Falta el precio de: ${e.sinPrecio.join(`, `)}.`);let n=e.materiales.filter(e=>e.noEntran);n.length&&t.push(`Hay piezas más grandes que la placa en: ${n.map(e=>e.material).join(`, `)}.`);let r=Y(`#presu-aviso`);r.hidden=t.length===0,r.textContent=t.join(` `)}p2.addEventListener(`input`,e=>{let t=e.target,n=t.closest(`tr[data-material]`);if(n){let e=n.dataset.material,r={...m2.materiales[e]??{...a0,precio:0}};r[t.dataset.campo]=m0(t.value),r.largo||=a0.largo,r.ancho||=a0.ancho,m2={...m2,materiales:{...m2.materiales,[e]:r}}}else if(t.dataset.herraje)m2={...m2,herrajes:{...m2.herrajes,[t.dataset.herraje]:m0(t.value)}};else if(t.id===`presu-canto`)m2={...m2,canto:m0(t.value)};else if(t.id===`presu-otros`)m2={...m2,otros:m0(t.value)};else if(t.id===`presu-mano`)m2={...m2,manoDeObra:m0(t.value)};else return;localStorage.setItem(f2,JSON.stringify(m2)),_2()});var v2=Y(`#dialogo-bienvenida`);for(let e of v2.querySelectorAll(`[data-inicio]`))e.addEventListener(`click`,()=>{let t=e.dataset.inicio;if(v2.close(),t===`vacio`){Kv(__),Q.ayuda(`Rectángulo: clic en el suelo y clic en la esquina opuesta (o escribí 60;40 y Enter). Después Empujar (P) y escribí la altura.`);return}if(t===`claude`){Yy();return}if(t===`medidas`){E2(null);return}let n=er(t),r=X.todas(),i=r.length?v(gn(r).max[0]+10):0,a=x1(r,n.nombre),o=ur(n.id,{},[i,0,0],a);X.agregar(...o),Q.seleccionar(o.map(e=>e.id)),Mv.verTodo(X.todas()),Q.ayuda(`«${a}» de ejemplo. Probá «Cambiar medidas» en el panel, Cortes y Presupuesto arriba.`)});var y2=Y(`#dialogo-plantilla`),b2=Y(`#tipo-plantilla`),x2=Y(`#campos-plantilla`);for(let e of $n)b2.add(new Option(e.nombre,e.id));var S2=null;function C2(e){let t=er(b2.value),n=nr(t,e);Y(`#desc-plantilla`).textContent=t.descripcion,x2.innerHTML=``;for(let e of t.parametros){let t=document.createElement(`label`);t.textContent=e.tipo===`medida`?`${e.nombre} (${c()})`:e.nombre;let r;if(e.tipo===`material`?(r=document.createElement(`select`),Rv(r,!1),r.value=String(n[e.id])):(r=document.createElement(`input`),r.inputMode=e.tipo===`medida`?`decimal`:`numeric`,r.autocomplete=`off`,r.value=e.tipo===`medida`?f(Number(n[e.id]),!1):String(n[e.id])),r.name=e.id,t.appendChild(r),e.ayuda){let n=document.createElement(`small`);n.textContent=e.ayuda,t.appendChild(n)}x2.appendChild(t)}T2()}function w2(){let e=er(b2.value),t={};for(let n of e.parametros){let e=x2.querySelector(`[name="${n.id}"]`);n.tipo===`material`?t[n.id]=e.value:n.tipo===`medida`?t[n.id]=h(e.value)?.[0]??NaN:t[n.id]=e.value.trim()===``?NaN:Number(e.value.replace(`,`,`.`))}return t}function T2(){let e=er(b2.value),t=w2(),n=rr(e,t),r=Y(`#error-plantilla`);if(r.hidden=!n,r.textContent=n??``,Y(`#armar-plantilla`).disabled=!!n,n)Y(`#resumen-plantilla`).textContent=``;else{let n=ur(e.id,t,[0,0,0],``),r=e1(n);Y(`#resumen-plantilla`).textContent=`${n.length} piezas, ${r.length} medidas distintas. ${S2?`Se rearma en el mismo lugar (los cambios hechos a mano en sus piezas se pierden).`:`Aparece a la derecha de lo que ya hay, como un mueble.`}`}return!n}function E2(e){S2=e;let t=e?fr(X.todas(),e):null;t&&(b2.value=t.id),b2.disabled=!!t,Y(`#titulo-plantilla`).textContent=t?`Medidas de «${e}»`:`Plantillas de muebles`,Y(`#armar-plantilla`).textContent=t?`Rearmar`:`Armar`,C2(t?t.valores:{}),y2.showModal()}b2.addEventListener(`change`,()=>C2({})),x2.addEventListener(`input`,()=>T2()),Y(`#form-plantilla`).addEventListener(`submit`,e=>{if(e.preventDefault(),!T2())return;let t=er(b2.value),n=w2();if(Wv.cancelar?.(Q),S2){let e=S2,t=pr(X.todas(),e,n);if(!t)return;let r=X.todas().filter(t=>t.mueble===e).every(e=>e.anclada)?Fg(t,!0):t;X.cambiar(t=>[...t.filter(t=>t.mueble!==e),...r]),Q.editarMueble(null),Q.seleccionar(r.map(e=>e.id)),Q.ayuda(`«${e}» rearmado con las medidas nuevas.`)}else{let e=X.todas(),r=e.length?v(gn(e).max[0]+10):0,i=x1(e,t.nombre),a=ur(t.id,n,[r,0,0],i);X.agregar(...a),Q.editarMueble(null),Q.seleccionar(a.map(e=>e.id)),Mv.verTodo(X.todas()),Q.ayuda(`Listo: «${i}» con ${a.length} piezas. «Cambiar medidas» en el panel lo rearma; Cortes da la lista.`)}y2.close()}),new jg(Y(`#vista`),Mv);var D2=Y(`#menu-camara`),O2=Y(`[data-accion=camara]`);function k2(e){D2.hidden=!e,O2.setAttribute(`aria-expanded`,String(e))}document.addEventListener(`pointerdown`,e=>{!D2.hidden&&!e.target.closest(`.menu`)&&k2(!1)});for(let e of D2.querySelectorAll(`[data-vista]`))e.addEventListener(`click`,()=>{Mv.irAVista(yh[e.dataset.vista]),k2(!1)});for(let e of D2.querySelectorAll(`[data-proyeccion]`))e.addEventListener(`click`,()=>{Mv.cambiarProyeccion(e.dataset.proyeccion===`paralela`),k2(!1)});function A2(e){for(let t of D2.querySelectorAll(`[data-proyeccion]`))t.classList.toggle(`marcado`,t.dataset.proyeccion===`paralela`===e)}Mv.alCambiarLaProyeccion(A2),A2(!1);for(let e of document.querySelectorAll(`[data-accion]`)){let t=e.dataset.accion;wv[t]&&e.prepend(Tv(t)),e.addEventListener(`click`,()=>Qy[t]?.())}for(let e of document.querySelectorAll(`[data-icono]`))e.prepend(Tv(e.dataset.icono));Lv(),Hv(),Mv.verTodo(X.todas()),Y(`[data-accion=deshacer]`).disabled=!0,Y(`[data-accion=rehacer]`).disabled=!0,Wv=__,Kv(o_);function j2(){X.todas().length>0||(Q.ayuda(`Empezá con Rectángulo (R): clic en el suelo, clic en la esquina opuesta. Después Empujar/Tirar (P).`),v2.showModal())}v1(location.hash)||W1(location.hash)!==null?Zy().then(j2):j2(),`serviceWorker`in navigator&&addEventListener(`load`,()=>void navigator.serviceWorker.register(`./sw.js`).catch(()=>void 0));var M2=null,N2=Y(`[data-accion=instalar]`);addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),M2=e,N2.hidden=!1}),addEventListener(`appinstalled`,()=>{M2=null,N2.hidden=!0,Q.ayuda(`Listo: Taller CAD quedó instalado y anda sin internet.`)});async function P2(){if(!M2)return;let e=M2;M2=null,await e.prompt();let{outcome:t}=await e.userChoice;N2.hidden=t===`accepted`,t!==`accepted`&&(M2=e)}window.tallerCad={doc:X,escena:Mv,armar:e=>{let t=Jy(e);return Q.ayuda(t.texto),{muebles:t.muebles,avisos:t.avisos}},pedido:(e=``)=>G1(e),piezas:()=>X.todas().map(e=>({nombre:e.nombre,mueble:e.mueble,material:e.material,min:e.min,max:e.max,medidas:en(e)})),cortes:()=>e1(X.todas()),deshacer:()=>X.deshacer()};