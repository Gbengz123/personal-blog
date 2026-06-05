async function fetchData<T>(
  resource: string,
  logout?: () => void,
  token?: string
): Promise<T> {
  const res = await fetch(`http://localhost:3000/api/admin/${resource}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (res.status === 401) {
    if (token) {
      logout(); // Clear token
      throw new Error('Unauthorized: session expired. Please log in again.');
    }
  }

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || res.status.toString());
  }

  return data as T;
}

export default fetchData;
