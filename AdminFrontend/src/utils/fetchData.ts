async function fetchData<T>(resource: string, token?: string): Promise<T> {
  const res = await fetch(`http://localhost:3000/api/admin/${resource}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || res.status.toString());
  }

  return data as T;
}

export default fetchData;
