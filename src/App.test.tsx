import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import App from './App'

describe('App', () => {
  test('renders the phonetic tool heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: '注音服务网页' }),
    ).toBeInTheDocument()
    expect(screen.getByText('普通话 / 粤语 / IPA')).toBeInTheDocument()
  })

  test('fills the textarea with a sample sentence', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getByRole('button', { name: '填充示例文本' }))

    expect(screen.getByLabelText('待标注文本')).toHaveValue('你好 world，欢迎体验注音服务。')
  })

  test('shows a recoverable error state when annotation fails', async () => {
    const user = userEvent.setup()
    const failingAnnotate = vi
      .fn()
      .mockRejectedValue(new Error('dictionary unavailable'))

    render(<App annotate={failingAnnotate} />)

    await user.type(screen.getByLabelText('待标注文本'), 'hello')

    expect(
      await screen.findByText('暂时无法生成注音结果，请重试。'),
    ).toBeInTheDocument()
    expect(screen.queryByText('正在生成注音结果...')).not.toBeInTheDocument()
  })
})
