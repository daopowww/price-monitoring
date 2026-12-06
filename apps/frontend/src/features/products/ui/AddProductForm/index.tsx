import { z } from 'zod'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Field, FieldError, FieldLabel } from '@/components/ui/field.tsx'
import { Input } from '@/components/ui/input.tsx'
import { productFormSchema } from '@/features/products/schemas'

export type ProductFormData = z.infer<typeof productFormSchema>

const defaultValues: ProductFormData = {
  article: '',
  brand: '',
  links: ['', ''],
  name: '',
}

type ProductFormProps = {
  onSubmit: (data: ProductFormData) => void
}

export const AddProductForm = ({ onSubmit }: ProductFormProps) => {
  const { handleSubmit, control } = useForm<ProductFormData>({
    defaultValues,
    resolver: zodResolver(productFormSchema),
  })

  const submitHandler = (data: ProductFormData) => {
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(submitHandler)} id="form-add-product">
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="form-add-product__name">
              Название товара
            </FieldLabel>
            <Input
              {...field}
              id="form-add-product__name"
              aria-invalid={fieldState.invalid}
              placeholder="Впишите название товара"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        control={control}
        name="brand"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="form-add-product__brand">
              Название бренда
            </FieldLabel>
            <Input
              {...field}
              id="form-add-product__brand"
              aria-invalid={fieldState.invalid}
              placeholder="Впишите название бренда"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        control={control}
        name="article"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="form-add-product__article">Артикул</FieldLabel>
            <Input
              {...field}
              id="form-add-product__article"
              aria-invalid={fieldState.invalid}
              placeholder="Впишите артикул товара"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      {(['links.0', 'links.1'] as const).map((name, index) => (
        <Controller
          key={name}
          name={name}
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`form-add-product__${name}`}>
                Ссылка {index + 1}
              </FieldLabel>
              <Input
                {...field}
                id={`form-add-product__${name}`}
                type="url"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      ))}
    </form>
  )
}
