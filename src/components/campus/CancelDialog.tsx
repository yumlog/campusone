import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"

interface CancelDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  applicationId: string
  courseName: string
  onConfirmed: () => void
}

export function CancelDialog({ open, onOpenChange, courseName, onConfirmed }: CancelDialogProps) {
  const handleConfirm = () => {
    toast.success("신청이 취소되었습니다.")
    onConfirmed()
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>신청 취소</AlertDialogTitle>
          <AlertDialogDescription>
            <strong className="text-foreground">{courseName}</strong> 과정의 신청을 취소하시겠습니까?
            <br />
            <span className="text-destructive text-xs mt-1 block">취소 후에는 되돌릴 수 없습니다.</span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleConfirm}>
            신청 취소 확인
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
