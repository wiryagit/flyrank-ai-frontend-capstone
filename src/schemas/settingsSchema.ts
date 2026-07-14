import { z } from 'zod'

export const notificationPreferences = ['all', 'mentions', 'none'] as const

export const settingsSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, { message: 'Display name is required' })
    .min(2, { message: 'Display name must be at least 2 characters' })
    .max(50, { message: 'Display name must be at most 50 characters' }),
  email: z
    .string()
    .min(1, { message: 'Email is required' })
    .pipe(z.email({ message: 'Please enter a valid email address' })),
  notificationPreference: z.enum(notificationPreferences, {
    message: 'Please select a notification preference',
  }),
})

export type SettingsFormValues = z.infer<typeof settingsSchema>
