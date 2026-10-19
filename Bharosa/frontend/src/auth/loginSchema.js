import { z } from 'zod'

// Validate just the role with Zod, and check the submission shape with a
// a plain function; no combined or class-based schema is required.
export const loginRoleSchema = z.enum(['admin', 'customer', 'seller'], {
  required_error: 'Choose a role.',
  invalid_type_error: 'Choose a role.',
})

export function validateLogin(values) {
  if (values === null || typeof values !== 'object' || Array.isArray(values)) {
    return { success: false, message: 'Choose a role.' }
  }
  if (Object.keys(values).some((key) => key !== 'role')) {
    return { success: false, message: 'Unexpected field.' }
  }
  const result = loginRoleSchema.safeParse(values.role)
  if (!result.success) return { success: false, message: result.error.issues[0]?.message || 'Choose a role.' }
  return { success: true, data: { role: result.data } }
}

export async function loginResolver(values) {
  const result = validateLogin(values)
  return result.success
    ? { values: result.data, errors: {} }
    : { values: {}, errors: { role: { type: 'validate', message: result.message } } }
}
