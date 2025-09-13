import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Neso Asistan header', () => {
  render(<App />);
  const linkElement = screen.getByText(/Neso Asistan/i);
  expect(linkElement).toBeInTheDocument();
});
