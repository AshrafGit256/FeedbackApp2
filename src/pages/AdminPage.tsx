import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonBackButton,
  IonButtons,
  IonBadge,
  IonIcon,
  IonText,
  IonChip,
  IonLabel,
  IonRefresher,
  IonRefresherContent,
  IonSkeletonText,
  IonItem,
  IonAvatar,
} from '@ionic/react';
import {
  chatbubblesOutline,
  mailOutline,
  timeOutline,
  starHalf,
  star,
} from 'ionicons/icons';

type Feedback = {
  id: number;
  rating: number;
  category: string;
  comment: string;
  email: string;
  created_at: string;
};

const CATEGORY_COLORS: Record<string, string> = {
  general: 'success',
  bug: 'danger',
  feature: 'warning',
};

const StarDisplay: React.FC<{ rating: number }> = ({ rating }) => (
  <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
    {[1, 2, 3, 4, 5].map((s) => (
      <IonIcon
        key={s}
        icon={s <= rating ? star : starHalf}
        style={{ fontSize: 14, color: s <= rating ? '#f59e0b' : '#d1d5db' }}
      />
    ))}
  </div>
);

const AdminPage: React.FC = () => {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [avgRating, setAvgRating] = useState(0);

  const loadFeedback = async () => {
    try {
      const res = await fetch('/api/feedback');
      const data = await res.json();
      setFeedbackList(data);
      if (data.length > 0) {
        const avg = data.reduce((sum: number, f: Feedback) => sum + f.rating, 0) / data.length;
        setAvgRating(Math.round(avg * 10) / 10);
      }
    } catch {
      // Demo data when no backend
      const demo: Feedback[] = [
        { id: 1, rating: 5, category: 'general', comment: 'This app is amazing! Really intuitive.', email: 'alice@example.com', created_at: new Date().toISOString() },
        { id: 2, rating: 4, category: 'feature', comment: 'Would love dark mode support.', email: '', created_at: new Date(Date.now() - 3600000).toISOString() },
        { id: 3, rating: 3, category: 'bug', comment: 'Sometimes the submit button is unresponsive.', email: 'bob@example.com', created_at: new Date(Date.now() - 7200000).toISOString() },
      ];
      setFeedbackList(demo);
      setAvgRating(4.0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadFeedback(); }, []);

  const handleRefresh = async (event: CustomEvent) => {
    await loadFeedback();
    (event.target as HTMLIonRefresherElement).complete();
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar color="secondary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/feedback" color="light" />
          </IonButtons>
          <IonTitle>
            <IonText color="light"><strong>Admin Dashboard</strong></IonText>
          </IonTitle>
          <IonButtons slot="end">
            <IonBadge color="primary" style={{ marginRight: 16, fontSize: 13 }}>
              {feedbackList.length} responses
            </IonBadge>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '16px 16px 0' }}>
          <div style={{
            background: 'linear-gradient(135deg, #10b981, #059669)',
            borderRadius: 16, padding: '16px',
            color: 'white',
          }}>
            <p style={{ margin: 0, fontSize: 11, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total</p>
            <p style={{ margin: '4px 0 0', fontSize: 32, fontWeight: 800 }}>{feedbackList.length}</p>
            <p style={{ margin: 0, fontSize: 11, opacity: 0.8 }}>responses</p>
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            borderRadius: 16, padding: '16px',
            color: 'white',
          }}>
            <p style={{ margin: 0, fontSize: 11, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Avg Rating</p>
            <p style={{ margin: '4px 0 0', fontSize: 32, fontWeight: 800 }}>{avgRating || '—'}</p>
            <p style={{ margin: 0, fontSize: 11, opacity: 0.8 }}>out of 5.0</p>
          </div>
        </div>

        {/* List header */}
        <IonText color="medium">
          <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '20px 16px 8px' }}>
            Recent Responses
          </p>
        </IonText>

        {/* Loading skeletons */}
        {loading && [1, 2, 3].map((i) => (
          <IonCard key={i} className="feedback-card">
            <IonCardContent>
              <IonSkeletonText animated style={{ width: '60%', height: 16 }} />
              <IonSkeletonText animated style={{ width: '40%', height: 12, marginTop: 8 }} />
              <IonSkeletonText animated style={{ width: '90%', height: 12, marginTop: 8 }} />
            </IonCardContent>
          </IonCard>
        ))}

        {/* Feedback items */}
        {!loading && feedbackList.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <IonIcon icon={chatbubblesOutline} style={{ fontSize: 56, color: '#d1d5db' }} />
            <IonText color="medium">
              <p style={{ marginTop: 12 }}>No feedback collected yet.</p>
            </IonText>
          </div>
        )}

        {!loading && feedbackList.map((item) => (
          <IonCard key={item.id} className="feedback-card">
            <IonCardContent style={{ padding: '16px' }}>
              {/* Top row: stars + date */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <StarDisplay rating={item.rating} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <IonIcon icon={timeOutline} style={{ fontSize: 12, color: '#9ca3af' }} />
                  <IonText color="medium">
                    <span style={{ fontSize: 11 }}>
                      {new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </IonText>
                </div>
              </div>

              {/* Category badge + email */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <IonBadge color={CATEGORY_COLORS[item.category] || 'medium'} style={{ fontSize: 10, textTransform: 'uppercase' }}>
                  {item.category}
                </IonBadge>
                {item.email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <IonIcon icon={mailOutline} style={{ fontSize: 12, color: '#9ca3af' }} />
                    <IonText color="medium">
                      <span style={{ fontSize: 11 }}>{item.email}</span>
                    </IonText>
                  </div>
                )}
              </div>

              {/* Comment */}
              <IonText color="dark">
                <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                  {item.comment || <em style={{ color: '#9ca3af' }}>No comment provided.</em>}
                </p>
              </IonText>
            </IonCardContent>
          </IonCard>
        ))}

        <div style={{ height: 32 }} />
      </IonContent>
    </IonPage>
  );
};

export default AdminPage;
