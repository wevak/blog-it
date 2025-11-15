import React from "react";
import { Route, Switch, BrowserRouter as Router } from "react-router-dom";
// import Home from "./components/Home";
import Sidebar from "./components/Sidebar";
import Blogs from "./components/Blogs";
import PostForm from "./components/PostForm";
import Post from "./components/Post";

import "../stylesheets/application.scss"
import "./index.css"

const Dashboard = () => <div className="p-6">🏠 Dashboard Page</div>;
const Profile = () => <div className="p-6">👤 Profile Page</div>;
const Settings = () => <div className="p-6">⚙️ Settings Page</div>;

const App = () => {
  return (
    <Router>
      <div className="app-container flex min-h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 px-6 py-10">
          <Switch>
            <Route exact path="/" component={Dashboard} />
            <Route path="/profile" component={Profile} />
            <Route path="/settings" component={Settings} />
            <Route path="/dashboard" component={Blogs} />
            <Route path="/posts/create" component={PostForm} />
            <Route exact path="/posts/:slug/show" component={Post} />
          </Switch>
        </main>
      </div>
    </Router>
  );
};

export default App;