import { useEffect } from 'react';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

/**
 * Hook personnalisé pour gérer les notifications locales natives
 * Compatible web (fallback) et mobile (Capacitor)
 */
export const useNativeNotifications = () => {
  const isNative = Capacitor.isNativePlatform();

  useEffect(() => {
    if (isNative) {
      // Demander les permissions au chargement
      requestPermissions();
    }
  }, [isNative]);

  /**
   * Demande les permissions pour les notifications
   */
  const requestPermissions = async () => {
    try {
      const result = await LocalNotifications.requestPermissions();
      return result.display === 'granted';
    } catch (error) {
      console.error('Erreur permission notifications:', error);
      return false;
    }
  };

  /**
   * Vérifie si les permissions sont accordées
   */
  const checkPermissions = async () => {
    try {
      const result = await LocalNotifications.checkPermissions();
      return result.display === 'granted';
    } catch (error) {
      console.error('Erreur vérification permissions:', error);
      return false;
    }
  };

  /**
   * Planifie une notification locale
   * @param {Object} reminder - L'objet reminder avec id, titre, date, etc.
   */
  const scheduleNotification = async (reminder) => {
    if (!isNative) {
      console.log('Notifications natives non disponibles en mode web');
      return false;
    }

    try {
      const hasPermission = await checkPermissions();
      if (!hasPermission) {
        const granted = await requestPermissions();
        if (!granted) {
          console.warn('Permission notifications refusée');
          return false;
        }
      }

      const notificationDate = new Date(reminder.date);
      const now = new Date();
      
      if (notificationDate <= now) {
        console.warn('Date de rappel déjà passée');
        return false;
      }

      await LocalNotifications.schedule({
        notifications: [
          {
            id: parseInt(reminder.id) || Math.floor(Math.random() * 1000000),
            title: '💊 Jali Care - Rappel',
            body: `${reminder.type}: ${reminder.title}`,
            schedule: { at: notificationDate },
            sound: 'default',
            attachments: null,
            actionTypeId: '',
            extra: {
              reminderId: reminder.id,
              type: reminder.type
            }
          }
        ]
      });

      console.log('✅ Notification planifiée:', reminder.title, 'pour', notificationDate);
      return true;
    } catch (error) {
      console.error('Erreur planification notification:', error);
      return false;
    }
  };

  /**
   * Annule une notification
   * @param {number} notificationId - L'ID de la notification à annuler
   */
  const cancelNotification = async (notificationId) => {
    if (!isNative) return false;

    try {
      await LocalNotifications.cancel({
        notifications: [{ id: parseInt(notificationId) }]
      });
      console.log('✅ Notification annulée:', notificationId);
      return true;
    } catch (error) {
      console.error('Erreur annulation notification:', error);
      return false;
    }
  };

  /**
   * Annule toutes les notifications
   */
  const cancelAllNotifications = async () => {
    if (!isNative) return false;

    try {
      const pending = await LocalNotifications.getPending();
      if (pending.notifications.length > 0) {
        await LocalNotifications.cancel({ notifications: pending.notifications });
      }
      console.log('✅ Toutes les notifications annulées');
      return true;
    } catch (error) {
      console.error('Erreur annulation notifications:', error);
      return false;
    }
  };

  /**
   * Récupère les notifications en attente
   */
  const getPendingNotifications = async () => {
    if (!isNative) return [];

    try {
      const result = await LocalNotifications.getPending();
      return result.notifications;
    } catch (error) {
      console.error('Erreur récupération notifications:', error);
      return [];
    }
  };

  return {
    isNative,
    requestPermissions,
    checkPermissions,
    scheduleNotification,
    cancelNotification,
    cancelAllNotifications,
    getPendingNotifications
  };
};
