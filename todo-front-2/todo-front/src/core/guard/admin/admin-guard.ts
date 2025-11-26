import { CanActivateFn } from '@angular/router';
import { TokenService } from '../../services/token-service/token-service';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  
  const tokenService = inject(TokenService);

  if(tokenService.getRole() === 'admin'){
    return true;
  }

  return false;
};