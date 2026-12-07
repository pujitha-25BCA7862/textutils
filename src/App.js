import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import React, { useState } from "react";
import Alert from "./components/Alert";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
function App() {
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };
  const [textColor, setTextColor] = useState({
    color: "black",
    backgroundColor: "white",
  });
  const toggleTextChange = () => {
    if (textColor.backgroundColor === "white") {
      setTextColor({
        color: "white",
        backgroundColor: "black",
      });
    } else {
      setTextColor({
        color: "black",
        backgroundColor: "white",
      });
    }
  };

  const removeBodyClass = () => {
    document.body.classList.remove("bg-light");
    document.body.classList.remove("bg-dark");
    document.body.classList.remove("bg-danger");
    document.body.classList.remove("bg-primary");
    document.body.classList.remove("bg-success");
    document.body.classList.remove("bg-warning");
  };
  const [mode, setMode] = useState("light");
  const [colorChange, setColorChange] = useState("black");
  const [switchModeText, setSwitchModeText] = useState("Dark Mode");
  const toggleSwitchMode = (cls) => {
    removeBodyClass();
    console.log(cls);
    document.body.classList.add("bg-" + cls);
    if (mode == "light") {
      setMode("dark");
      setColorChange("white");
      setSwitchModeText("Light Mode");
      showAlert("Enabled dark mode", "success");
      {
        /*document.title = "TextUtils-Dark Mode";*/
      }
      {
        /*setInterval(() => {
        document.title = "Install text utils";
      }, 3000);
      setInterval(() => {
        document.title = "TextUtils is amazing";
      }, 1000);*/
      }

      document.body.style.backgroundColor = "black"; // Light background
      document.body.style.color = "white";
    } else {
      setMode("light");
      setColorChange("black");
      setSwitchModeText("Dark Mode");
      showAlert("Enabled light mode", "success");
      {
        /*document.title = "TextUtils-Light Mode";*/
      }

      document.body.style.backgroundColor = "white"; // Light background
      document.body.style.color = "black";
    }
    toggleTextChange();
  };

  return (
    <>
      <Router>
        <Navbar
          title="Textutils"
          mode={mode}
          switchModeText={switchModeText}
          toggleSwitchMode={toggleSwitchMode}
          colorChange={colorChange}
        />
        {/*<Navbar/>*/}
        <Alert alert={alert} />
        <div className="container my-3">
          <Switch>
            <Route exact path="/about">
              <About
                toggleSwitchMode={toggleSwitchMode}
                textColor={textColor}
              />
            </Route>
            <Route exact path="/">
              <TextForm
                showAlert={showAlert}
                heading="Enter the text to analyze below"
                textColor={textColor}
                toggleTextChange={toggleTextChange}
              />
            </Route>
          </Switch>
        </div>
      </Router>
    </>
  );
}

export default App;
