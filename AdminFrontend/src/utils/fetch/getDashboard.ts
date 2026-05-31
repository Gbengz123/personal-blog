import type { DashboardData } from '../../types';

export async function getDashboard(token: string): Promise<DashboardData> {
  const res = await fetch('http://localhost:3000/api/admin/dashboard', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || res.status.toString());
  }

  return res.json();
}
