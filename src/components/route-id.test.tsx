import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RouteId } from './route-id.js';

function Draft({ id }: { id: string }) {
  const [text, setText] = useState('');
  return (
    <input aria-label={`Name of ${id}`} value={text} onChange={(e) => setText(e.target.value)} />
  );
}

function Next() {
  const navigate = useNavigate();
  return <button onClick={() => navigate('/users/2')}>Next</button>;
}

describe('RouteId', () => {
  it('passes the id and starts a new child with no state for a new id', () => {
    render(
      <MemoryRouter initialEntries={['/users/1']}>
        <Routes>
          <Route
            path="/users/:id"
            element={
              <>
                <RouteId>{(id) => <Draft id={id} />}</RouteId>
                <Next />
              </>
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText('Name of 1'), { target: { value: 'Anna' } });
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect((screen.getByLabelText('Name of 2') as HTMLInputElement).value).toBe('');
  });
});
