/**
 * SearchBar Component Tests
 * 
 * 🎓 TEST DRIVEN DEVELOPMENT (TDD):
 * - Write tests that describe expected behavior
 * - Tests ensure code works and prevents regressions
 * - Tests serve as documentation
 * 
 * 🎓 TESTING CONCEPTS:
 * - describe(): Groups related tests
 * - it() or test(): Individual test case
 * - render(): Renders component for testing
 * - fireEvent: Simulates user interactions
 * - expect(): Makes assertions about what should happen
 */

import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../SearchBar';

describe('SearchBar Component', () => {
  const mockOnSearch = jest.fn();
  
  beforeEach(() => {
    // Clear mock function before each test
    mockOnSearch.mockClear();
  });
  
  it('renders search input with placeholder text', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/Search businesses/i);
    expect(input).toBeInTheDocument();
  });
  
  it('renders AI toggle button', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const aiButton = screen.getByText(/Search with AI/i);
    expect(aiButton).toBeInTheDocument();
  });
  
  it('calls onSearch with query when form is submitted', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/Search businesses/i);
    const searchButton = screen.getByRole('button', { name: /^Search$/i });
    
    // Type into input
    fireEvent.change(input, { target: { value: 'coffee shop' } });
    
    // Submit form
    fireEvent.click(searchButton);
    
    // Check if callback was called with correct arguments
    expect(mockOnSearch).toHaveBeenCalledWith('coffee shop', false);
  });
  
  it('enables AI search when AI toggle is clicked', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const aiButton = screen.getByText(/Search with AI/i);
    const input = screen.getByPlaceholderText(/Search businesses/i);
    const searchButton = screen.getByRole('button', { name: /^Search$/i });
    
    // Enable AI mode
    fireEvent.click(aiButton);
    
    // Type and search
    fireEvent.change(input, { target: { value: 'affordable restaurant' } });
    fireEvent.click(searchButton);
    
    // Should call with AI enabled
    expect(mockOnSearch).toHaveBeenCalledWith('affordable restaurant', true);
  });
  
  it('changes placeholder when AI mode is enabled', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const aiButton = screen.getByText(/Search with AI/i);
    
    // Enable AI mode
    fireEvent.click(aiButton);
    
    // Check for AI placeholder
    const input = screen.getByPlaceholderText(/Try: Find me an affordable/i);
    expect(input).toBeInTheDocument();
  });
  
  it('disables search button when loading', () => {
    render(<SearchBar onSearch={mockOnSearch} isLoading={true} />);
    
    const searchButton = screen.getByRole('button', { name: /Searching/i });
    expect(searchButton).toBeDisabled();
  });
  
  it('does not submit empty queries', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const searchButton = screen.getByRole('button', { name: /^Search$/i });
    
    // Try to submit without typing
    fireEvent.click(searchButton);
    
    // Should not call onSearch
    expect(mockOnSearch).not.toHaveBeenCalled();
  });
});

