import { render, screen } from '@testing-library/react';
import App from './App';

test('renders quicknotes board header', () => {
  render(<App />);
  const headerElement = screen.getByText(/QuickNotes Board/i);
  expect(headerElement).toBeInTheDocument();
});

