import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Projeto, DashboardResumo } from '../models/pcp.model';

@Injectable({
  providedIn: 'root'
})
export class PcpService {

  // Dados Mockados para os Projetos
  private mockProjetos: Projeto[] = [
    {
      id: 1,
      cliente: 'Condomínio Palmeiras',
      status: 'desenvolvimento',
      data_limite: '2026-08-15',
      observacao: 'Aguardando aprovação da planta final.'
    },
    {
      id: 2,
      cliente: 'Residência Silva',
      status: 'producao',
      data_limite: '2026-07-20',
      codigo_cliente: 'CLI-02'
    },
    {
      id: 3,
      cliente: 'Escritório Central LTDA',
      status: 'expedicao',
      data_limite: '2026-07-10'
    },
    {
      id: 4,
      cliente: 'Apartamento 402 - Bloco B',
      status: 'instalacao',
      data_limite: '2026-07-08',
      equipe_instalacao: 'Equipe A'
    },
    {
      id: 5,
      cliente: 'Clínica Sorriso',
      status: 'atrasou',
      data_limite: '2026-07-01',
      observacao: 'Piso do cliente não estava pronto na data marcada.'
    }
  ];

  // Dados Mockados para o Resumo
  private mockResumo: DashboardResumo = {
    totalDesenvolvimento: 1,
    totalProducao: 1,
    totalExpedicao: 1,
    totalInstalacao: 1,
    totalAtrasou: 1,
    assistenciasAbertas: 3,
    clientesBase: 145,
    itensCriticos: 2
  };

  getProjetos(): Observable<Projeto[]> {
    // Usamos 'of' para criar o Observable e 'delay' para simular o tempo de resposta da rede (500ms)
    return of(this.mockProjetos).pipe(delay(500));
  }

  getResumo(): Observable<DashboardResumo> {
    return of(this.mockResumo).pipe(delay(500));
  }

  updateStatus(id: number, status: any): Observable<any> {
    console.log(`[MOCK API] Status do projeto ${id} atualizado para ${status}`);
    
    // Atualiza o mock localmente para refletir na interface se for recarregada
    const projeto = this.mockProjetos.find(p => p.id === id);
    if (projeto) {
      projeto.status = status;
    }
    
    return of({ success: true }).pipe(delay(300));
  }

  deletarProjeto(id: number): Observable<any> {
    console.log(`[MOCK API] Projeto ${id} apagado`);
    
    // Remove do array mockado
    this.mockProjetos = this.mockProjetos.filter(p => p.id !== id);
    
    return of({ success: true }).pipe(delay(300));
  }
  
  // Adiciona um novo projeto ao nosso Mock
  adicionarProjeto(projeto: Partial<Projeto>): Observable<any> {
    console.log('[MOCK API] Novo projeto recebido:', projeto);
    
    // Simula a criação de um ID automático pelo banco de dados
    const novoId = Math.max(...this.mockProjetos.map(p => p.id), 0) + 1;
    const novoProjeto = { ...projeto, id: novoId } as Projeto;
    
    this.mockProjetos.push(novoProjeto);
    return of({ success: true }).pipe(delay(300));
  }

  // Atualiza um projeto existente no nosso Mock
  atualizarProjeto(projeto: Projeto): Observable<any> {
    console.log(`[MOCK API] Projeto ${projeto.id} atualizado:`, projeto);
    
    const index = this.mockProjetos.findIndex(p => p.id === projeto.id);
    if (index !== -1) {
      this.mockProjetos[index] = { ...projeto };
    }
    
    return of({ success: true }).pipe(delay(300));
  }
}