import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

interface User {
  id:number
  name: string
  email:string
}


async function fetchUsers(signal: AbortSignal): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', { signal });

  if (!res.ok) {
    throw new Error(`Gagal mengambil user (status ${res.status})`);
  }

  const users: User[] = await res.json()
  return users
}


interface UserListProps {
  onRequestSuccess:Dispatch<SetStateAction<number>>
}

function UserList({onRequestSuccess}:UserListProps) {

  const [data, setData] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers():Promise<void> {
      try {
        const users = await fetchUsers(controller.signal)
        setData(users)
        onRequestSuccess((total) => total + 1)
      } catch (err) {
        if(controller.signal.aborted) return
        setError(err instanceof Error ? err.message : "Terjadi Kesalahan")
      } finally{
        if(!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadUsers()

    return () => controller.abort()
  }, [onRequestSuccess])

  if (isLoading) return <p className="animate-pulse text-sm">Loading users...</p>
  if (error) return <p className="text-destructive text-sm">{error}</p>

  return (
    <ul className="divide-y text-sm">
      {data.map((user) => (
        <li key={user.id} className="flex flex-wrap justify-between gap-2 py-2">
          <span className="font-medium">{user.name}</span>
          <span className="text-muted-foreground">{user.email}</span>
        </li>
      ))}
    </ul>
  )
}



export default function ManualFetchProblem() {
  const [isVisible, setIsVisible] = useState<boolean>(true)
  const [requestCount, setRequestCount] = useState<number>(0)

  return (
      <div className="space-y-4">
        <Card>
          <CardTitle>Eksperimen: apakah data di ingat</CardTitle>
          <p className="mb-3 text-sm text-muted-foreground">Klik umount lalu mount lagi</p>

          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setIsVisible(!isVisible)}>
              {isVisible ? "Unmount daftar user" : "mount daftar user"}
              <Badge>Request berhasil: {requestCount}</Badge>
            </Button>
          </div>
        </Card>

        <Card>
          <CardTitle>Daftar user dengan fetch manual</CardTitle>
          {isVisible ? (
            <UserList onRequestSuccess={setRequestCount}/>
          ): (
            <p className="text-sm text-muted-foreground">Component tidak ditampilkan</p>
          )}
        </Card>
      </div>
  )
}
