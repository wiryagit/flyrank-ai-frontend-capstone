import { z } from 'zod'

export const settingsSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, 'Display name must be at least 2 characters')
    .max(50, 'Display name must be at most 50 characters'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be at most 20 characters')
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      'Username may only contain letters, numbers, underscores, and hyphens',
    ),
  bio: z
    .string()
    .max(160, 'Bio must be at most 160 characters')
    .optional()
    .or(z.literal('')),
  website: z
    .string()
    .trim()
    .url('Enter a valid URL (include https://)')
    .optional()
    .or(z.literal('')),
  emailNotifications: z.boolean(),
  theme: z.enum(['system', 'light', 'dark'], {
    error: 'Select a theme preference',
  }),
})

export type SettingsFormData = z.infer<typeof settingsSchema>

export const defaultSettingsValues: SettingsFormData = {
  displayName: '',
  email: '',
  username: '',
  bio: '',
  website: '',
  emailNotifications: true,
  theme: 'system',
}
