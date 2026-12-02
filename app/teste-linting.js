import { useState } from "react"

// Arquivo com erros propositais para testar o workflow de linting.
export default function TesteLinting({ ativo }) {
  if (ativo) {
    const [valor] = useState(0)
    return <p>{valor}</p>
  }
      return <p>inativo</p>
}
