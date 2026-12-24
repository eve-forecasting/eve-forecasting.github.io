type PageHeaderProps = {
  title: string
  lead: string
}

export function PageHeader({ title, lead }: PageHeaderProps) {
  return (
    <section className="cabeca-pagina">
      <div className="caixa">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  )
}
