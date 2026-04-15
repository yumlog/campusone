import * as React from "react"
import { UploadIcon, XIcon, FileIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  accept?: string
  maxSizeMB?: number
  multiple?: boolean
  value?: File[]
  onChange?: (files: File[]) => void
  className?: string
  disabled?: boolean
}

function FileUpload({
  accept = ".pdf,.jpg,.jpeg,.png,.docx,.xlsx",
  maxSizeMB = 10,
  multiple = true,
  value = [],
  onChange,
  className,
  disabled = false,
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = React.useState(false)
  const [errors, setErrors] = React.useState<string[]>([])

  const validateAndAdd = (newFiles: FileList | null) => {
    if (!newFiles) return
    const validFiles: File[] = []
    const newErrors: string[] = []

    Array.from(newFiles).forEach((file) => {
      if (file.size > maxSizeMB * 1024 * 1024) {
        newErrors.push(`${file.name}: 파일 크기는 ${maxSizeMB}MB 이하여야 합니다.`)
        return
      }
      const ext = "." + file.name.split(".").pop()?.toLowerCase()
      const acceptedExts = accept.split(",").map((a) => a.trim().toLowerCase())
      if (!acceptedExts.includes(ext)) {
        newErrors.push(`${file.name}: 허용되지 않는 파일 형식입니다.`)
        return
      }
      validFiles.push(file)
    })

    setErrors(newErrors)
    if (validFiles.length > 0) {
      onChange?.(multiple ? [...value, ...validFiles] : validFiles)
    }
  }

  const removeFile = (index: number) => {
    onChange?.(value.filter((_, i) => i !== index))
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        className={cn(
          "flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-input p-10 text-center cursor-pointer transition-all duration-200",
          isDragOver && "border-lime bg-lime/5",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        onDragOver={(e) => {
          e.preventDefault()
          if (!disabled) setIsDragOver(true)
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragOver(false)
          if (!disabled) validateAndAdd(e.dataTransfer.files)
        }}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            inputRef.current?.click()
          }
        }}
      >
        <UploadIcon className="size-8 text-muted-foreground mb-3" />
        <p className="text-sm font-bold uppercase">파일을 드래그하거나 클릭하여 업로드</p>
        <p className="text-xs text-muted-foreground mt-2">
          허용 형식: PDF, JPG, PNG, DOCX, XLSX | 최대 {maxSizeMB}MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => validateAndAdd(e.target.files)}
          disabled={disabled}
        />
      </div>

      {errors.length > 0 && (
        <div className="space-y-1">
          {errors.map((err, i) => (
            <p key={i} className="text-xs text-destructive font-medium">
              {err}
            </p>
          ))}
        </div>
      )}

      {value.length > 0 && (
        <ul className="space-y-2">
          {value.map((file, index) => (
            <li
              key={index}
              className="flex items-center gap-3 rounded-sm border border-border bg-accent px-4 py-3 text-sm"
            >
              <FileIcon className="size-4 text-muted-foreground shrink-0" />
              <span className="flex-1 truncate font-medium">{file.name}</span>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {(file.size / 1024 / 1024).toFixed(1)}MB
              </span>
              {!disabled && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFile(index)
                  }}
                  className="text-muted-foreground hover:text-destructive transition-colors"
                >
                  <XIcon className="size-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileUpload }
