import { useState, type ComponentType } from "react"

import ManualFetchProblem from "@/materials/01-manual-fetch-problem"
import UseQueryBasics from "@/materials/02-use-query-basics"
import LoadingErrorHandling from "@/materials/03-loading-error-handling"
import QueryKeysCaching from "@/materials/04-query-keys-caching"
import UseMutationCrud from "@/materials/05-use-mutation-crud"
import QueryInvalidation from "@/materials/06-query-invalidation"
import PaginationPublicApi from "@/materials/07-pagination-public-api"
import InfiniteQueryIntro from "@/materials/08-infinite-query-intro"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Material {
  title: string
  duration?: number
  Component: ComponentType
}

const materials: Material[] = [
  { title: "Masalah Manual Data Fetching", Component: ManualFetchProblem },
  { title: "Setup & useQuery Dasar",  Component: UseQueryBasics },
  { title: "Error & Loading Handling",  Component: LoadingErrorHandling },
  { title: "Query Keys & Caching",  Component: QueryKeysCaching },
  { title: "useMutation (POST, PUT, DELETE)",  Component: UseMutationCrud },
  { title: "Query Invalidation",  Component: QueryInvalidation },
  { title: "Pagination",  Component: PaginationPublicApi },
  { title: "Infinite Query",  Component: InfiniteQueryIntro },
]

// Nomor materi 2 digit: 0 -> "01"
const formatNumber = (index: number): string => String(index + 1).padStart(2, "0")

export default function App() {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const activeMaterial = materials[activeIndex]
  const ActiveComponent = activeMaterial.Component

  return (
    <div className="mx-auto max-w-6xl p-4 pb-24 md:p-8 md:pb-24">
      <header className="border-b pb-4">
        <h1 className="text-2xl font-bold">Meet 22 — React Query (Server State)</h1>
        <p className="text-sm text-muted-foreground">Mentor: Henry Rivardo - Software Engineer</p>
      </header>

      <div className="mt-6 flex flex-col gap-6 md:flex-row">
        <nav aria-label="Daftar materi" className="md:w-64 md:shrink-0">
          <ul className="flex flex-wrap gap-1 md:flex-col">
            {materials.map((material, index) => (
              <li key={material.title}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={index === activeIndex ? "page" : undefined}
                  className={cn(
                    "w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm",
                    index === activeIndex ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  {formatNumber(index)}. {material.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold">
            {formatNumber(activeIndex)}. {activeMaterial.title}
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">Durasi: {activeMaterial.duration} menit</p>

          <ActiveComponent />

          <div className="mt-6 flex justify-between border-t pt-4">
            <Button
              variant="outline"
              onClick={() => setActiveIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
            >
              ← Previous
            </Button>
            <Button
              onClick={() => setActiveIndex(activeIndex + 1)}
              disabled={activeIndex === materials.length - 1}
            >
              Next →
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}
