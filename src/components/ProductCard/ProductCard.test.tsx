import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from './ProductCard'
import { mockProduct, mockOutOfStockProduct } from '../../data/products'

describe('ProductCard', () => {
  it('renderiza o nome do produto', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    expect(screen.getByRole('heading', { name: mockProduct.name })).toBeInTheDocument()
  })

  it('renderiza o preço formatado em reais', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    expect(screen.getByText('R$ 49,90')).toBeInTheDocument()
  })

  it('exibe o badge de esgotado quando produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={jest.fn()} />)

    expect(screen.getByText('Esgotado')).toBeInTheDocument()
  })

  it('não exibe o badge de esgotado quando produto está em estoque', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    expect(screen.queryByText('Esgotado')).not.toBeInTheDocument()
  })

  it('desabilita o botão quando produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={jest.fn()} />)

    expect(screen.getByRole('button', { name: /adicionar ao carrinho/i })).toBeDisabled()
  })

  it('chama onAddToCart com o id correto ao clicar no botão', async () => {
    const onAddToCart = jest.fn()
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />)

    await userEvent.click(screen.getByRole('button', { name: /adicionar ao carrinho/i }))

    expect(onAddToCart).toHaveBeenCalledWith(mockProduct.id)
  })
})
