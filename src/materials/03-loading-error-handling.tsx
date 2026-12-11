import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

interface User {
  id:number
  name:string
  email: string
}

type Mode = "success" | "error" | "empty"

const urls: Record<Mode, string> = {
  success: 'https://jsonplaceholder.typicode.com/users',
  error: 'https://jsonplaceholder.typicode.com/alamat-error',
  empty: 'https://jsonplaceholder.typicode.com/users?id=0',
};




async function fetchUsers(mode:Mode): Promise<User[]> {
  const res = await fetch(urls[mode])

  if (!res.ok) {
    throw new Error(`Gagal mengambil post (status ${res.status})`);
  }

  const users: User[] = await res.json();
  return users;
}


export default function LoadingErrorHandling() {
  const [mode, setMode] = useState<Mode>("success")

  const {data,error,isPending,isError,isFetching, refetch} = useQuery<User[], Error>({
    queryKey:["users", mode],
    queryFn:() => fetchUsers(mode),
    retry:1
  })

  function renderContent (){
    if(isPending){
      <p className="animate-pulse text-sm">Loading pertama kali...</p>
    }

    if(isError){
      return(
        <div className="space-y-2">
          <p className="text-sm text-destructive">{error.message}</p>
          <Button variant="outline" onClick={() => refetch()}>Coba Lagi</Button>
        </div>
      )
    }


  return (
    <ul className="divide-y text-sm">
      {data?.map((user) => (
        <li key={user.id} className="py-2">
          {user.name} - <span className="text-muted-foreground">{user.email}</span>
        </li>
      ))}
    </ul>
  )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardTitle>Control simulasi</CardTitle>

        <div className="flex flex-wrap gap-2">
          <Button variant={mode === 'success' ? 'default' : 'outline'} onClick={() => setMode("success")}>
            Simulasi request Sukses
          </Button>
          <Button variant={mode === 'error' ? 'default' : 'outline'} onClick={() => setMode("error")}>Simulasi request Error</Button>
          <Button variant={mode === 'empty' ? 'default' : 'outline'} onClick={() => setMode("empty")}>
            Simulasi request Kosong
          </Button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Badge>isPending: {String(isPending)}</Badge>
          <Badge>isFetching: {String(isFetching)}</Badge>
          <Badge>isError: {String(isError)}</Badge>
        </div>
      </Card>
      <Card>
        <CardTitle>Hasil</CardTitle>
        {renderContent()}
      </Card>
    </div>
  );


}
