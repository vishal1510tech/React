import React, { Component } from "react";
class Sample extends Component {
    constructor(props) {
        super(props);
    }
    render(){
        return(
            <div>
                <h2>Trending Topics</h2>
                <p> Check out these Trending topics</p>
                <button className="counter"
                onClick={()=> this.props.setCount(this.props.count + 1)}>
                    Count is {this.props.count}
                </button>
            </div>
        )
    }
}

export default Sample;