import React from 'react';
import {
  IonPage,
  IonContent,
  IonButton,
  IonIcon,
  IonText,
  useIonRouter,
} from '@ionic/react';
import { checkmarkCircleOutline, addCircleOutline } from 'ionicons/icons';

const SuccessPage: React.FC = () => {
  const router = useIonRouter();

  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="success-container">
          {/* Animated success icon */}
          <div className="success-icon-wrap" style={{
            animation: 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
          }}>
            <IonIcon icon={checkmarkCircleOutline} style={{ fontSize: 52, color: '#10b981' }} />
          </div>

          <IonText color="dark">
            <h1 style={{ fontSize: 30, fontWeight: 800, margin: '0 0 8px' }}>You're awesome!</h1>
          </IonText>

          <IonText color="medium">
            <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 260, margin: '0 auto 40px' }}>
              Thanks for sharing your feedback. We genuinely read every single response.
            </p>
          </IonText>

          <IonButton
            expand="block"
            color="primary"
            onClick={() => router.push('/feedback', 'back', 'replace')}
            style={{
              '--border-radius': '14px',
              width: '100%',
              maxWidth: 280,
              height: 52,
              fontWeight: 700,
            }}
          >
            <IonIcon icon={addCircleOutline} slot="start" />
            Submit Another
          </IonButton>

          {/* Decorative background circles */}
          <div style={{
            position: 'fixed', top: -60, right: -60,
            width: 200, height: 200,
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.08)',
            zIndex: -1,
          }} />
          <div style={{
            position: 'fixed', bottom: -80, left: -80,
            width: 260, height: 260,
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.06)',
            zIndex: -1,
          }} />
        </div>

        <style>{`
          @keyframes popIn {
            from { transform: scale(0.5); opacity: 0; }
            to   { transform: scale(1);   opacity: 1; }
          }
        `}</style>
      </IonContent>
    </IonPage>
  );
};

export default SuccessPage;
