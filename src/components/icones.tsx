import type { ReactNode } from "react";

/*
  Conjunto de ícones em traço (outline), no estilo da identidade Equatorial
  "Movimento VC+ Seguro". Todos usam `currentColor`: a cor vem da classe
  `text-*` do local onde o ícone é usado, então seguem a paleta e o tema
  automaticamente. viewBox 24×24, traço arredondado. Decorativos por padrão
  (`aria-hidden`) — o rótulo textual sempre acompanha.
*/

type IconeProps = { className?: string };

function Svg({
  className = "size-6",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {children}
    </svg>
  );
}

/* ---- Sete riscos fatais (controles críticos) ---- */

// Trabalho em altura — escada
export function IconeAltura({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M8 3v18M16 3v18" />
      <path d="M8 7h8M8 11h8M8 15h8M8 19h8" />
    </Svg>
  );
}

// Espaço confinado — pessoa dentro de um recinto com abertura no topo
export function IconeConfinado({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M4 21V8a2 2 0 0 1 2-2h3M15 6h3a2 2 0 0 1 2 2v13" />
      <path d="M4 21h16" />
      <circle cx="12" cy="11" r="1.8" />
      <path d="M9 18a3 3 0 0 1 6 0" />
    </Svg>
  );
}

// Liberação de energia inesperada — estouro/energia armazenada
export function IconeEnergia({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </Svg>
  );
}

// Içamento de carga — guindaste com carga suspensa
export function IconeIcamento({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M3 21h18" />
      <path d="M7 21V4h10" />
      <path d="M17 4v4" />
      <rect x="14" y="8" width="6" height="4" rx="1" />
    </Svg>
  );
}

// Equipamentos móveis — caminhão
export function IconeMovel({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h3.5l2.5 3v3H14z" />
      <circle cx="7" cy="18" r="1.7" />
      <circle cx="17" cy="18" r="1.7" />
    </Svg>
  );
}

// Contato com eletricidade — raio
export function IconeEletricidade({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
    </Svg>
  );
}

// Queimadura química — frasco/Erlenmeyer
export function IconeQuimico({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M9 3h6" />
      <path d="M10 3v5L5.2 17.8A2 2 0 0 0 7 20.8h10a2 2 0 0 0 1.8-3L14 8V3" />
      <path d="M7.6 15h8.8" />
    </Svg>
  );
}

/* ---- Gatilhos (modo baseado em conhecimento) ---- */

// Escritos — documento
export function IconeEscritos({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4" />
      <path d="M8 12h8M8 15.5h8M8 8.5h3" />
    </Svg>
  );
}

// Sensações — balão de pensamento
export function IconeSensacoes({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <ellipse cx="12" cy="9" rx="7" ry="5" />
      <circle cx="7.5" cy="16.5" r="1.3" />
      <circle cx="5" cy="19.7" r="0.8" />
    </Svg>
  );
}

// Físicos — pessoa (linguagem corporal)
export function IconeFisicos({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="7" r="3.2" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </Svg>
  );
}

// Verbais — balão de fala
export function IconeVerbais({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    </Svg>
  );
}

/* ---- Navegação / destaques ---- */

// Aviso — triângulo de atenção (10 armadilhas)
export function IconeAviso({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M12 4 21 19.5H3L12 4Z" />
      <path d="M12 10v4" />
      <path d="M12 17.2h.01" />
    </Svg>
  );
}

// Ferramentas — chave de boca
export function IconeFerramenta({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </Svg>
  );
}

// Controles críticos — escudo com verificação
export function IconeEscudo({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M12 3 19 6v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </Svg>
  );
}

// Diagrama original — imagem
export function IconeImagem({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M4 17l5-5 4 4 3-3 4 4" />
    </Svg>
  );
}

/* ---- Cromo de interface ---- */

export function IconeMenu({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function IconeFechar({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function IconeSol({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </Svg>
  );
}

export function IconeLua({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.2 6.2 0 0 0 10.5 10.5Z" />
    </Svg>
  );
}

// Tema automático — círculo meio preenchido
export function IconeAuto({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

// Marcador de lista — chevron
export function IconeChevron({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M9 6l6 6-6 6" />
    </Svg>
  );
}

// Confirmação — visto
export function IconeCheck({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M4 12.5l5 5L20 6" />
    </Svg>
  );
}

// Seta — navegação entre páginas e fluxo do diagrama
export function IconeSeta({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  );
}

// Parada — critério de parar o trabalho (octógono)
export function IconeParada({ className }: IconeProps) {
  return (
    <Svg className={className}>
      <path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2L8.2 3Z" />
      <path d="M12 8v4M12 16h.01" />
    </Svg>
  );
}

/*
  Registro por nome, para os ícones escolhidos nos arquivos de dados
  (controles críticos e gatilhos). Chave inexistente devolve null.
*/
const REGISTRO = {
  altura: IconeAltura,
  confinado: IconeConfinado,
  energia: IconeEnergia,
  icamento: IconeIcamento,
  movel: IconeMovel,
  eletricidade: IconeEletricidade,
  quimico: IconeQuimico,
  escritos: IconeEscritos,
  sensacoes: IconeSensacoes,
  fisicos: IconeFisicos,
  verbais: IconeVerbais,
} as const;

export type NomeIcone = keyof typeof REGISTRO;

export function Icone({
  nome,
  className,
}: {
  nome: string;
  className?: string;
}) {
  const Componente = REGISTRO[nome as NomeIcone];
  return Componente ? <Componente className={className} /> : null;
}
