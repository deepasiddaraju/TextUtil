import React from "react";

function About(props){
  const myStyle = {
    color:props.mode ==='dark'?'white':'black',
    backgroundColor:props.mode==='dark'?'gray':'white',
    border:'2px solid',
    borderColor:props.mode ==='dark'?'white':'black'
  }
  
  return(
    <div className="container" >
      <h1 className="my-3">About Us</h1>
    <div className="accordion" id="accordionExample"  >
  <div className="accordion-item" s>
    <h2 className="accordion-header">
      <button style={myStyle} className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        Analyze Your text
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        Textutils gives you a way to analyze your text quickly and efficiently.be it word count,character count 
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button style={myStyle} className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        Free to use
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        TextUtils is a free charcter counter tool that provides instant character count & word count statistics for a given text.TextUtils reports the number of words and charcters.Thus it is suitable for writing text with word/ character limit.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button style={myStyle} className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
       Browser Compatible
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        This word counter software works in any web browser such as Chrome,Firefox,Internet Explorer,safari,Opera.It suits to count characters in facebook,blog,books,excel document,pdf document,essays,etc.
      </div>
    </div>
  </div>
</div>
    
    </div>
  )
}
export default About;