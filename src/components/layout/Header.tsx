import { Sparkles } from 'lucide-react'

export function Header() {
  return (
    <header className="w-full border-b border-[#EAE4D9] bg-[#FAF8F5]/85 backdrop-blur-xs">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E6EFEA] text-[#5D8276]"
            aria-hidden="true"
          >
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display block text-lg font-semibold tracking-tight text-[#23333D] leading-none">
              CALMA
            </span>
            <span className="mt-1 block text-xs text-[#5A6D78]">
              Un momento para ti
            </span>
          </div>
        </div>

        <span className="rounded-full bg-[#F2ECE2] px-3 py-1 text-xs font-medium text-[#5A6D78]">
          Espacio guiado
        </span>
      </div>
    </header>
  )
}