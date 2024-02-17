"use client"
import { useNProgress } from './hooks/use-nprogress';

const Template = ({children}) => {
  useNProgress();
  return (
    <main>{children}</main>
  )
}

export default Template
