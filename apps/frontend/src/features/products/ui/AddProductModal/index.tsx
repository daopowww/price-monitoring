import {
  AddProductForm,
  type ProductFormData,
} from '@/features/products/ui/AddProductForm'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog.tsx'
import { useFetcher } from 'react-router'
import type { addProductAction } from '@/features/products/pages/actions/addProductAction.ts'
import { useEffect, useState } from 'react'

export const AddProductModal = () => {
  const {
    state,
    submit,
    reset,
    data: result,
  } = useFetcher<typeof addProductAction>()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (state === 'idle' && result && 'id' in result) {
      setOpen(false)
    }
  }, [state, result])

  const isDisabled = state !== 'idle'

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen && state === 'idle') reset()
        setOpen(nextOpen)
      }}
    >
      <DialogTrigger render={<Button>Добавить товар</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Здесь можно добавить товар</DialogTitle>
        </DialogHeader>
        <AddProductForm
          onSubmit={(data: ProductFormData) =>
            submit(data, {
              method: 'POST',
              encType: 'application/json',
            })
          }
        />
        <DialogFooter>
          <Button type="submit" form="form-add-product" disabled={isDisabled}>
            {isDisabled ? 'Добавление товара...' : 'Добавить товар'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
