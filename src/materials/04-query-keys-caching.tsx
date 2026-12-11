import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";


interface Post {
  id: number;
  title: string;
  body: string;
}

async function fetchPost(postId:number): Promise<Post> {
  await new Promise((resolve) => setTimeout(resolve, 800))

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

  if (!res.ok) {
    throw new Error(`Gagal mengambil post (status ${res.status})`);
  }

  const post: Post = await res.json();
  return post;
}

const postIds:number[] =[1,2,3]

export default function QueryKeysCaching() {
  const [postId, setPostId] = useState<number>(0)

   const {data,error,isPending,isError,isFetching,isStale} = useQuery<Post, Error>({
    queryKey:["post", postId],
    queryFn: () => fetchPost(postId),


    staleTime:10_000,
    enabled:postId>0
   })

   function renderContent() {
    if(postId === 0){
      return <p className="text-sm text-muted-foreground">Pilih salah satu</p>
    }

    if(isPending) return <p className="animate-pulse text-sm">Loading Post {postId} ...</p>
    if(isError) return <p className="text-destructive text-sm">{error.message}.</p>

    return(
      <article className="space-y-2 text-sm">
        <h4 className="font-semibold">
          #{data.id} {data.title}
        </h4>

        <p>{data.body}</p>
      </article>
    )
   }

  return (
    <div className="space-y-4">
      <Card>
        <CardTitle>Pilih Post</CardTitle>
        <p className="mb-3 text-sm text-muted-foreground">
          Coba klik: Post 1 → Post 2 → Post 1. Klik kedua pada Post 1 muncul instan!
        </p>
        <div className="flex flex-wrap gap-2">
          {postIds.map((id) => (
            <Button
              key={id}
              variant={postId === id ? 'default' : 'outline'}
              onClick={() => setPostId(id)}
            >
              Post {id}
            </Button>
          ))}
        </div>

        {postId > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge>queryKey: ["post", {postId}]</Badge>
            <Badge>{isStale ? 'stale (basi)' : 'fresh (segar)'}</Badge>
            <Badge>{isFetching ? '🔄 sedang fetch' : '✅ tidak fetch'}</Badge>
          </div>
        )}
      </Card>

      <Card>{renderContent()}</Card>
    </div>
  );
}
