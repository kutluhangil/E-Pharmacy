import * as yup from 'yup'

const PHONE_PATTERN = /^\+?[0-9\s-]{7,15}$/

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required('Email address is required.')
    .email('Enter a valid email address.'),
  password: yup
    .string()
    .required('Password is required.')
    .min(6, 'The password must be at least 6 characters long.'),
})

export type LoginFormValues = yup.InferType<typeof loginSchema>

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required('User name is required.')
    .min(2, 'Enter at least 2 characters.'),
  email: yup
    .string()
    .trim()
    .required('Email address is required.')
    .email('Enter a valid email address.'),
  phone: yup
    .string()
    .trim()
    .required('Phone number is required.')
    .matches(PHONE_PATTERN, 'Enter a valid phone number, for example +380 44 123 4567.'),
  password: yup
    .string()
    .required('Password is required.')
    .min(6, 'The password must be at least 6 characters long.'),
})

export type RegisterFormValues = yup.InferType<typeof registerSchema>
