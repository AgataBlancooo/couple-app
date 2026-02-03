import * as ImagePicker from 'expo-image-picker';
import { Paths, Directory, File } from 'expo-file-system';
import { generateId } from '../utils/generateId';

function getPhotosDir(): Directory {
  return new Directory(Paths.document, 'photos');
}

function ensurePhotoDir() {
  const dir = getPhotosDir();
  if (!dir.exists) {
    dir.create();
  }
}

export async function pickPhotosFromGallery(): Promise<string[]> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) return [];

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: true,
    quality: 0.8,
  });

  if (result.canceled) return [];

  ensurePhotoDir();
  const photosDir = getPhotosDir();

  const uris: string[] = [];
  for (const asset of result.assets) {
    const ext = asset.uri.split('.').pop() || 'jpg';
    const filename = `${generateId()}.${ext}`;
    const sourceFile = new File(asset.uri);
    const destFile = new File(photosDir, filename);
    sourceFile.copy(destFile);
    uris.push(destFile.uri);
  }

  return uris;
}

export async function deletePhotoFile(uri: string): Promise<void> {
  const file = new File(uri);
  if (file.exists) {
    file.delete();
  }
}
