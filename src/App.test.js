import { render, screen } from '@testing-library/react';
import App from './App';

test('renders calculator display', () => {
  render(<App />);
  const displayElement = screen.getByRole('button', { name: '0' });
  expect(displayElement).toBeInTheDocument();
});

test('shows 0 in the display by default', () => {
  render(<App />);
  const display = screen.getByRole('button', { name: '0' });
  expect(display).toBeInTheDocument();
});

test('renders all operator buttons', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '-' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '×' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '÷' })).toBeInTheDocument();
});

test('renders utility buttons', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'C' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '+/-' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '%' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '⌫' })).toBeInTheDocument();
});
