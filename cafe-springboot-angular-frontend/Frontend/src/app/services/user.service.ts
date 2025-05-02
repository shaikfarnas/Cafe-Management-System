import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  [x: string]: any;
  url=environment.apiUrl;


  constructor(private httpClient: HttpClient,private http: HttpClient) { }
  
  signup(data: any) {
    return this.httpClient.post(this.url+"/user/signup", data, {
      headers: new HttpHeaders().set('Content-Type', 'application/json')
    });
  }
  forgotPassword(data: any) {
    return this.httpClient.post(this.url+"/user/forgotPassword", data, {
      headers: new HttpHeaders().set('Content-Type', 'application/json')
    });
  }  
  login(data: any) {
    return this.httpClient.post(this.url+"/user/login", data, {
      headers: new HttpHeaders().set('Content-Type', 'application/json')
    });
  }
  checkToken() {
    return this.httpClient.get(this.url+"/user/checkToken");
  }
  /*changePassword(data: any) {
    return this.httpClient.post(this.url+"/user/changePassword", data, {
      headers: new HttpHeaders().set('Content-Type', 'application/json')
    });
  }*/
    changePassword(data: any): Observable<any> {
      return this.http.post(`${environment.apiUrl}/user/changePassword`, data, { responseType: 'text' });
  }
  
  getUsers(){
    return this.httpClient.get(this.url+"/user/get");
  }

  update(data:any)
  {
    return this.httpClient.post(this.url+
      "/user/update",data,{
        headers:new HttpHeaders().set('Content-Type',"application/json")
      }
    )
  }
}
