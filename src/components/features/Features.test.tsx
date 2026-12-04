import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Features from './Features'

describe('Features', () => {
  it('renders the feature title, description, and number', () => {
    render(<Features />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'XeoryExtensionの特徴' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'モバイルレスポンシブ' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Mobile Responsive')).toBeInTheDocument()
    expect(screen.getByText('01')).toBeInTheDocument()
  })
})
