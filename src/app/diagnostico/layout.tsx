import type { ReactNode } from 'react';
import { Diagnostico } from '@/components/diagnostico/Diagnostico';

// As duas telas (/diagnostico e /diagnostico/resultado) dividem o mesmo componente, que fica aqui no layout
// para o estado e a animação de troca de tela continuarem ao mudar de endereço.
export default function LayoutDiagnostico({ children }: { children: ReactNode }) {
  return (
    <>
      <Diagnostico />
      {children}
    </>
  );
}
