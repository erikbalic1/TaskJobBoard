import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TaskJobBoard from './TaskJobBoard';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TaskJobBoard />
    </QueryClientProvider>
  );
}

