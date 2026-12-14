'use client';

import { useState, type FormEvent } from 'react';
import { ActionIcon } from '../components/action-icon.js';
import { Field } from '../components/field.js';
import { SearchInput } from '../components/search-input.js';
import { Button } from '../ui/button.js';
import { useMailText } from './texts.js';
import { normalAddress } from './views.js';

interface AddressFilterProps {
  address: string;
  onChange: (address: string) => void;
}

export function AddressFilter({ address, onChange }: AddressFilterProps) {
  const text = useMailText();
  const [value, setValue] = useState(address);
  const [error, setError] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = value.trim() === '' ? '' : normalAddress(value);
    if (next === null) {
      setError(text.addressInvalid);
      return;
    }
    setError('');
    setValue(next);
    onChange(next);
  };

  const reset = () => {
    setError('');
    setValue('');
    onChange('');
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-wrap items-start gap-2">
      <Field
        label={<span className="sr-only">{text.address}</span>}
        error={error}
        className="min-w-0 max-w-sm flex-1 basis-48"
      >
        <SearchInput
          aria-label={text.address}
          placeholder="anna@example.test"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </Field>
      <Button type="submit">
        <ActionIcon action="filter" />
        {text.filter}
      </Button>
      {address && (
        <Button type="button" variant="outline" onClick={reset}>
          <ActionIcon action="reset" />
          {text.reset}
        </Button>
      )}
    </form>
  );
}
