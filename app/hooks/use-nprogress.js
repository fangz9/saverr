'use client'

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import nProgress from 'nprogress';
import 'nprogress/nprogress.css';


export function useNProgress() {
  const pathname = usePathname()

  useEffect(() => {
    nProgress.start();

    const timer = setTimeout(() => {
      nProgress.done();
    }, 500);  // Adjust the time as per your requirement

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
