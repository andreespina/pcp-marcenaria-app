import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-novo-projeto-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './novo-projeto-modal.component.html'
})
export class NovoProjetoModalComponent {
  // Isso nos permite fechar o modal e devolver dados para a tela principal
  dialogRef = inject(DialogRef<any>);

  // Nosso objeto que vai guardar o que o usuário digitar
  novoProjeto = {
    cliente: '',
    status: 'desenvolvimento',
    data_limite: '',
    observacao: ''
  };

  salvar() {
    // Aqui nós fechamos o modal e enviamos o objeto preenchido de volta para o Dashboard
    this.dialogRef.close(this.novoProjeto);
  }

  fechar() {
    // Fecha sem enviar nada (Cancelar)
    this.dialogRef.close();
  }
}