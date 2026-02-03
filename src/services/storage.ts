import AsyncStorage from '@react-native-async-storage/async-storage';

export async function loadData<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}

export async function saveData<T>(key: string, data: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(data));
}

export async function appendItem<T extends { id: string }>(
  key: string,
  item: T
): Promise<T[]> {
  const existing = (await loadData<T[]>(key)) ?? [];
  existing.push(item);
  await saveData(key, existing);
  return existing;
}

export async function removeItem<T extends { id: string }>(
  key: string,
  id: string
): Promise<T[]> {
  const existing = (await loadData<T[]>(key)) ?? [];
  const filtered = existing.filter((item) => item.id !== id) as T[];
  await saveData(key, filtered);
  return filtered;
}

export async function updateItem<T extends { id: string }>(
  key: string,
  id: string,
  updates: Partial<T>
): Promise<T[]> {
  const existing = (await loadData<T[]>(key)) ?? [];
  const index = existing.findIndex((item) => item.id === id);
  if (index >= 0) {
    existing[index] = { ...existing[index], ...updates };
    await saveData(key, existing);
  }
  return existing;
}
