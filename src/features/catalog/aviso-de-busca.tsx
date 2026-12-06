type AvisoDeBuscaProps = {
  titulo?: string;
  mensagem: string;
  role?: "alert" | "status";
};

export function AvisoDeBusca({ titulo = "Em preparação.", mensagem, role }: AvisoDeBuscaProps) {
  return <p className="notice" role={role}><strong>{titulo}</strong> {mensagem}</p>;
}
