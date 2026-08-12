import { TuyauHTTPError } from '@tuyau/client'
import { message } from 'antd'

interface ValidationErrorItem {
  field: string
  message: string
}

export interface ValidationFieldError<TField extends string> {
  name: TField
  errors: string[]
}

const isValidationErrorItem = (value: unknown): value is ValidationErrorItem => {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  return (
    'field' in value &&
    typeof value.field === 'string' &&
    'message' in value &&
    typeof value.message === 'string'
  )
}

const isFieldName = <T extends object>(
  field: string,
  fields: T
): field is Extract<keyof T, string> => {
  return field in fields
}

export const getValidationFieldErrors = <T extends object>(
  error: unknown,
  fields: T
): ValidationFieldError<Extract<keyof T, string>>[] | null => {
  if (!(error instanceof TuyauHTTPError) || error.status !== 422) {
    return null
  }

  if (typeof error.value !== 'object' || error.value === null || !('errors' in error.value)) {
    return null
  }

  if (!Array.isArray(error.value.errors)) {
    return null
  }

  const fieldErrors = error.value.errors
    .filter(isValidationErrorItem)
    .filter(
      (
        validationError
      ): validationError is ValidationErrorItem & {
        field: Extract<keyof T, string>
      } => isFieldName(validationError.field, fields)
    )
    .map((validationError) => ({
      name: validationError.field,
      errors: [validationError.message],
    }))

  return fieldErrors.length > 0 ? fieldErrors : null
}

export const getErrorMessage = (error: unknown, fallbackMessage: string): string => {
  if (error instanceof TuyauHTTPError && error.status < 500) {
    const responseMessage =
      typeof error.value === 'object' && error.value !== null && 'message' in error.value
        ? error.value.message
        : undefined

    if (typeof responseMessage === 'string' && responseMessage.trim().length > 0) {
      return responseMessage
    }
  }

  return fallbackMessage
}

export const errorHandler = (fallbackMessage: string) => (error: unknown) => {
  message.error(getErrorMessage(error, fallbackMessage))
}
