import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { createTask, deleteTask, getTasks, updateTask } from '@/api/mockTasks.api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import type { Task, UpdateTaskInput } from '@/types/task.types';

export default function QueryInvalidation() {
  const [title, setTitle] = useState<string>('');
  const [useInvalidate, setUseInvalidate] = useState<boolean>(true);


  const queryClient = useQueryClient();


  const { data, error, isPending, isError, isFetching, refetch } = useQuery<Task[], Error>({
    queryKey: ['tasks'],
    queryFn: getTasks,
    staleTime: 60_000,
  });


  function refreshTasks(): Promise<void> | undefined {
    if (!useInvalidate) return;
    return queryClient.invalidateQueries({ queryKey: ['tasks'] });
  }


  const addMutation = useMutation<Task, Error, string>({
    mutationFn: createTask,
    onSuccess: () => {
      setTitle('');
      return refreshTasks();
    },
  });

  const updateMutation = useMutation<Task, Error, UpdateTaskInput>({
    mutationFn: updateTask,
    onSuccess: refreshTasks,
  });

  const deleteMutation = useMutation<number, Error, number>({
    mutationFn: deleteTask,
    onSuccess: refreshTasks,
  });

  const isSaving = addMutation.isPending || updateMutation.isPending || deleteMutation.isPending;
  const mutationError = addMutation.error ?? updateMutation.error ?? deleteMutation.error;

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    addMutation.mutate(title);
  }

  return (
    <div className="space-y-4">
      <Card>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={useInvalidate}
            onChange={(event) => setUseInvalidate(event.target.checked)}
          />
          Pakai invalidateQueries
        </label>
        <p className="mt-1 text-sm text-muted-foreground">
          {useInvalidate
            ? 'Daftar akan otomatis terbarui setelah mutation.'
            : 'Server berubah, tetapi daftar di layar tetap data lama.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge>{isSaving ? 'menyimpan ke server...' : 'server: idle'}</Badge>
          <Badge>{isFetching ? 'refetch daftar...' : 'daftar: idle'}</Badge>
          <Button variant="outline" onClick={() => refetch()}>
            Lihat data server (refetch)
          </Button>
        </div>
      </Card>

      <Card>
        <CardTitle>Daftar Task</CardTitle>
        <form onSubmit={handleSubmit} className="mb-3 flex gap-2">
          <Input
            aria-label="Judul task"
            placeholder="Task baru (minimal 3 karakter)"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <Button type="submit" disabled={addMutation.isPending}>
            {addMutation.isPending ? 'Menyimpan...' : 'Tambah'}
          </Button>
        </form>

        {mutationError && (
          <p className="mb-2 text-sm text-destructive">{mutationError.message}</p>
        )}
        {isPending && <p className="animate-pulse text-sm">Loading tasks...</p>}
        {isError && <p className="text-sm text-destructive">{error.message}</p>}
        {data?.length === 0 && <p className="text-sm text-muted-foreground">📭 Belum ada task.</p>}

        <ul className="divide-y text-sm">
          {data?.map((task) => (
            <li key={task.id} className="flex items-center gap-2 py-2">
              <input
                type="checkbox"
                aria-label={`Tandai selesai: ${task.title}`}
                checked={task.completed}
                disabled={updateMutation.isPending}
                onChange={() => updateMutation.mutate({ id: task.id, completed: !task.completed })}
              />
              <span className={task.completed ? 'flex-1 line-through opacity-60' : 'flex-1'}>
                {task.title}
              </span>
              <Button
                variant="destructive"
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(task.id)}
              >
                Hapus
              </Button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
