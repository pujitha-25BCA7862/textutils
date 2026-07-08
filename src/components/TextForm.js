import React,{useState} from "react";

export default function TextForm(props) {
    const handleUpClick=()=>{
        let newText=text.toUpperCase();
        setText(newText);
        props.showAlert('Converted to uppercase','success');
    }
    const handleLoClick=()=>{
      let newText=text.toLowerCase();
      setText(newText);
      props.showAlert('Converted to lowercase','success');
    }
    const handleOnChange=(event)=>{
        setText(event.target.value);
    }
    const handleClearClick=()=>{
      let newText='';
      setText(newText);
    }
    const[text,setText]=useState('');
    //text="new text" --> wrong way to change the state
    //setText('') --> correct way to change the state
  return (
    <>
    <div className="container" >
        <h1>{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          id="myBox"
          rows="8"
          value={text}
          onChange={handleOnChange}
          style={props.textColor}
        ></textarea>
      </div>
      <button disabled={text.length==0} className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>Convert to upperCase</button>
      <button disabled={text.length==0} className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>Convert to lowerCase</button>
      <button disabled={text.length==0} className="btn btn-primary my-2" onClick={handleClearClick}>Clear Text</button>
    </div>
    <div className="container my-3" style={props.textColor}>
        <h1>Your Text Summary</h1>
        <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters
        </p>
        <p>{0.008*text.split(" ").length} minutes to read</p>
        <h2>Preview</h2>
        <p>{text}</p>
    </div>
    </>
  );
}
