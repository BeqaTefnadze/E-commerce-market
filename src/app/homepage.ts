import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./shared/navigation/navbar";
import { Background } from "./shared/background/background";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Background],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss'
})
export class Homepage {
  protected readonly title = signal('E-commerce-market');
}
