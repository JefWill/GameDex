type AvisoDeBuscaProps = {
  titulo?: string;
  mensagem: string;
};

export function AvisoDeBusca({ titulo = "Em preparação.", mensagem }: AvisoDeBuscaProps) {
  return <p className="notice"><strong>{titulo}</strong> {mensagem}</p>;
}
