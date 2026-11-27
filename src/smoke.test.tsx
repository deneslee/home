import { render, screen } from '@test-utils';
import { Title } from '@mantine/core';

describe('smoke', () => {
  it('renders inside MantineProvider', () => {
    render(<Title>home</Title>);
    expect(screen.getByRole('heading', { name: 'home' })).toBeInTheDocument();
  });
});
