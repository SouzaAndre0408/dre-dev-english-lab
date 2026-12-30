/** alternativa clicável; certo/errado aparece também em texto, não só na cor */
export function Option({ name, text, checked, result, onChange }: { name: string; text: string; checked: boolean; result?: boolean; onChange: () => void }) {
  const look =
    result === true ? 'border-success bg-success/15' : result === false ? 'border-danger bg-danger/15' : checked ? 'border-g1 bg-g1/15' : 'border-line bg-bg/40';
  return (
    <label className={`lift flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-sm ${look}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} />
      {text}
      {result !== undefined && <span className={`ml-auto shrink-0 font-bold ${result ? 'text-success' : 'text-danger'}`}>{result ? '✓ certo' : '✗ tente de novo'}</span>}
    </label>
  );
}
