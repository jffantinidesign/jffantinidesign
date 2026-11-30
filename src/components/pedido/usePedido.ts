"use client";

import { useSyncExternalStore } from "react";
import { leerAbierto, leerAbiertoServidor, leerItems, leerItemsServidor, suscribir } from "@/lib/pedido";

/** Ítems de la lista de pedido (vacía en el servidor; se hidrata desde localStorage). */
export function usePedido() {
  return useSyncExternalStore(suscribir, leerItems, leerItemsServidor);
}

/** Si el panel del pedido está abierto. */
export function usePedidoAbierto() {
  return useSyncExternalStore(suscribir, leerAbierto, leerAbiertoServidor);
}
