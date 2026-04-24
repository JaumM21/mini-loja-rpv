import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CheckoutForm } from './CheckoutForm'

describe('CheckoutForm', () => {
  it('renderiza os três campos do formulário', () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument()
    expect(screen.getByLabelText('CEP')).toBeInTheDocument()
  })

  it('exibe erros de campo obrigatório ao submeter formulário vazio', async () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))

    expect(screen.getByText('Nome é obrigatório')).toBeInTheDocument()
    expect(screen.getByText('E-mail é obrigatório')).toBeInTheDocument()
    expect(screen.getByText('CEP é obrigatório')).toBeInTheDocument()
  })

  it('exibe erro para e-mail com formato inválido', async () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    await userEvent.type(screen.getByLabelText('Nome'), 'Maria')
    await userEvent.type(screen.getByLabelText('E-mail'), 'email-sem-arroba')
    await userEvent.type(screen.getByLabelText('CEP'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))

    expect(screen.getByText('E-mail inválido')).toBeInTheDocument()
  })

  it('exibe erro para CEP com menos de 8 dígitos', async () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    await userEvent.type(screen.getByLabelText('Nome'), 'João')
    await userEvent.type(screen.getByLabelText('E-mail'), 'joao@email.com')
    await userEvent.type(screen.getByLabelText('CEP'), '1234')
    await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))

    expect(screen.getByText('CEP deve ter 8 dígitos')).toBeInTheDocument()
  })

  it('chama onSubmit com os dados corretos quando o formulário é válido', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Nome'), 'Maria')
    await userEvent.type(screen.getByLabelText('E-mail'), 'maria@email.com')
    await userEvent.type(screen.getByLabelText('CEP'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))

    expect(onSubmit).toHaveBeenCalledWith({
      nome: 'Maria',
      email: 'maria@email.com',
      cep: '12345678',
    })
  })

  it('não chama onSubmit quando há erros de validação', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    // submete sem preencher nenhum campo
    await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))

    expect(onSubmit).not.toHaveBeenCalled()
  })
})
