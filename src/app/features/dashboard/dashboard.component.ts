import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { Dialog, DialogModule } from '@angular/cdk/dialog';
import { PcpService } from '../../core/services/pcp.service';
import { Projeto, DashboardResumo } from '../../core/models/pcp.model';
import { NovoProjetoModalComponent } from './modals/novo-projeto-modal.component';
import { EditarProjetoModalComponent } from './modals/editar-projeto-modal.component';
import { HeaderComponent } from '../../core/components/header/header.component';
import { FooterComponent } from '../../core/components/footer/footer.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DragDropModule, DialogModule,HeaderComponent, FooterComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private pcpService = inject(PcpService);
  private dialog = inject(Dialog);
  // Usando Signals (Novidade do Angular 16/17 para reatividade)
  resumo = signal<DashboardResumo | null>(null);
  proximasEntregas = signal<Projeto[]>([]);
  
  // Listas do Kanban
  desenvolvimento = signal<Projeto[]>([]);
  producao = signal<Projeto[]>([]);
  expedicao = signal<Projeto[]>([]);
  instalacao = signal<Projeto[]>([]);
  atrasou = signal<Projeto[]>([]);

  // Simulação de Permissão (viria de um AuthService)
  isAdmin = signal<boolean>(true); 

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    // Na prática, você chamaria o seu serviço. Aqui está um mock simulando o retorno da sua API
    this.pcpService.getProjetos().subscribe({
      next: (projetos) => {
        this.desenvolvimento.set(projetos.filter(p => p.status === 'desenvolvimento'));
        this.producao.set(projetos.filter(p => p.status === 'producao'));
        this.expedicao.set(projetos.filter(p => p.status === 'expedicao'));
        this.instalacao.set(projetos.filter(p => p.status === 'instalacao'));
        this.atrasou.set(projetos.filter(p => p.status === 'atrasou'));

        // Pegar os 5 primeiros para próximas entregas
        this.proximasEntregas.set(
          projetos.filter(p => ['desenvolvimento', 'producao', 'expedicao'].includes(p.status)).slice(0, 5)
        );
      }
    });

    this.pcpService.getResumo().subscribe(res => this.resumo.set(res));
  }

// Evento nativo do Angular CDK Drag&Drop
// Trocamos CdkDragDrop<Projeto[]> por any para evitar bloqueio de tipagem no template
  drop(event: any, novoStatus: string) {
    if (event.previousContainer === event.container) {
      // Reordenar na mesma coluna
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // Mover para outra coluna
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
      
      // O event.container.data é a array de destino. Pegamos o item que acabou de chegar nela.
      const projetoMovido = event.container.data[event.currentIndex];
      
      // Salva no banco de dados
      this.pcpService.updateStatus(projetoMovido.id, novoStatus).subscribe();
    }
  }

  deletarProjeto(id: number) {
    if (confirm(`Deseja apagar o registro ID #${id}?`)) {
      this.pcpService.deletarProjeto(id).subscribe(() => {
        this.carregarDados(); // Recarrega a tela
      });
    }
  }

abrirModalNovo() {
    const dialogRef = this.dialog.open(NovoProjetoModalComponent, {
      minWidth: '400px',
      disableClose: false 
    });

    dialogRef.closed.subscribe((resultado: any) => {
      // Se o resultado existir (o usuário clicou em salvar e não em cancelar)
      if (resultado) {
        this.pcpService.adicionarProjeto(resultado).subscribe(() => {
          // Recarrega a tela para o card novo aparecer
          this.carregarDados();
        });
      }
    });
  }

  abrirModalEditar(projeto: Projeto) {
    const dialogRef = this.dialog.open(EditarProjetoModalComponent, {
      minWidth: '400px',
      data: projeto 
    });

    dialogRef.closed.subscribe((resultado: any) => {
      if (resultado) {
        this.pcpService.atualizarProjeto(resultado).subscribe(() => {
          // Recarrega a tela para a edição refletir no Kanban
          this.carregarDados();
        });
      }
    });
  }

}