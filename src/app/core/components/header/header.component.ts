import { Component, Input, signal, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  // Recebemos o título da página por parâmetro
  @Input() pageTitle: string = 'PCP Marcenaria';
  @Input() pageSubtitle: string = '';

  isMenuOpen = signal(false);
  isDarkMode = signal(false);
  
  // Simulando a sessão do utilizador
  usuarioNome = signal('André');
  isAdmin = signal(true);

  constructor() {
    // afterNextRender garante que o código dentro dele só rode no navegador (browser)
    afterNextRender(() => {
      if (localStorage.getItem('color-theme') === 'dark' || 
         (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        this.isDarkMode.set(true);
        document.documentElement.classList.add('dark');
      }
    });
  }

  // Removemos o ngOnInit() antigo!

  toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
    if (this.isDarkMode()) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    }
  }
}