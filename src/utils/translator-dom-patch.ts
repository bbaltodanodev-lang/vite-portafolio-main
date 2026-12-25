/**
 * Parche para el traductor de Google (y extensiones parecidas). El traductor cambia cada nodo de texto
 * por <font><font>texto</font></font>; React sigue guardando el nodo viejo y, al quitarlo o insertar algo
 * junto a él, el navegador lanza "NotFoundError: Failed to execute 'removeChild'/'insertBefore'" y la
 * página se queda en blanco (https://github.com/facebook/react/issues/11538).
 *
 * Solo cambia ese caso (el nodo ya no es hijo de este padre): avisa con console.warn y sigue sin
 * romper. Cualquier otro uso, y cualquier otro error, pasa intacto a la función original.
 * Se importa antes que React en src/main.tsx.
 */
if (typeof Node === "function" && Node.prototype !== undefined) {
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function removeChild<T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      console.warn("[traductor] removeChild: el nodo ya no está en este padre (página traducida).", child);
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function insertBefore<T extends Node>(this: Node, node: T, reference: Node | null): T {
    if (reference !== null && reference.parentNode !== this) {
      console.warn("[traductor] insertBefore: la referencia ya no está en este padre (página traducida).", reference);
      // Si la referencia quedó dentro de un <font> del traductor, se inserta antes de ese <font>; si no, al final.
      let anchor: Node | null = reference;
      while (anchor !== null && anchor.parentNode !== this) anchor = anchor.parentNode;
      return originalInsertBefore.call(this, node, anchor) as T;
    }
    return originalInsertBefore.call(this, node, reference) as T;
  };
}

export {};
