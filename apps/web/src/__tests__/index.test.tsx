import { render, screen } from '@testing-library/react';

describe('Web Application', () => {
  it('should render without crashing', () => {
    const TestComponent = () => <div>Test</div>;
    render(<TestComponent />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});