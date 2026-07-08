import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';
import { Projeto } from '../../../core/models/pcp.model';

@Component({
  selector: 'app-novo-projeto-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './novo-projeto-modal.component.html'
})
export class NovoProjetoModalComponent {
  dialogRef = inject(DialogRef<any>);
  
  // Iniciamos com um objeto vazio mas tipado como Projeto
  novoProjeto: Partial<Projeto> = {
    status: 'desenvolvimento',
    promob: 'PENDENTE',
    corte_furacao: 'PENDENTE',
    lista_compras: 'PENDENTE',
    lista_ferragens: 'PENDENTE'
  };

  // Métodos auxiliares para evitar erros de tipagem
  getFieldValue(field: string): any {
    return (this.novoProjeto as any)[field];
  }

  setFieldValue(field: string, value: any): void {
    (this.novoProjeto as any)[field] = value;
  }

  salvar() {
    this.dialogRef.close(this.novoProjeto);
  }

  fechar() {
    this.dialogRef.close();
  }
}