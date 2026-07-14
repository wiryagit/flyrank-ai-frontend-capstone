import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  notificationPreferences,
  settingsSchema,
  type SettingsFormValues,
} from '../schemas/settingsSchema'
import './SettingsForm.css'

type SettingsFormProps = {
  onSubmit: (values: SettingsFormValues) => void
  defaultValues?: Partial<SettingsFormValues>
}

const notificationLabels: Record<
  (typeof notificationPreferences)[number],
  string
> = {
  all: 'All audit reports',
  mentions: 'Mentions only',
  none: 'No notifications',
}

function fieldErrorId(name: keyof SettingsFormValues) {
  return `${name}-error`
}

export function SettingsForm({ onSubmit, defaultValues }: SettingsFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      displayName: '',
      email: '',
      ...defaultValues,
    },
  })

  return (
    <form
      className="settings-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <h2>Account settings</h2>

      <div className="settings-form__field">
        <label htmlFor="displayName">Display name</label>
        <input
          id="displayName"
          type="text"
          autoComplete="name"
          aria-invalid={errors.displayName ? true : undefined}
          aria-describedby={
            errors.displayName ? fieldErrorId('displayName') : undefined
          }
          {...register('displayName')}
        />
        {errors.displayName ? (
          <p
            id={fieldErrorId('displayName')}
            className="settings-form__error"
            role="alert"
          >
            {errors.displayName.message}
          </p>
        ) : null}
      </div>

      <div className="settings-form__field">
        <label htmlFor="email">Notification email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? fieldErrorId('email') : undefined}
          {...register('email')}
        />
        {errors.email ? (
          <p
            id={fieldErrorId('email')}
            className="settings-form__error"
            role="alert"
          >
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <fieldset className="settings-form__field">
        <legend id="notificationPreference-label">
          Report frequency preference
        </legend>
        <div
          className="settings-form__radio-group"
          role="radiogroup"
          aria-labelledby="notificationPreference-label"
          aria-describedby={
            errors.notificationPreference
              ? fieldErrorId('notificationPreference')
              : undefined
          }
        >
          {notificationPreferences.map((preference) => (
            <label
              key={preference}
              htmlFor={`notificationPreference-${preference}`}
              className="settings-form__radio-option"
            >
              <input
                id={`notificationPreference-${preference}`}
                type="radio"
                value={preference}
                {...register('notificationPreference')}
              />
              {notificationLabels[preference]}
            </label>
          ))}
        </div>
        {errors.notificationPreference ? (
          <p
            id={fieldErrorId('notificationPreference')}
            className="settings-form__error"
            role="alert"
          >
            {errors.notificationPreference.message}
          </p>
        ) : null}
      </fieldset>

      <button type="submit" className="settings-form__submit">
        Save settings
      </button>
    </form>
  )
}
