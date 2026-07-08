export interface Projeto {
  id: number;
  cliente: string;
  codigo_cliente?: string;
  status: 'instalacao' | 'expedicao' | 'producao' | 'desenvolvimento' | 'atrasou';
  data_limite: string;
  observacao?: string;
  promob?: string;
  projeto_executivo?: string;
  corte_furacao?: string;
  lista_compras?: string;
  lista_ferragens?: string;
  checklist_respondido?: string;
  medicao_agendada?: string;
  medicao_data?: string;
  equipe_instalacao?: string;
  data_inicio_instalacao?: string;
  data_fim_instalacao?: string;
}

export interface DashboardResumo {
  totalDesenvolvimento: number;
  totalProducao: number;
  totalExpedicao: number;
  totalInstalacao: number;
  totalAtrasou: number;
  assistenciasAbertas: number;
  clientesBase: number;
  itensCriticos: number;
}