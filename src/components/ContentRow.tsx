import type { ReactNode } from 'react';

type ContentRowProps = {
  children: ReactNode;
};

export default function ContentRow({ children }: ContentRowProps) {
  return (
    <div className="-mx-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
      <div className="flex w-max gap-5">{children}</div>
    </div>
  );
}
