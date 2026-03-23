import { Component } from '@angular/core';
import { Burgermenu } from "../burgermenu/burgermenu";

@Component({
  selector: 'app-navbar',
  imports: [Burgermenu],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

}
