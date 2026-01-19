import { Component, Input, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent implements OnInit {
  @Input() correoH: string = ''; // Recibe el valor desde el padre
  mostrarMenuCliente: boolean = true;
  mostrarMenuAdmin: boolean = true;
  
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  constructor(private breakpointObserver: BreakpointObserver) {}
  /*validamos el tipo de usuario para mostrar el menu
  sontemplar esto ponerlo en bd para manejo por roles*/

  ngOnInit(): void {
    if (this.correoH == 'cliente@loyaltyGroup.com') {
      this.mostrarMenuCliente = true;
      this.mostrarMenuAdmin = false;
    }
  }

}

