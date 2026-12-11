import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";


interface Todo {
  id: number
  userId:number
  title:string
  completed:boolean
}


type NewTodo = Omit<Todo, "id">

const BASE_URL = 'https://jsonplaceholder.typicode.com/todos';
const JSON_HEADERS = { 'Content-Type': 'application/json' };


async function fetchTodos():Promise<Todo[]> {
    const res = await fetch(`${BASE_URL}?_limit=5`)
    if(!res.ok) throw new Error(`Gagal mengambil todo (status ${res.status})`)
    const todos:Todo[] = await res.json()
    return todos
}

async function createTodo(newTodo:NewTodo):Promise<Todo> {
  const res = await fetch(BASE_URL, {
    method:"POST",
    headers:JSON_HEADERS,
    body:JSON.stringify(newTodo)
  })

 if(!res.ok) throw new Error(`Gagal menambah todo (status ${res.status})`);
 const created:Todo = await res.json()
 return created

}

async function updateTodo(todo: Todo): Promise<Todo> {
  const res = await fetch(`${BASE_URL}/${todo.id}`, {
    method: 'PUT',
    headers: JSON_HEADERS,
    body: JSON.stringify(todo),
  });

  if (!res.ok) throw new Error(`Gagal mengubah todo (status ${res.status})`);
  const updated: Todo = await res.json();
  return updated;
}

async function deleteTodo(id:number): Promise<number> {
  const res = await fetch(`${BASE_URL}/${id}`, {method: 'DELETE'});

  if (!res.ok) throw new Error(`Gagal menghapus todo (status ${res.status})`);
  return id
}




export default function UseMutationCrud() {
  const [title, setTitle] = useState<string>("")

  const todosQuery = useQuery<Todo[], Error>({queryKey: ['todos'], queryFn: fetchTodos})

  const createMutation = useMutation<Todo, Error, NewTodo>({
    mutationFn: createTodo,
  });
  const updateMutation = useMutation<Todo, Error, Todo>({
    mutationFn: updateTodo,
  });
  const deleteMutation = useMutation<number, Error, number>({
    mutationFn: deleteTodo,
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>):void {
    event.preventDefault()
    if(title.trim() === "") return
    createMutation.mutate({title:title.trim(), completed:false, userId:1})

  }

 return (
   <div className="space-y-4">
     <Card>
       <p className="text-sm">
         ⚠️ JSONPlaceholder tidak benar-benar menyimpan data. Perhatikan <strong>respons</strong>{' '}
         server di bawah. Daftar todo tetap sama.
       </p>
     </Card>

     <Card>
       <CardTitle>Tambah Todo (POST)</CardTitle>
       <form onSubmit={handleSubmit} className="flex gap-2">
         <Input
           aria-label="Judul todo"
           placeholder="Contoh: Belajar useMutation"
           value={title}
           onChange={(event) => setTitle(event.target.value)}
         />
         {/* STEP 5: isPending dipakai untuk mencegah klik dobel. */}
         <Button type="submit" disabled={createMutation.isPending}>
           {createMutation.isPending ? 'Mengirim...' : 'Tambah'}
         </Button>
       </form>

       {createMutation.isError && (
         <p className="mt-2 text-sm text-destructive">❌ {createMutation.error.message}</p>
       )}
       {createMutation.isSuccess && (
         <p className="mt-2 text-sm">
           Server menjawab: id {createMutation.data.id} — "{createMutation.data.title}"
         </p>
       )}
     </Card>

     <Card>
       <CardTitle>Daftar Todo (PUT & DELETE)</CardTitle>
       {todosQuery.isPending && <p className="animate-pulse text-sm">⏳ Loading...</p>}
       {todosQuery.isError && (
         <p className="text-sm text-destructive">❌ {todosQuery.error.message}</p>
       )}

       <ul className="divide-y text-sm">
         {todosQuery.data?.map((todo) => (
           <li key={todo.id} className="flex flex-wrap items-center gap-2 py-2">
             <span className="min-w-0 flex-1">
               {todo.completed ? '✅' : '⬜'} {todo.title}
             </span>
             <Button
               variant="outline"
               disabled={updateMutation.isPending}
               onClick={() => updateMutation.mutate({ ...todo, completed: !todo.completed })}
             >
               Update
             </Button>
             <Button
               variant="destructive"
               disabled={deleteMutation.isPending}
               onClick={() => deleteMutation.mutate(todo.id)}
             >
               Delete
             </Button>
           </li>
         ))}
       </ul>

       <Button
         variant="secondary"
         className="mt-3"
         disabled={updateMutation.isPending}
         onClick={() =>
           updateMutation.mutate({ id: 9999, userId: 1, title: 'Tidak ada', completed: true })
         }
       >
         Simulasi PUT Gagal (ID 9999)
       </Button>
     </Card>

     <Card>
       <CardTitle>Status Mutation (real-time)</CardTitle>
       <div className="space-y-2 text-sm">
         <p>
           <Badge>POST: {createMutation.status}</Badge>
         </p>
         <p>
           <Badge>PUT: {updateMutation.status}</Badge>{' '}
           {updateMutation.isSuccess &&
             `todo #${updateMutation.data.id} -> completed: ${String(updateMutation.data.completed)}`}
           {updateMutation.isError && (
             <span className="text-destructive">{updateMutation.error.message}</span>
           )}
         </p>
         <p>
           <Badge>DELETE: {deleteMutation.status}</Badge>{' '}
           {deleteMutation.isSuccess && `todo #${deleteMutation.data} dihapus`}
           {deleteMutation.isError && (
             <span className="text-destructive">{deleteMutation.error.message}</span>
           )}
         </p>
       </div>
     </Card>
   </div>
 );
}
