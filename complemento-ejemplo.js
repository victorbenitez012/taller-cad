// @nombre Taco y numerar
// @version 1.0
// @autor Taller CAD
// @descripcion Ejemplo de complemento: una herramienta que pone un taco de 4 cm donde hacés clic y una acción que numera las piezas elegidas.
//
// Un complemento es un módulo que exporta una función. Taller CAD la llama con «taller»,
// que tiene todo lo que hace falta (ver complementos-LEEME.txt). Las medidas van en cm.

export default function (taller) {
  // Herramienta: aparece en la barra de la izquierda con el ícono de complemento.
  taller.herramienta({
    id: 'taco',
    nombre: 'Taco de 4 cm',
    atajo: 'k',
    ayuda: 'Clic en el suelo o en una cara: pone un taco de 4 × 4 × 4 cm ahí.',
    abajo(ctx, e) {
      // ctx.escena.tocar: qué cara hay bajo el mouse; si no hay, el suelo.
      const t = ctx.escena.tocar(e.ndc);
      const p = t ? t.punto : ctx.escena.interseccionPlano(e.ndc, 2, 0);
      if (!p) return;
      const x = Math.round(p[0]);
      const y = Math.round(p[1]);
      const z = Math.round(p[2] * 10) / 10;
      const [id] = taller.agregar({ desde: [x - 2, y - 2, z], hasta: [x + 2, y + 2, z + 4], nombre: 'Taco' });
      taller.elegir([id]);
      taller.ayuda('Taco puesto. Ctrl+Z lo saca.');
    },
  });

  // Acción: un botón en la ventana de Complementos.
  taller.accion(
    'Numerar las elegidas',
    () => {
      const ids = new Set(taller.elegidas().map((p) => p.id));
      if (ids.size === 0) return taller.ayuda('Elegí algunas piezas primero.');
      let n = 0;
      taller.cambiar((piezas) =>
        piezas.map((p) => (ids.has(p.id) ? { ...p, nombre: `${p.nombre.replace(/ #\d+$/, '')} #${++n}` } : p)),
      );
      taller.ayuda(`Listo: ${n} piezas numeradas.`);
    },
    'Le agrega #1, #2, #3… al nombre de cada pieza elegida',
  );
}
