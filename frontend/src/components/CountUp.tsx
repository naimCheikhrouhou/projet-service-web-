import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';

/** Compteur animé : passe en douceur de l'ancienne valeur à la nouvelle. */
export default function CountUp({ value }: { value: number }) {
  const [n, setN] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const c = animate(from.current, value, { duration: 0.9, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) });
    from.current = value;
    return () => c.stop();
  }, [value]);
  return <>{n}</>;
}
