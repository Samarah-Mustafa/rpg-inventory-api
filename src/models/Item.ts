// Enum: Define valores fixos permitidos (como uma lista de seleção fechada)
export enum TipoItem {
    ARMA = 'Arma',
    ARMADURA = 'Armadura',
    POCAO = 'Poção',
    MISC = 'Misc'
}

export enum Raridade {
    COMUM = 'Comum',
    RARO = 'Raro',
    LENDARIO = 'Lendário'
}

// Interface: A "Ficha Técnica" do objeto
export interface Item {
    id?: number; // Opcional pois na criação ainda não tem ID
    nome: string;
    tipo: TipoItem;
    raridade: Raridade;
    peso: number;
    preco: number;
}