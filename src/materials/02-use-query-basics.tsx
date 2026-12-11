import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";

interface Post {
  id:number
  userId: number
  title:string
  body:string
}

async function fetchPosts():Promise<Post[]> {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');

    if(!res.ok){
      throw new Error(`Gagal mengambil post (status ${res.status})`)
    }

    const posts:Post[] = await res.json()
    return posts
}


export default function UseQueryBasics() {
  const {data,isPending,isError,error} = useQuery<Post[], Error>({
      queryKey:["posts"],
      queryFn:fetchPosts
  })

  if (isPending) return <p className="animate-pulse text-sm">Loading users...</p>
  if (isError) return <p className="text-destructive text-sm">{error.message}</p>

  return (
    <div className="space-y-4">
      <Card>
        <p className="text-sm">menggunakan react query</p>
      </Card>

      <Card>
        <CardTitle>Daftar Post <Badge>{data.length}</Badge> item</CardTitle>

        <ul className="max-h-96 divide-y overflow-y-auto text-sm">
          {data.map((post) => (
            <li className="py-2">
              <p className="font-medium">{post.id}. {post.title}</p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
