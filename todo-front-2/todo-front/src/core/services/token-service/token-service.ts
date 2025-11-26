import { Injectable } from '@angular/core';
import * as jwt from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  
// Pour utiliser le jwt on importe le package npm install jwt-decode


isTokenExpired(){
  const token = localStorage.getItem('token');
  
  if(token){
    const decoded : any = jwt.jwtDecode(token);
    
    return decoded.exp < Date.now() / 1000;
  }
  return true;
}

getRole(){
 const token = localStorage.getItem('token');

  if(token){
    const decoded : any = jwt.jwtDecode(token);
    
    return decoded.role;
  }
  return null;
}

getUserId(){
  const token = localStorage.getItem('token');
  if(token){
    const decoded : any = jwt.jwtDecode(token);
    return decoded.userId;
  }
  return null;
}

getToken(){
  return localStorage.getItem('token');
}

}
