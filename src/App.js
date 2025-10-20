import React, { Component } from "react";
import "./App.css";
import * as d3 from "d3"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {wordFrequency:[]};
  }
  componentDidMount() {
    this.renderChart();
  }

  componentDidUpdate() {
    this.renderChart();
  }

  getWordFrequency = (text) => {
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "at", "for", "with", "about", "as", "by", "to", "of", "from", "that", "which", "who", "whom", "this", "these", "those", "it", "its", "they", "their", "them", "we", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "theirs", "I", "me", "my", "myself", "you", "your", "yourself", "yourselves", "was", "were", "is", "am", "are", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "as", "if", "each", "how", "which", "who", "whom", "what", "this", "these", "those", "that", "with", "without", "through", "over", "under", "above", "below", "between", "among", "during", "before", "after", "until", "while", "of", "for", "on", "off", "out", "in", "into", "by", "about", "against", "with", "amongst", "throughout", "despite", "towards", "upon", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "doesn't", "didn't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't", "mustn't", "needn't", "daren't", "hasn't", "haven't", "hadn't"]);
    const words = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=_`~()]/g, "").replace(/\s{2,}/g, " ").split(" ");
    const filteredWords = words.filter(word => !stopWords.has(word));
    return Object.entries(filteredWords.reduce((freq, word) => {
      freq[word] = (freq[word] || 0) + 1;
      return freq;
    }, {}));
  }


  renderChart() {
    const data = this.state.wordFrequency.sort((a,b)=>b[1]-a[1]).slice(0,5)
    console.log(data)
    // your code here

    // delcare svg dims and padding margins
    const width = 1000;
    const height = 300;
    const margin = { left: 100, right: width-300, top: height/2};

    // set svg dims and retrieve the frqs
    d3.select(".svg_parent").attr("width",width).attr("height",height);
    const frqs = data.map(d => d[1]);
    
    // grab all words and scale both the position and text size
    const words = d3.select(".svg_parent").selectAll("text.word").data(data, d => d[0]);
    const xScale = d3.scaleLinear().domain([0, Math.max(1, data.length - 1)]).range([margin.left, margin.right]);
    const fScale = d3.scaleLinear().domain([d3.min(frqs), d3.max(frqs)]).range([12,60]);

    // Join funcs: clear out any existing words, add new words, animate entrance and update
    words.exit()
      .transition()
      .duration(3000)
      .style("font-size", "1px")
      .remove();

    const enter = words.enter()
      .append("text")
      .text(d => d[0])
      .attr("x", (_, i) => xScale(i))
      .attr("y", margin.top)
      .attr("class", "word")
      .attr("text-anchor", "middle")
      .style("font-size", "1px")
      .style("font-family", "Times New Roman");

    enter.transition()
      .duration(3000)
      .ease(d3.easeCubicInOut)
      .style("font-size", d => `${fScale(d[1])}px`);

    words.transition()
      .duration(3000)
      .ease(d3.easeCubicInOut)
      .attr("x", (_, i) => xScale(i))
      .attr("y", margin.top)
      .style("font-family", "Times New Roman") 
      .style("font-size", d => `${fScale(d[1])}px`);
    
  }

  render() {
    return (
      <div className="parent">
        <div className="child1" style={{width: 1000 }}>
        <textarea type="text" id="input_field" style={{ height: 150, width: 1000 }}/>
          <button type="submit" value="Generate Matrix" style={{ marginTop: 10, height: 40, width: 1000 }} onClick={() => {
                var input_data = document.getElementById("input_field").value
                this.setState({wordFrequency:this.getWordFrequency(input_data)})
              }}
            > Generate WordCloud</button>
        </div>
        <div className="child2"><svg className="svg_parent"></svg></div>
      </div>
    );
  }
}

export default App;
