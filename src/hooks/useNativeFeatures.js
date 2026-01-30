import { Share } from '@capacitor/share';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';

/**
 * Hook personnalisé pour les fonctionnalités natives de Capacitor
 */
export const useNativeFeatures = () => {
  const isNative = Capacitor.isNativePlatform();

  /**
   * Partage natif (fichier, texte, URL)
   */
  const share = async ({ title, text, url, dialogTitle }) => {
    if (!isNative) {
      // Fallback Web Share API
      if (navigator.share) {
        try {
          await navigator.share({ title, text, url });
          return true;
        } catch (error) {
          console.error('Erreur partage web:', error);
          return false;
        }
      }
      console.warn('Partage non disponible');
      return false;
    }

    try {
      await Share.share({
        title: title || 'Jali Care',
        text: text || '',
        url: url || '',
        dialogTitle: dialogTitle || 'Partager via'
      });
      return true;
    } catch (error) {
      console.error('Erreur partage natif:', error);
      return false;
    }
  };

  /**
   * Vérifie si le partage est disponible
   */
  const canShare = async () => {
    if (!isNative) {
      return !!navigator.share;
    }
    return await Share.canShare();
  };

  /**
   * Retour haptique (vibration légère)
   */
  const triggerHaptic = async (style = ImpactStyle.Medium) => {
    if (!isNative) {
      // Fallback vibration web
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
      return;
    }

    try {
      await Haptics.impact({ style });
    } catch (error) {
      console.error('Erreur haptic:', error);
    }
  };

  /**
   * Vibration pour notification d'urgence
   */
  const triggerEmergencyHaptic = async () => {
    if (!isNative) {
      if (navigator.vibrate) {
        // Pattern: court-pause-long-pause-court-pause-long
        navigator.vibrate([200, 100, 500, 100, 200, 100, 500]);
      }
      return;
    }

    try {
      await Haptics.vibrate({ duration: 200 });
      await new Promise(resolve => setTimeout(resolve, 100));
      await Haptics.vibrate({ duration: 500 });
      await new Promise(resolve => setTimeout(resolve, 100));
      await Haptics.vibrate({ duration: 200 });
    } catch (error) {
      console.error('Erreur haptic urgence:', error);
    }
  };

  /**
   * Configure la couleur de la barre de statut
   */
  const setStatusBarStyle = async (isDark = false) => {
    if (!isNative) return;

    try {
      await StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light });
    } catch (error) {
      console.error('Erreur status bar:', error);
    }
  };

  /**
   * Masque/affiche la barre de statut
   */
  const toggleStatusBar = async (show = true) => {
    if (!isNative) return;

    try {
      if (show) {
        await StatusBar.show();
      } else {
        await StatusBar.hide();
      }
    } catch (error) {
      console.error('Erreur toggle status bar:', error);
    }
  };

  /**
   * Configure la couleur de fond de la barre de statut (Android)
   */
  const setStatusBarColor = async (color = '#ec4899') => {
    if (!isNative || Capacitor.getPlatform() !== 'android') return;

    try {
      await StatusBar.setBackgroundColor({ color });
    } catch (error) {
      console.error('Erreur couleur status bar:', error);
    }
  };

  /**
   * Récupère les infos de l'app
   */
  const getAppInfo = async () => {
    if (!isNative) {
      return {
        name: 'Jali Care',
        id: 'com.jalicare.app',
        version: '1.0.0',
        build: '1'
      };
    }

    try {
      return await App.getInfo();
    } catch (error) {
      console.error('Erreur info app:', error);
      return null;
    }
  };

  /**
   * Écoute l'événement de mise en arrière-plan
   */
  const onAppStateChange = (callback) => {
    if (!isNative) return () => {};

    const listener = App.addListener('appStateChange', callback);
    return () => listener.remove();
  };

  /**
   * Ouvre une URL externe (navigateur, téléphone, email)
   */
  const openUrl = (url) => {
    if (url.startsWith('tel:') || url.startsWith('sms:') || url.startsWith('mailto:')) {
      window.location.href = url;
    } else {
      window.open(url, '_blank');
    }
  };

  return {
    isNative,
    share,
    canShare,
    triggerHaptic,
    triggerEmergencyHaptic,
    setStatusBarStyle,
    toggleStatusBar,
    setStatusBarColor,
    getAppInfo,
    onAppStateChange,
    openUrl
  };
};
