import React from 'react';
import './index.css';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import FriendsList from './components/FriendsList';
import AddFriend from './components/AddFriend';
import { AuthContextProvider } from './contexts/AuthContext';
import { Switch, Route, Redirect } from 'react-router-dom';
import { PrivateRoute } from './components/PrivateRoute';

function App() {
  return (
    <div className="App">
      <AuthContextProvider>
        <Header />
        <Switch>
          <Route exact path="/">
            <Redirect to="/friends" />
          </Route>
          <PrivateRoute path="/friends/add" component={AddFriend} />
          <PrivateRoute path="/friends" component={FriendsList} />
          <Route path="/login" component={LoginForm} />
        </Switch>
      </AuthContextProvider>
    </div>
  );
}

export default App;
