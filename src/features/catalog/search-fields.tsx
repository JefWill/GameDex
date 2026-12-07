type SearchValues = { title: string; year: string };

export function SearchFields({ values, onChange, disabled }: {
  values: SearchValues;
  onChange: (values: SearchValues) => void;
  disabled: boolean;
}) {
  return (
    <>
      <label>
        Título
        <input name="titulo" type="search" required maxLength={100} value={values.title} disabled={disabled}
          onChange={(event) => onChange({ ...values, title: event.target.value })} />
      </label>
      <label>
        Ano (opcional)
        <input name="ano" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} value={values.year} disabled={disabled}
          onChange={(event) => onChange({ ...values, year: event.target.value })} />
      </label>
    </>
  );
}
