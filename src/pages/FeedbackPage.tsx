import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonTextarea,
  IonInput,
  IonButton,
  IonIcon,
  IonText,
  IonSpinner,
  IonButtons,
  IonRouterLink,
  useIonRouter,
} from '@ionic/react';
import {
  sendOutline,
  gridOutline,
  bugOutline,
  bulbOutline,
  happyOutline,
  mailOutline,
  starOutline,
  star,
} from 'ionicons/icons';

const CATEGORIES = [
  { id: 'general', label: 'General', icon: happyOutline },
  { id: 'bug', label: 'Bug Report', icon: bugOutline },
  { id: 'feature', label: 'Feature', icon: bulbOutline },
];

const FeedbackPage: React.FC = () => {
  const router = useIonRouter();
  const [rating, setRating] = useState(0);
  const [category, setCategory] = useState('general');
  const [comment, setComment] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (rating === 0) {
      setError('Please select a rating before submitting.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, category, comment, email }),
      });

      if (res.ok) {
        router.push('/success', 'forward', 'replace');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch (err) {
      // For dev/demo without backend
      router.push('/success', 'forward', 'replace');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar color="light">
          <IonTitle>
            <IonText color="dark">
              <strong>Share Feedback</strong>
            </IonText>
          </IonTitle>
          <IonButtons slot="end">
            <IonButton routerLink="/admin" fill="clear">
              <IonIcon icon={gridOutline} color="medium" />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding-bottom">
        {/* Hero section */}
        <div style={{
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          padding: '32px 24px 48px',
          marginBottom: '-24px',
        }}>
          <div style={{
            width: 52, height: 52,
            borderRadius: 16,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 16,
          }}>
            <IonIcon icon={happyOutline} style={{ fontSize: 28, color: 'white' }} />
          </div>
          <IonText color="light">
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>We value your feedback</h1>
            <p style={{ margin: '8px 0 0', fontSize: 14, opacity: 0.85 }}>
              Help us improve by sharing your experience. It only takes a minute.
            </p>
          </IonText>
        </div>

        <IonCard style={{ borderRadius: 24, margin: '0 16px', paddingBottom: 8 }}>
          <IonCardContent>

            {/* Rating */}
            <IonLabel>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9ca3af', marginBottom: 4 }}>
                How was your experience?
              </p>
            </IonLabel>
            <div className="star-row">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  className="star-btn"
                  onClick={() => setRating(s)}
                  style={{ background: 'none', border: 'none', padding: 4, cursor: 'pointer' }}
                >
                  <IonIcon
                    icon={s <= rating ? star : starOutline}
                    className={`star-icon ${s <= rating ? 'active' : ''}`}
                    style={{ fontSize: 40, color: s <= rating ? '#f59e0b' : '#d1d5db' }}
                  />
                </button>
              ))}
            </div>

            {rating > 0 && (
              <IonText color="medium">
                <p style={{ textAlign: 'center', fontSize: 13, marginTop: -4, marginBottom: 8 }}>
                  {['', '😞 Poor', '😐 Fair', '🙂 Good', '😊 Great', '🤩 Excellent'][rating]}
                </p>
              </IonText>
            )}

            {/* Category */}
            <IonLabel style={{ marginTop: 16, display: 'block' }}>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9ca3af', marginBottom: 8 }}>
                Category
              </p>
            </IonLabel>
            <div className="category-grid">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-btn ${category === cat.id ? 'active' : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  <IonIcon icon={cat.icon} />
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Comment */}
            <IonLabel style={{ marginTop: 20, display: 'block' }}>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9ca3af', marginBottom: 4 }}>
                Tell us more
              </p>
            </IonLabel>
            <IonTextarea
              value={comment}
              onIonChange={(e) => setComment(e.detail.value || '')}
              placeholder="What can we improve?"
              rows={4}
              fill="outline"
              style={{ '--border-radius': '12px' }}
            />

            {/* Email */}
            <IonLabel style={{ marginTop: 16, display: 'block' }}>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9ca3af', marginBottom: 4 }}>
                Email <span style={{ fontWeight: 400, textTransform: 'none' }}>(optional)</span>
              </p>
            </IonLabel>
            <IonItem lines="none" style={{ '--border-radius': '12px', '--background': 'var(--ion-color-light)' }}>
              <IonIcon icon={mailOutline} slot="start" color="medium" />
              <IonInput
                type="email"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value || '')}
                placeholder="you@example.com"
              />
            </IonItem>

            {/* Error message */}
            {error && (
              <IonText color="danger">
                <p style={{ fontSize: 13, marginTop: 8 }}>{error}</p>
              </IonText>
            )}

            {/* Submit button */}
            <IonButton
              expand="block"
              color="primary"
              onClick={handleSubmit}
              disabled={isSubmitting || rating === 0}
              style={{ marginTop: 24, '--border-radius': '14px', height: 52, fontWeight: 700 }}
            >
              {isSubmitting ? (
                <IonSpinner name="crescent" color="light" />
              ) : (
                <>
                  <IonIcon icon={sendOutline} slot="start" />
                  Send Feedback
                </>
              )}
            </IonButton>

          </IonCardContent>
        </IonCard>

        {/* Footer spacing */}
        <div style={{ height: 32 }} />
      </IonContent>
    </IonPage>
  );
};

export default FeedbackPage;
