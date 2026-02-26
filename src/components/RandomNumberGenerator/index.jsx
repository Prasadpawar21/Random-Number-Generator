// Write your code here
import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {counter: 0}

  generateRandomNumber = () => {
    const randomNum = Math.floor(Math.random() * 101)
    console.log(randomNum)
    this.setState({counter: randomNum})
  }

  render() {
    const {counter} = this.state
    return (
      <div className="main-container">
        <div className="random-num-container">
          <h1 className="heading">Random Number</h1>
          <p className="para">Generate a random number in the range of 0 to 100</p>
          <button
            type="button"
            className="button"
            onClick={this.generateRandomNumber}
          >
            Generate
          </button>
          <p className="randomNum">{counter}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
