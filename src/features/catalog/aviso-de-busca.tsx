type AvisoDeBuscaProps = {
  mensagem: string;
};

export function AvisoDeBusca({ mensagem }: AvisoDeBuscaProps) {
  return <p className="notice"><strong>Em preparação.</strong> {mensagem}</p>;
}
