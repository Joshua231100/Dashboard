import {useEffect, useEffectEvent} from 'react';
export function useInterval(callback, delay) {
  // Always sees the latest committed values, without restarting the interval.
  const onTick = useEffectEvent(callback);
  useEffect(()=>{
    if (delay == null) return;
    const id = setInterval(()=>onTick(), delay);
    return ()=>clearInterval(id);
  },[delay]);
}
