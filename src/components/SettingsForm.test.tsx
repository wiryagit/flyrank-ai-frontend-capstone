import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SettingsForm } from './SettingsForm'

describe('SettingsForm', () => {
  it('submits valid values', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()

    render(<SettingsForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/display name/i), 'Jane Doe')
    await user.type(
      screen.getByLabelText(/notification email/i),
      'jane@example.com',
    )
    await user.click(screen.getByLabelText(/all audit reports/i))
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })

    expect(onSubmit.mock.calls[0][0]).toEqual({
      displayName: 'Jane Doe',
      email: 'jane@example.com',
      notificationPreference: 'all',
    })
  })

  it('shows validation errors on empty submit', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()

    render(<SettingsForm onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(await screen.findAllByRole('alert')).toHaveLength(3)
    expect(screen.getByText('Display name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(
      screen.getByText('Please select a notification preference'),
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects an invalid email format', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()

    render(<SettingsForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/display name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/notification email/i), 'not-an-email')
    await user.click(screen.getByLabelText(/mentions only/i))
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(
      await screen.findByText('Please enter a valid email address'),
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects a whitespace-only display name', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()

    render(<SettingsForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/display name/i), '   ')
    await user.type(
      screen.getByLabelText(/notification email/i),
      'jane@example.com',
    )
    await user.click(screen.getByLabelText(/no notifications/i))
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(await screen.findByText('Display name is required')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('associates labels and aria-describedby with alert errors', async () => {
    const user = userEvent.setup()

    render(<SettingsForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    const displayNameInput = screen.getByLabelText(/display name/i)
    const emailInput = screen.getByLabelText(/notification email/i)
    const radioGroup = screen.getByRole('radiogroup')

    expect(displayNameInput).toHaveAttribute(
      'aria-describedby',
      'displayName-error',
    )
    expect(emailInput).toHaveAttribute('aria-describedby', 'email-error')
    expect(radioGroup).toHaveAttribute(
      'aria-describedby',
      'notificationPreference-error',
    )

    const alerts = await screen.findAllByRole('alert')
    expect(alerts).toHaveLength(3)
    alerts.forEach((alert) => {
      expect(alert).toHaveAttribute('id')
    })
  })
})
