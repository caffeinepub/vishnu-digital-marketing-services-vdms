import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Inquiry } from '../backend';

export function useGetAllInquiries() {
  const { actor, isFetching } = useActor();

  return useQuery<Inquiry[]>({
    queryKey: ['inquiries'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInquiries();
    },
    enabled: !!actor && !isFetching
  });
}

export function useGetInquiryById(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Inquiry | null>({
    queryKey: ['inquiry', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getInquiryById(id);
    },
    enabled: !!actor && !isFetching
  });
}
