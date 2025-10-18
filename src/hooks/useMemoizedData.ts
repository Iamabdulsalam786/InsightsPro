import { useMemo } from 'react';

const useMemoizedData = <T,>(data: T[], processor: (data: T[]) => T[]) => {
  return useMemo(() => {
    return processor(data);
  }, [data, processor]);
};

export default useMemoizedData;