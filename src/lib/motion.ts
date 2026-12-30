/* por padrão o app segue o sistema; o usuário pode forçar as animações */
let forced = false;
export const setMotionForced = (v: boolean) => (forced = v);
export const motionForced = () => forced;
export const systemReducesMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
