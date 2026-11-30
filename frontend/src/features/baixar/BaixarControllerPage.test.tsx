import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BaixarControllerPage, URL_DOWNLOAD_CONTROLLER, URL_LICENCA_CONTROLLER, URL_VERSOES_CONTROLLER } from './BaixarControllerPage'

describe('BaixarControllerPage', () => {
  it('mostra o botão de baixar apontando para o instalador mais recente no repositório de lançamentos', () => {
    render(<BaixarControllerPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Controller' })).toBeInTheDocument()
    const botao = screen.getByRole('link', { name: 'Baixar para Windows' })
    expect(botao).toHaveAttribute('href', 'https://github.com/fereziniNi/controller-releases/releases/latest/download/Controller-Setup.exe')
    expect(botao).toHaveAttribute('href', URL_DOWNLOAD_CONTROLLER)
    expect(botao.getAttribute('rel')).toContain('noopener')
  })

  it('explica o aviso do Windows (instalador sem assinatura) e como continuar', () => {
    render(<BaixarControllerPage />)

    expect(screen.getByText(/O Windows protegeu seu computador/)).toBeInTheDocument()
    expect(screen.getByText(/Executar assim mesmo/)).toBeInTheDocument()
    expect(screen.getByText(/não pede administrador/)).toBeInTheDocument()
  })

  it('diz o que precisa (Windows, Docker, Git), que é gratuito e que os dados ficam no computador', () => {
    render(<BaixarControllerPage />)

    expect(screen.getByText(/Windows 10 ou 11 \(64 bits\) · uso gratuito · precisa do Docker Desktop e do Git/)).toBeInTheDocument()
    expect(screen.getByText(/Tudo fica no seu computador/)).toBeInTheDocument()
  })

  it('links externos abrem em outra aba com noopener e a licença está à vista', () => {
    render(<BaixarControllerPage />)

    const versoes = screen.getByRole('link', { name: 'Ver todas as versões e novidades' })
    const licenca = screen.getByRole('link', { name: /Licença: uso gratuito, todos os direitos reservados/ })
    expect(versoes).toHaveAttribute('href', URL_VERSOES_CONTROLLER)
    expect(licenca).toHaveAttribute('href', URL_LICENCA_CONTROLLER)
    for (const l of [versoes, licenca]) {
      expect(l).toHaveAttribute('target', '_blank')
      expect(l.getAttribute('rel')).toContain('noopener')
    }
  })
})
