import React from 'react';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Redirect } from 'react-router-dom';

import FeedbackPage from './pages/FeedbackPage';
import AdminPage from './pages/AdminPage';
import SuccessPage from './pages/SuccessPage';

setupIonicReact({
  mode: 'md', // Material Design mode for consistent cross-platform look
});

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route exact path="/feedback" component={FeedbackPage} />
          <Route exact path="/success" component={SuccessPage} />
          <Route exact path="/admin" component={AdminPage} />
          <Route exact path="/">
            <Redirect to="/feedback" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
