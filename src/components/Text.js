  import React from "react";
  import { useState } from "react";

  function Text(props){
    const handleUpClick=()=>{
      let newText=text.toUpperCase();
      setText(newText);
      props.showAlert("Converted to UpperCase","success")
    }
    const handleLowerCase=()=>{
      let newText=text.toLowerCase();
      setText(newText);
      props.showAlert("Converted to LowerCase","success")
    }
    const handleOnChnage=(event)=>{
      setText(event.target.value);
    }
    const handleClear=()=>{
      
      setText('');
      props.showAlert("Cleared","success")
    }
    const handleSpeak = () => {
    if (text.trim()) {
      
      synth.cancel();
      utterance = new SpeechSynthesisUtterance(text);
      synth.speak(utterance);
    }
  };

  const handlePause = () => {
    if (synth.speaking && !synth.paused) {
      synth.pause();
    }
  };

  const handleResume = () => {
    if (synth.paused) {
      synth.resume();
    }
  };

  const handleStop = () => {
    if (synth.speaking) {
      synth.cancel();
    }
  };
  const handleCopy=()=>{
    var text=document.getElementById('exampleFormControlTextarea1');
    text.select();
    navigator.clipboard.writeText(text.value);
    document.getSelection().removeAllRanges();
    props.showAlert("Copied to Cliboard","success")
  }
  const handleExtraSpace=()=>{
    let newText=text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("ExtraSpace is removed","success")
  }
  
      const[text,setText]=useState('');
      const synth = window.speechSynthesis;
      let utterance = null;

    return(
      <>
      <div className="container" style={{color:props.mode==='dark'?'white':'black'}}  >
      <h1>{props.heading}</h1>
      <div className="mb-3">
    <textarea className="form-control" value={text}  onChange={handleOnChnage} style={{backgroundColor:props.mode==='dark'?'#dad6d6':'white',color:props.mode==='dark'?'white':'black' }}  id="exampleFormControlTextarea1" rows="8"></textarea>
  </div>
   <button disabled={text.length===0} className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
   <button disabled={text.length===0} className="btn btn-primary mx-2" onClick={handleLowerCase}>Convert to toLowerCase</button>
  <button disabled={text.length===0} className="btn btn-primary mx-2" onClick={handleClear}>Clear Text</button>
 <button disabled={text.length===0} className="btn btn-success mx-2 my-2" onClick={handleSpeak}>
        Speak
      </button>
      <button disabled={text.length===0} className="btn btn-warning mx-2" onClick={handlePause}>
        Pause
      </button>
      <button disabled={text.length===0} className="btn btn-info mx-2" onClick={handleResume}>
        Resume
      </button>
      <button disabled={text.length===0} className="btn btn-danger mx-2" onClick={handleStop}>
        Stop
      </button>
      <button disabled={text.length===0} className="btn btn-primary" onClick={handleCopy}>Copy</button>
      <button disabled={text.length===0} className="btn btn-primary mx-2" onClick={handleExtraSpace}>Extra Space</button>

   </div>
   <div className="container my-3"  style={{color:props.mode==='dark'?'white':'black'}}  >
    <h2>Your text summary</h2>
    <p>{text.split(/\s+/).filter((element)=>{return element.length!==0 }).length} words and {text.length} charcters</p>
    <p>{0.08*text.split(" ").filter((element)=>{return element.length!==0 }).length} Minutes to read</p>
    <h3>Preview</h3>
    <p>{text.length>0?text:'type something in text area to preview'}</p>

   </div>

      </>
    )
  }
  export default Text;