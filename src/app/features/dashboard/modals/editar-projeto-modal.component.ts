import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Projeto } from '../../../core/models/pcp.model';

@Component({
  selector: 'app-editar-projeto-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editar-projeto-modal.component.html'
})
export class EditarProjetoModalComponent {
  dialogRef = inject(DialogRef<any>);
  
  // Clonamos os dados para não alterar o ecrã principal antes de clicar em "Guardar"
  projetoEditado: Partial<Projeto> = {};

  constructor(@Inject(DIALOG_DATA) public data: Projeto) {
    // Recebe o projeto clicado e copia os valores para o nosso formulário
    this.projetoEditado = { ...data };
  }

  salvar() {
    // Envia os dados atualizados de volta para o Dashboard
    this.dialogRef.close(this.projetoEditado);
  }

  fechar() {
    this.dialogRef.close();
  }
}