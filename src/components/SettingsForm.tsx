import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  defaultSettingsValues,
  settingsSchema,
  type SettingsFormData,
} from '../schemas/settingsSchema'
import './SettingsForm.css'

type FieldProps = {
  id: keyof SettingsFormData
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}

function FormField({ id, label, hint, error, children }: FieldProps) {
  return (
    <div className="settings-form__field">
      <label className="settings-form__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {hint && !error ? <p className="settings-form__hint">{hint}</p> : null}
      {error ? (
        <p className="settings-form__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function SettingsForm() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isSubmitting, isValid },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettingsValues,
    mode: 'onBlur',
  })

  const bioValue = watch('bio') ?? ''

  const onSubmit = async (data: SettingsFormData) => {
    setSubmitStatus('idle')

    // Simulated save — replace with an API call when backend is available.
    await new Promise((resolve) => setTimeout(resolve, 600))

    reset(data)
    setSubmitStatus('success')
  }

  const inputClass = (hasError: boolean) =>
    `settings-form__input${hasError ? ' settings-form__input--error' : ''}`

  return (
    <form
      className="settings-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <section className="settings-form__section" aria-labelledby="profile-heading">
        <h2 id="profile-heading" className="settings-form__section-title">
          Profile
        </h2>

        <FormField
          id="displayName"
          label="Display name"
          error={errors.displayName?.message}
        >
          <input
            id="displayName"
            type="text"
            autoComplete="name"
            className={inputClass(Boolean(errors.displayName))}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={
              errors.displayName ? 'displayName-error' : undefined
            }
            {...register('displayName')}
          />
        </FormField>

        <FormField id="email" label="Email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass(Boolean(errors.email))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
        </FormField>

        <FormField
          id="username"
          label="Username"
          hint="Letters, numbers, underscores, and hyphens only."
          error={errors.username?.message}
        >
          <input
            id="username"
            type="text"
            autoComplete="username"
            className={inputClass(Boolean(errors.username))}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? 'username-error' : undefined}
            {...register('username')}
          />
        </FormField>

        <FormField id="bio" label="Bio" error={errors.bio?.message}>
          <textarea
            id="bio"
            className={`settings-form__textarea${
              errors.bio ? ' settings-form__input--error' : ''
            }`}
            aria-invalid={Boolean(errors.bio)}
            aria-describedby={errors.bio ? 'bio-error' : undefined}
            {...register('bio')}
          />
          <span className="settings-form__char-count" aria-live="polite">
            {bioValue.length}/160
          </span>
        </FormField>

        <FormField
          id="website"
          label="Website"
          hint="Optional. Include https://"
          error={errors.website?.message}
        >
          <input
            id="website"
            type="url"
            placeholder="https://example.com"
            className={inputClass(Boolean(errors.website))}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={errors.website ? 'website-error' : undefined}
            {...register('website')}
          />
        </FormField>
      </section>

      <section
        className="settings-form__section"
        aria-labelledby="preferences-heading"
      >
        <h2 id="preferences-heading" className="settings-form__section-title">
          Preferences
        </h2>

        <div className="settings-form__field">
          <div className="settings-form__checkbox-row">
            <input
              id="emailNotifications"
              type="checkbox"
              {...register('emailNotifications')}
            />
            <label
              className="settings-form__checkbox-label"
              htmlFor="emailNotifications"
            >
              <span className="settings-form__label">Email notifications</span>
              <span className="settings-form__hint">
                Receive product updates and activity alerts.
              </span>
            </label>
          </div>
        </div>

        <FormField id="theme" label="Theme" error={errors.theme?.message}>
          <select
            id="theme"
            className={`settings-form__select${
              errors.theme ? ' settings-form__select--error' : ''
            }`}
            aria-invalid={Boolean(errors.theme)}
            aria-describedby={errors.theme ? 'theme-error' : undefined}
            {...register('theme')}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </FormField>
      </section>

      <div className="settings-form__actions">
        <button
          type="submit"
          className="settings-form__button settings-form__button--primary"
          disabled={isSubmitting || !isDirty || !isValid}
        >
          {isSubmitting ? 'Saving…' : 'Save settings'}
        </button>
        <button
          type="button"
          className="settings-form__button settings-form__button--secondary"
          disabled={isSubmitting || !isDirty}
          onClick={() => {
            reset(defaultSettingsValues)
            setSubmitStatus('idle')
          }}
        >
          Reset
        </button>
        {submitStatus === 'success' ? (
          <p className="settings-form__status settings-form__status--success">
            Settings saved successfully.
          </p>
        ) : (
          <p className="settings-form__status">
            {isDirty ? 'You have unsaved changes.' : 'All changes saved.'}
          </p>
        )}
      </div>
    </form>
  )
}
