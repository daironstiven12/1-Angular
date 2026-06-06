import { Injectable } from '@angular/core';
import { CanActivateFn } from '@angular/router';

/**
 * Guards protegen rutas.
 * Ejemplo: evitar que un usuario no autenticado acceda a cierta página.
 * 
 * Uso en app.routes.ts:
 * { path: 'perfil', component: PerfilComponent, canActivate: [authGuard] }
 * 
 * Por ahora está preparado para usarse en el futuro.
 */
export const authGuard: CanActivateFn = (route, state) => {
  // Aquí iría la lógica de autenticación
  return true; // Permite el acceso
};
