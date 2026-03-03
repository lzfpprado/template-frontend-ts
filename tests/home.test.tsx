import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Home } from '../src/pages/Home';

describe('Home Page', () => {
  it('deve renderizar o título', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>,
    );

    expect(screen.getByText('Frontend Template')).toBeInTheDocument();
  });
});
