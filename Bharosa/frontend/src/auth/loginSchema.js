import { z } from 'zod'

export const loginSchema = z.object({
  role: z.enum(['admin', 'customer', 'seller'], { required_error: 'Choose a role.' }),
}).strict()
