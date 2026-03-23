import {Component, OnInit, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {KeycloakService} from 'keycloak-angular';
import Keycloak, {KeycloakProfile} from 'keycloak-js';
import {window} from 'rxjs';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('ecom-app-ang');
  public profile : any=null ;
  constructor(public keycloakservice: Keycloak) {
  }
  ngOnInit() {
    if (this.keycloakservice.authenticated){
      this.profile=this.keycloakservice.tokenParsed
    }
  }
  get username(): string {
    return this.keycloakservice.tokenParsed?.['preferred_username'] ?? '';
  }
  get userRoles(): string[] {
    return this.keycloakservice.tokenParsed?.['realm_access']?.['roles'] ?? [];
  }

  get isLoggedIn(): boolean {
    return this.keycloakservice.authenticated ?? false;
  }
  async handlelogin() {
  await this.keycloakservice.login({
    redirectUri: document.location.origin})
  }

  handlelogout() {
  this.keycloakservice.logout()
    {
      document.location.origin
    }
  }

}
