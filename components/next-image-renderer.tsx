import Image from 'next/image'
import type { RenderImageProps } from '@/components/coverflow'

export function renderNextImage({ priority, ...props }: RenderImageProps) {
  return (
    <Image
      {...props}
      alt={props.alt}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
