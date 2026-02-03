import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  Modal,
  Dimensions,
  ImageSourcePropType,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { generateId } from '../utils/generateId';
import ScreenContainer from '../components/ScreenContainer';
import BackgroundDecorations from '../components/BackgroundDecorations';
import NeonText from '../components/NeonText';
import NeonButton from '../components/NeonButton';
import EmptyState from '../components/EmptyState';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { PhotoEntry, StorageKey } from '../types';
import { loadData, saveData, removeItem } from '../services/storage';
import { pickPhotosFromGallery, deletePhotoFile } from '../services/photoService';
import { formatShortDate } from '../utils/polishDate';
import { BUNDLED_PHOTOS } from '../constants/bundledPhotos';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHOTO_SIZE = (SCREEN_WIDTH - SPACING.md * 3) / 2;

interface DisplayPhoto {
  id: string;
  source: ImageSourcePropType;
  date?: string;
  isBundled: boolean;
}

export default function ZdjeciaScreen() {
  const [userPhotos, setUserPhotos] = useState<PhotoEntry[]>([]);
  const [viewerVisible, setViewerVisible] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<DisplayPhoto | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadData<PhotoEntry[]>(StorageKey.PHOTOS).then((p) => setUserPhotos(p ?? []));
    }, [])
  );

  const allPhotos: DisplayPhoto[] = useMemo(() => {
    const bundled: DisplayPhoto[] = BUNDLED_PHOTOS.map((bp) => ({
      id: bp.id,
      source: bp.source,
      date: bp.date,
      isBundled: true,
    }));

    const user: DisplayPhoto[] = userPhotos.map((up) => ({
      id: up.id,
      source: { uri: up.uri },
      date: up.date,
      isBundled: false,
    }));

    return [...bundled, ...user];
  }, [userPhotos]);

  const handleAddPhotos = async () => {
    const uris = await pickPhotosFromGallery();
    if (uris.length === 0) return;

    const today = new Date().toISOString().split('T')[0];
    const newPhotos: PhotoEntry[] = uris.map((uri) => ({
      id: generateId(),
      uri,
      date: today,
      createdAt: new Date().toISOString(),
    }));

    const updated = [...userPhotos, ...newPhotos];
    await saveData(StorageKey.PHOTOS, updated);
    setUserPhotos(updated);
  };

  const handleDelete = (photo: DisplayPhoto) => {
    if (photo.isBundled) return;

    Alert.alert('Usuń zdjęcie', 'Czy na pewno chcesz usunąć to zdjęcie?', [
      { text: 'Anuluj', style: 'cancel' },
      {
        text: 'Usuń',
        style: 'destructive',
        onPress: async () => {
          const userPhoto = userPhotos.find((p) => p.id === photo.id);
          if (userPhoto) {
            await deletePhotoFile(userPhoto.uri);
          }
          const updated = await removeItem<PhotoEntry>(StorageKey.PHOTOS, photo.id);
          setUserPhotos(updated);
          if (viewerVisible) setViewerVisible(false);
        },
      },
    ]);
  };

  const renderPhoto = ({ item }: { item: DisplayPhoto }) => (
    <TouchableOpacity
      onPress={() => {
        setSelectedPhoto(item);
        setViewerVisible(true);
      }}
      onLongPress={() => !item.isBundled && handleDelete(item)}
      activeOpacity={0.8}
      style={[styles.photoOuter, SHADOWS.neonPurple]}
    >
      <View style={styles.photoBorder}>
        <Image source={item.source} style={styles.photo} />
      </View>
      {item.date && (
        <Text style={styles.photoDate}>{formatShortDate(item.date)}</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <ScreenContainer>
      <BackgroundDecorations />
      <View style={styles.container}>
        <NeonText style={styles.title} glow glowColor={COLORS.neonPinkGlow}>
          Zdjęcia
        </NeonText>

        <FlatList
          data={allPhotos}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          columnWrapperStyle={styles.row}
          renderItem={renderPhoto}
          ListEmptyComponent={
            <EmptyState
              icon="images-outline"
              message="Brak zdjęć. Dodaj pierwsze!"
            />
          }
        />

        <NeonButton
          title="Dodaj Nowe Zdjęcia"
          icon="add"
          onPress={handleAddPhotos}
          style={styles.addButton}
        />
      </View>

      {/* Photo Viewer */}
      <Modal visible={viewerVisible} animationType="fade" transparent>
        <View style={styles.viewerOverlay}>
          <TouchableOpacity
            style={styles.viewerClose}
            onPress={() => setViewerVisible(false)}
          >
            <Ionicons name="close" size={28} color={COLORS.textPrimary} />
          </TouchableOpacity>
          {selectedPhoto && (
            <>
              <Image
                source={selectedPhoto.source}
                style={styles.viewerImage}
                resizeMode="contain"
              />
              {selectedPhoto.date && (
                <Text style={styles.viewerDate}>
                  {formatShortDate(selectedPhoto.date)}
                </Text>
              )}
              {!selectedPhoto.isBundled && (
                <TouchableOpacity
                  style={styles.viewerDelete}
                  onPress={() => handleDelete(selectedPhoto)}
                >
                  <Ionicons name="trash-outline" size={24} color={COLORS.neonPink} />
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: SPACING.lg,
  },
  list: {
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-between',
  },
  photoOuter: {
    width: PHOTO_SIZE,
    marginBottom: SPACING.md,
  },
  photoBorder: {
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    borderColor: COLORS.neonPurple,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: PHOTO_SIZE,
    borderRadius: BORDER_RADIUS.lg - 2,
  },
  photoDate: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  addButton: {
    position: 'absolute',
    bottom: 16,
    left: SPACING.lg,
    right: SPACING.lg,
  },
  viewerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewerClose: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: SPACING.sm,
  },
  viewerImage: {
    width: SCREEN_WIDTH - 40,
    height: SCREEN_WIDTH - 40,
  },
  viewerDate: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginTop: SPACING.md,
  },
  viewerDelete: {
    position: 'absolute',
    bottom: 60,
    padding: SPACING.md,
  },
});
