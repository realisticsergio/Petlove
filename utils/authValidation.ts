import * as Yup from 'yup';

const emailPattern = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;

// The first failed rule is shown, so required() goes before the format rules.
const emailSchema = Yup.string()
  .required('Email is required')
  .matches(emailPattern, 'Enter a valid Email');

const passwordSchema = Yup.string()
  .required('Password is required')
  .min(7, 'Password must contain at least 7 characters');

export const loginValidationSchema = Yup.object({
  email: emailSchema,
  password: passwordSchema,
});

export const registrationValidationSchema = Yup.object({
  name: Yup.string().trim().required('Name is required'),

  email: emailSchema,

  password: passwordSchema,

  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
});

const avatarPattern = /^https?:\/\/.*\.(?:png|jpg|jpeg|gif|bmp|webp)$/;

const phonePattern = /^\+38\d{10}$/;

export const editUserValidationSchema = Yup.object({
  name: Yup.string().trim(),

  email: Yup.string().matches(emailPattern, {
    message: 'Enter a valid Email',
    excludeEmptyString: true,
  }),

  phone: Yup.string().matches(phonePattern, {
    message: 'Use format +38XXXXXXXXXX',
    excludeEmptyString: true,
  }),

  avatar: Yup.string().matches(avatarPattern, {
    message: 'Enter a valid image URL',
    excludeEmptyString: true,
  }),
});
