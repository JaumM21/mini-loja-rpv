import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Cart } from './Cart'
import { mockCartItems } from '../../data/products'

describe('Cart', () => {
  it('exibe mensagem quando o carrinho está vazio', () => {
    render(<Cart items={[]} onRemove={jest.fn()} />)

    expect(screen.getByText('Seu carrinho está vazio')).toBeInTheDocument()
  })

  it('renderiza todos os itens do carrinho', () => {
    render(<Cart items={mockCartItems} onRemove={jest.fn()} />)

    expect(screen.getByText('Camiseta Básica')).toBeInTheDocument()
    expect(screen.getByText('Tênis Esportivo')).toBeInTheDocument()
  })

  it('exibe o total calculado corretamente', () => {
    // mockCartItems: Camiseta R$49,90 x2 + Tênis R$199,90 x1 = R$299,70
    render(<Cart items={mockCartItems} onRemove={jest.fn()} />)

    expect(screen.getByText(/total:/i)).toHaveTextContent('R$ 299,70')
  })

  it('chama onRemove com o id correto ao clicar em remover', async () => {
    const onRemove = jest.fn()
    render(<Cart items={mockCartItems} onRemove={onRemove} />)

    // clica no botão remover do primeiro item (Camiseta Básica, id=1)
    await userEvent.click(screen.getAllByRole('button', { name: /remover/i })[0])

    expect(onRemove).toHaveBeenCalledWith(1)
  })

  it('não exibe a mensagem de carrinho vazio quando há itens', () => {
    render(<Cart items={mockCartItems} onRemove={jest.fn()} />)

    expect(screen.queryByText('Seu carrinho está vazio')).not.toBeInTheDocument()
  })
})
