import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock('../../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
  },
}));

vi.mock('../../services/socket', () => ({
  default: {
    on: vi.fn(),
    off: vi.fn(),
  },
}));

vi.mock('react-toastify', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
    warning: vi.fn(),
    info: vi.fn(),
  },
}));

import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Dashboard from '../Dashboard.jsx';

describe('Main Dashboard PensionConnect entry', () => {
  beforeEach(() => {
    useAuth.mockReturnValue({
      user: {
        id: 'member-test-user',
        name: 'Test Member',
        role: 'member',
        roles: ['member'],
      },
      logout: vi.fn(),
    });

    api.get.mockImplementation((path) => {
      if (path === '/api/groups') {
        return Promise.resolve({ data: [] });
      }
      if (path === '/api/v1/ready') {
        return Promise.resolve({ status: 200, data: { status: 'ready' } });
      }
      return Promise.reject(new Error(`Unexpected dashboard API request: ${path}`));
    });
  });

  it('shows PensionConnect on the dashboard and opens its registered route', async () => {
    vi.useRealTimers();
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/retirement-support" element={<h1>PensionConnect route reached</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: 'TITech PensionConnect' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open TITech PensionConnect' }));

    expect(await screen.findByRole('heading', { name: 'PensionConnect route reached' })).toBeInTheDocument();
  });
});
